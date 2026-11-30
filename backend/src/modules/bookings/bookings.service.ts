import {
  experienceSessions,
  readSchedule,
  type ExperienceSchedule,
} from '../experiences/domain/schedule.js';
import {
  BeforeApplicationShutdown,
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { isObjectIdOrHexString, Model, Types } from 'mongoose';
import { MailService } from '../../common/mail/mail.service.js';
import {
  parseRetryDelays,
  sendWithRetry,
} from '../../common/mail/send-with-retry.js';
import { MetricsRegistry } from '../metrics/metrics.registry.js';
import { Experience } from '../experiences/schemas/experience.schema.js';
import { Role } from '../users/domain/role.js';
import { User } from '../users/schemas/user.schema.js';
import {
  acceptedPaymentMethods,
  BookingStatus,
  bookingProducerFilter,
  INITIAL_BOOKING_STATUS,
  isBookingInPast,
  UNKNOWN_EXPERIENCE_NAME,
} from './domain/booking.js';
import {
  bookingStatusText,
  buildBookingConsultationLink,
} from './domain/booking-notification.js';
import {
  PaymentStatus,
  sinalDeadline,
  splitPayment,
} from './domain/booking-payment.js';
import {
  cancellationOutcome,
  type QuemCancela,
} from './domain/booking-cancellation.js';
import type {
  BookingResponse,
  CancelBookingResponse,
} from './dto/booking.response.js';
import type { CreateBookingDto } from './dto/create-booking.dto.js';
import type { ReceivedBookingResponse } from './dto/received-booking.response.js';
import type { RespondBookingDto } from './dto/respond-booking.dto.js';
import { Booking, type BookingPayment } from './schemas/booking.schema.js';

const EXPERIENCE_UNAVAILABLE = 'Experiência indisponível para pré-reserva';
const NO_SCHEDULE = 'Esta experiência ainda não tem horários configurados';
const IN_PAST = 'A data e o horário da pré-reserva não podem estar no passado';
const PAYMENT_NOT_ACCEPTED =
  'Esta experiência não aceita essa forma de pagamento. Escolha uma das formas oferecidas pela produtora.';
const PAST_BOOKING_CANNOT_BE_ACCEPTED =
  'Não é possível aceitar uma pré-reserva com data e horário passados.';
const BOOKING_NOT_FOUND = 'Pré-reserva não encontrada';

/**
 * HU46/RN20, RN21: por que a solicitação não cancela. Desde 25/11/2026 (RN20
 * revista, pagamento por Pix) a aceita também se cancela, com a regra do sinal.
 */
const NOT_CANCELLABLE: Partial<Record<BookingStatus, string>> = {
  [BookingStatus.RECUSADA]:
    'Esta pré-reserva foi recusada pelo produtor e não pode ser cancelada',
  [BookingStatus.CANCELADA]: 'Esta pré-reserva já foi cancelada',
};
const NOT_CANCELLABLE_DEFAULT =
  'Apenas pré-reservas pendentes ou aceitas podem ser canceladas';
const STATUS_CHANGED =
  'A situação da pré-reserva mudou. Confira e tente de novo.';
/** A produtora só cancela a aceita: a pendente ela responde (HU47). */
const PRODUCER_NOT_CANCELLABLE: Partial<Record<BookingStatus, string>> = {
  [BookingStatus.PENDENTE]:
    'Esta pré-reserva ainda está pendente: responda aceitando ou recusando.',
  [BookingStatus.RECUSADA]:
    'Esta pré-reserva foi recusada e não pode ser cancelada.',
  [BookingStatus.CANCELADA]: 'Esta pré-reserva já foi cancelada.',
};

type CancelSource = Pick<Booking, 'status' | 'data' | 'horario' | 'pagamento'>;

type BookingDoc = Booking & { _id: Types.ObjectId };
type BookableExperience = Pick<
  Experience,
  'exigeSinal' | 'formasPagamentoNoDia'
> & {
  _id: Types.ObjectId;
  produtor: Types.ObjectId;
  agenda?: ExperienceSchedule;
  duracao: string;
};
type ReceivedExperience = Pick<Experience, 'nome' | 'valorCentavos'> & {
  _id: Types.ObjectId;
};
type ReceivedConsumer = Pick<User, 'nome'> & { _id: Types.ObjectId };

/** HU44/RF44: solicitação de pré-reserva de experiência pelo consumidor. */
@Injectable()
export class BookingsService implements BeforeApplicationShutdown {
  private readonly logger = new Logger(BookingsService.name);
  private readonly pendingNotifications = new Set<Promise<void>>();

  constructor(
    @InjectModel(Booking.name) private readonly bookings: Model<Booking>,
    @InjectModel(Experience.name)
    private readonly experiences: Model<Experience>,
    @InjectModel(User.name) private readonly users: Model<User>,
    private readonly mail: MailService,
    private readonly config: ConfigService,
    private readonly metrics: MetricsRegistry,
  ) {}

  /**
   * Registra a solicitação do consumidor do token, pendente e ligada à
   * experiência e ao produtor responsável (CA05, RN19). Só experiências
   * visíveis no catálogo aceitam pedidos (CA07).
   */
  async create(
    userId: string,
    dto: CreateBookingDto,
  ): Promise<BookingResponse> {
    if (isBookingInPast(dto.data, dto.horario)) {
      throw new BadRequestException([IN_PAST]);
    }

    const experience = await this.bookableExperience(dto.experienciaId);
    if (!experience) throw new NotFoundException(EXPERIENCE_UNAVAILABLE);
    const weekday = new Date(dto.data + 'T00:00:00Z').getUTCDay();
    const schedule = readSchedule(experience.agenda);
    if (!schedule) throw new BadRequestException([NO_SCHEDULE]);
    if (
      !schedule.dias.includes(weekday) ||
      !experienceSessions(schedule, experience.duracao).some(
        ({ inicio }) => inicio === dto.horario,
      )
    ) {
      throw new BadRequestException([
        'Escolha um horário disponível para a data',
      ]);
    }
    if (!acceptedPaymentMethods(experience).includes(dto.formaPagamento)) {
      throw new BadRequestException([PAYMENT_NOT_ACCEPTED]);
    }

    const created = await this.bookings.create({
      consumidor: new Types.ObjectId(userId),
      experiencia: experience._id,
      produtor: new Types.ObjectId(experience.produtor),
      data: dto.data,
      horario: dto.horario,
      participantes: dto.participantes,
      formaPagamento: dto.formaPagamento,
      ...(dto.mensagem ? { mensagem: dto.mensagem } : {}),
      status: INITIAL_BOOKING_STATUS,
    });
    return this.toResponse(created.toObject() as BookingDoc);
  }

  /** HU47/CA02 e CA05: apresenta a solicitação somente ao produtor responsável. */
  async getReceived(
    producerId: string,
    id: string,
  ): Promise<ReceivedBookingResponse> {
    if (!isObjectIdOrHexString(id)) {
      throw new NotFoundException('Pré-reserva não encontrada.');
    }

    const booking = await this.bookings.findById(id).lean<BookingDoc>().exec();
    if (!booking) throw new NotFoundException('Pré-reserva não encontrada.');
    if (booking.produtor.toString() !== producerId) {
      throw new ForbiddenException(
        'Você não tem permissão para consultar esta pré-reserva.',
      );
    }

    const [response] = await this.toReceivedResponses([booking]);
    return response;
  }

  /** HU47/CA03-CA06: transição atômica de pendente para aceite ou recusa. */
  async respond(
    producerId: string,
    id: string,
    dto: RespondBookingDto,
  ): Promise<ReceivedBookingResponse> {
    if (!isObjectIdOrHexString(id)) {
      throw new NotFoundException('Pré-reserva não encontrada.');
    }

    let pagamento: BookingPayment | undefined;
    if (dto.status === BookingStatus.ACEITA) {
      const current = await this.bookings
        .findById(id)
        .select('produtor status data horario experiencia participantes')
        .lean()
        .exec();
      if (!current) throw new NotFoundException('Pré-reserva não encontrada.');
      if (current.produtor.toString() !== producerId) {
        throw new ForbiddenException(
          'Você não tem permissão para responder esta pré-reserva.',
        );
      }
      if (current.status !== BookingStatus.PENDENTE) {
        throw new ConflictException(
          `Pré-reserva indisponível para resposta. Situação atual: ${current.status}.`,
        );
      }
      if (isBookingInPast(current.data, current.horario)) {
        throw new BadRequestException(PAST_BOOKING_CANNOT_BE_ACCEPTED);
      }
      pagamento = await this.paymentOnAcceptance(
        current.experiencia,
        current.participantes,
      );
    }

    const updated = await this.bookings
      .findOneAndUpdate(
        {
          _id: id,
          produtor: bookingProducerFilter(producerId),
          status: BookingStatus.PENDENTE,
        },
        {
          $set: {
            status: dto.status,
            ...(pagamento ? { pagamento } : {}),
            ...(dto.mensagemResposta
              ? { mensagemResposta: dto.mensagemResposta }
              : {}),
          },
          ...(!dto.mensagemResposta ? { $unset: { mensagemResposta: 1 } } : {}),
        },
        { returnDocument: 'after', runValidators: true },
      )
      .lean<BookingDoc>()
      .exec();

    if (!updated) {
      const current = await this.bookings
        .findById(id)
        .select('produtor status')
        .lean()
        .exec();
      if (!current) throw new NotFoundException('Pré-reserva não encontrada.');
      if (current.produtor.toString() !== producerId) {
        throw new ForbiddenException(
          'Você não tem permissão para responder esta pré-reserva.',
        );
      }
      throw new ConflictException(
        `Pré-reserva indisponível para resposta. Situação atual: ${current.status}.`,
      );
    }

    this.notifyParticipants(updated);
    const [response] = await this.toReceivedResponses([updated]);
    return response;
  }

  /**
   * Pagamento por Pix: congela o preço da experiência no aceite, divide o
   * total em sinal e restante e abre o prazo do sinal. Experiência gratuita
   * dispensa o sinal; experiência que não existe mais fica sem pagamento.
   */
  private async paymentOnAcceptance(
    experienceId: Types.ObjectId,
    participantes: number,
  ): Promise<BookingPayment | undefined> {
    const experience = await this.experiences
      .findById(experienceId)
      .select('valorCentavos exigeSinal')
      .lean()
      .exec();
    if (!experience) return undefined;
    const aceitaEm = new Date();
    const split = splitPayment(experience.valorCentavos, participantes);
    return {
      valorPorPessoaCentavos: experience.valorCentavos,
      ...split,
      // Gratuita, ou a produtora escolheu não pedir sinal: vaga garantida no aceite.
      ...(split.sinalCentavos > 0 && experience.exigeSinal !== false
        ? {
            situacao: PaymentStatus.AGUARDANDO_SINAL,
            aceitaEm,
            prazoSinal: sinalDeadline(aceitaEm),
          }
        : { situacao: PaymentStatus.DISPENSADO, aceitaEm }),
    };
  }

  async beforeApplicationShutdown(): Promise<void> {
    await Promise.allSettled(this.pendingNotifications);
  }

  private notifyParticipants(booking: BookingDoc): void {
    const task = this.sendNotifications(booking)
      .catch((error: unknown) => {
        const name = error instanceof Error ? error.name : 'erro desconhecido';
        this.logger.warn(
          `Falha ao preparar notificações da pré-reserva: ${name}`,
        );
      })
      .finally(() => this.pendingNotifications.delete(task));
    this.pendingNotifications.add(task);
  }

  private async sendNotifications(booking: BookingDoc): Promise<void> {
    const [consumer, producer, experience] = await Promise.all([
      this.users.findById(booking.consumidor).select('email').lean().exec(),
      this.users.findById(booking.produtor).select('email').lean().exec(),
      this.experiences
        .findById(booking.experiencia)
        .select('nome')
        .lean()
        .exec(),
    ]);
    const id = booking._id.toString();
    const code = `CAF-${id.slice(-6).toUpperCase()}`;
    const appUrl = this.config.get<string>('APP_PUBLIC_URL');
    const cancelled = booking.status === BookingStatus.CANCELADA;
    const statusText = bookingStatusText(booking.status);
    const name = experience?.nome ?? UNKNOWN_EXPERIENCE_NAME;
    const purpose = cancelled ? 'booking_cancellation' : 'booking_response';
    const details = `Solicitação: ${code}\nExperiência: ${name}\nData: ${booking.data}\nHorário: ${booking.horario}`;
    const delays = parseRetryDelays(
      this.config.get<string>('MAIL_RETRY_DELAYS_MS'),
    );
    const recipients = [
      { to: consumer?.email, producerProfile: false },
      { to: producer?.email, producerProfile: true },
    ];
    await Promise.all(
      recipients.map(async ({ to, producerProfile }) => {
        if (!to) {
          this.metrics.recordMailFailure(purpose);
          this.logger.warn(
            'Notificação de pré-reserva sem destinatário disponível',
          );
          return;
        }
        const link = buildBookingConsultationLink(appUrl, id, {
          producer: producerProfile,
        });
        const intro =
          producerProfile && !cancelled
            ? `Sua resposta à solicitação de pré-reserva foi registrada como ${statusText}.`
            : `A solicitação de pré-reserva foi ${statusText}.`;
        const result = await sendWithRetry(
          (message) => this.mail.send(message),
          {
            to,
            subject:
              producerProfile && !cancelled
                ? `Resposta registrada: ${name}`
                : `Pré-reserva ${statusText}: ${name}`,
            text: `${intro}\n${details}${link ? `\nConsultar pré-reserva: ${link}` : ''}`,
          },
          delays,
        );
        if (!result.delivered) {
          this.metrics.recordMailFailure(purpose);
          this.logger.warn(
            `Notificação de pré-reserva não entregue após ${result.attempts} tentativas: ${result.errorName}`,
          );
        }
      }),
    );
  }

  private async toReceivedResponses(
    records: BookingDoc[],
  ): Promise<ReceivedBookingResponse[]> {
    if (records.length === 0) return [];

    const [experiences, consumers] = await Promise.all([
      this.experiences
        .find({ _id: { $in: records.map((record) => record.experiencia) } })
        .select('_id nome valorCentavos')
        .lean<ReceivedExperience[]>()
        .exec(),
      this.users
        .find({ _id: { $in: records.map((record) => record.consumidor) } })
        .select('_id nome')
        .lean<ReceivedConsumer[]>()
        .exec(),
    ]);
    const experienceById = new Map(
      experiences.map((experience) => [experience._id.toString(), experience]),
    );
    const consumerById = new Map(
      consumers.map((consumer) => [consumer._id.toString(), consumer]),
    );

    return records.map((record) => {
      const experience = experienceById.get(record.experiencia.toString());
      const consumer = consumerById.get(record.consumidor.toString());
      if (!experience || !consumer) {
        throw new NotFoundException(
          'Não foi possível carregar os dados da pré-reserva.',
        );
      }

      const id = record._id.toString();
      return {
        id,
        experienciaId: record.experiencia.toString(),
        data: record.data,
        horario: record.horario,
        participantes: record.participantes,
        formaPagamento: record.formaPagamento,
        ...(record.mensagem ? { mensagem: record.mensagem } : {}),
        status: record.status,
        criadoEm: (record.criadoEm ?? new Date()).toISOString(),
        ...(record.mensagemResposta
          ? { mensagemResposta: record.mensagemResposta }
          : {}),
        codigo: `CAF-${id.slice(-6).toUpperCase()}`,
        experienciaNome: experience.nome,
        consumidorNome: consumer.nome,
        valorTotal: (experience.valorCentavos * record.participantes) / 100,
      };
    });
  }

  /** Mesma visibilidade de `GET /experiences/:id`: disponível e de produtor ativo. */
  private async bookableExperience(
    id: string,
  ): Promise<BookableExperience | null> {
    if (!isObjectIdOrHexString(id)) return null;
    const experience = await this.experiences
      .findOne({ _id: id, disponivel: true })
      .select('produtor agenda duracao exigeSinal formasPagamentoNoDia')
      .lean<BookableExperience>()
      .exec();
    if (!experience) return null;
    const producer = await this.users
      .findOne({ _id: experience.produtor, perfil: Role.PRODUTOR, ativo: true })
      .select('_id')
      .lean()
      .exec();
    return producer ? experience : null;
  }

  /**
   * HU46/RF46: o consumidor cancela a própria solicitação pendente (RN20).
   *
   * A troca de situação é uma única escrita condicional em `pendente`: duas
   * requisições simultâneas, ou o cancelamento contra a resposta do produtor,
   * têm exatamente um vencedor, e a solicitação nunca volta a `pendente`
   * (RN21). Solicitação de terceiro responde como inexistente (404): quem não é
   * o dono não descobre que ela existe (CA05, RNF11).
   */
  async cancel(userId: string, id: string): Promise<CancelBookingResponse> {
    if (!isObjectIdOrHexString(id)) {
      throw new NotFoundException(BOOKING_NOT_FOUND);
    }
    const bookingId = new Types.ObjectId(id);
    const consumer = new Types.ObjectId(userId);

    const cancelled = await this.bookings
      .findOneAndUpdate(
        {
          _id: bookingId,
          consumidor: consumer,
          status: BookingStatus.PENDENTE,
        },
        { $set: { status: BookingStatus.CANCELADA, canceladaEm: new Date() } },
        { returnDocument: 'after' },
      )
      .lean<BookingDoc>()
      .exec();
    if (cancelled) {
      this.notifyParticipants(cancelled);
      return this.toResponse(cancelled);
    }

    // Nada foi gravado: descobre se a solicitação não é do usuário (404) ou se a
    // situação atual não permite cancelar (409).
    const current = await this.bookings
      .findOne({ _id: bookingId, consumidor: consumer })
      .select('status data horario pagamento')
      .lean<CancelSource>()
      .exec();
    if (!current) throw new NotFoundException(BOOKING_NOT_FOUND);
    if (current.status === BookingStatus.ACEITA)
      return this.cancelAccepted(
        { _id: bookingId, consumidor: consumer },
        current,
        'consumidora',
      );
    throw new ConflictException(
      NOT_CANCELLABLE[current.status] ?? NOT_CANCELLABLE_DEFAULT,
    );
  }

  /** A produtora cancela a aceita e sempre devolve o sinal pago. Outra produtora: 403. */
  async cancelByProducer(
    producerId: string,
    id: string,
  ): Promise<CancelBookingResponse> {
    if (!isObjectIdOrHexString(id)) {
      throw new NotFoundException(BOOKING_NOT_FOUND);
    }
    const bookingId = new Types.ObjectId(id);
    const current = await this.bookings
      .findById(bookingId)
      .select('produtor status data horario pagamento')
      .lean<CancelSource & Pick<Booking, 'produtor'>>()
      .exec();
    if (!current) throw new NotFoundException(BOOKING_NOT_FOUND);
    if (String(current.produtor) !== producerId) {
      throw new ForbiddenException(
        'Você não tem permissão para cancelar esta pré-reserva.',
      );
    }
    if (current.status !== BookingStatus.ACEITA) {
      throw new ConflictException(
        PRODUCER_NOT_CANCELLABLE[current.status] ?? STATUS_CHANGED,
      );
    }
    return this.cancelAccepted(
      { _id: bookingId, produtor: bookingProducerFilter(producerId) },
      current,
      'produtora',
    );
  }

  /**
   * Cancela a aceita aplicando a regra do sinal sobre a situação lida. A
   * gravação é condicionada a essa mesma situação: se ela mudou no meio
   * (sinal confirmado, outro cancelamento), nada é gravado e responde 409.
   */
  private async cancelAccepted(
    owner: Record<string, unknown>,
    current: CancelSource,
    quemCancela: QuemCancela,
  ): Promise<CancelBookingResponse> {
    const outcome = cancellationOutcome({
      quemCancela,
      data: current.data,
      horario: current.horario,
      pagamento: current.pagamento,
    });
    const cancelled = await this.bookings
      .findOneAndUpdate(
        {
          ...owner,
          status: BookingStatus.ACEITA,
          'pagamento.situacao': current.pagamento?.situacao ?? null,
        },
        {
          $set: {
            status: BookingStatus.CANCELADA,
            canceladaEm: new Date(),
            canceladaPor: quemCancela,
            ...(outcome.sinal === 'sem-sinal'
              ? {}
              : { 'pagamento.sinalNoCancelamento': outcome.sinal }),
          },
        },
        { returnDocument: 'after' },
      )
      .lean<BookingDoc>()
      .exec();
    if (!cancelled) throw new ConflictException(STATUS_CHANGED);
    this.notifyParticipants(cancelled);
    return {
      ...this.toResponse(cancelled),
      ...(outcome.sinal === 'sem-sinal'
        ? {}
        : {
            sinal: {
              resultado: outcome.sinal,
              valor: outcome.valorCentavos / 100,
            },
          }),
    };
  }

  private toResponse(booking: BookingDoc): BookingResponse {
    return {
      id: booking._id.toString(),
      experienciaId: booking.experiencia.toString(),
      data: booking.data,
      horario: booking.horario,
      participantes: booking.participantes,
      formaPagamento: booking.formaPagamento,
      ...(booking.mensagem ? { mensagem: booking.mensagem } : {}),
      status: booking.status,
      criadoEm: (booking.criadoEm ?? new Date()).toISOString(),
    };
  }
}
