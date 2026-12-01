import { PaymentMethod } from '../../bookings/domain/booking.js';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProductProducerResponse } from '../../products/dto/product.response.js';
import { ExperienceCategory } from '../domain/experience.js';

class ExperienceScheduleResponse {
  @ApiProperty({
    type: [Number],
    example: [1, 2, 3, 4, 5],
    description: 'Dias de 0 (domingo) a 6 (sábado)',
  })
  dias: number[];

  @ApiProperty({ example: '08:00' })
  inicio: string;

  @ApiProperty({ example: '12:00' })
  fim: string;
}

class ExperienceSessionResponse {
  @ApiProperty({ example: '08:00' })
  inicio: string;

  @ApiProperty({ example: '09:00' })
  fim: string;
}

/** Experiência como apresentada ao produtor e ao público (HU21). */
export class ExperienceResponse {
  @ApiProperty({ example: '64b0c0ffee0000000000e001' })
  id: string;

  @ApiProperty({ example: 'Trilha guiada da nascente' })
  nome: string;

  @ApiProperty({
    enum: ExperienceCategory,
    example: ExperienceCategory.EXPERIENCIA,
  })
  categoria: ExperienceCategory;

  @ApiProperty({
    example: 'Caminhada de 3 km até a nascente, com parada para café da roça.',
  })
  descricao: string;

  @ApiProperty({ example: 45, description: 'Reais, até 2 casas decimais' })
  valorPorPessoa: number;

  @ApiProperty({ example: 'Sítio Boa Vista, Núcleo Rural Cafuringa' })
  local: string;

  @ApiProperty({ example: '2 horas' })
  duracao: string;

  @ApiPropertyOptional({
    type: ExperienceScheduleResponse,
    description: 'Dias e período no horário de Brasília',
  })
  agenda?: ExperienceScheduleResponse;

  @ApiPropertyOptional({
    type: [ExperienceSessionResponse],
    description: 'Sessões completas do período configurado',
  })
  sessoes?: ExperienceSessionResponse[];

  @ApiProperty({
    type: [String],
    example: [
      '/experiences/64b0c0ffee0000000000e001/photos/64b0c0ffee0000000000f001?v=Q2FmdXJpbmdhRm90',
    ],
    description:
      'Caminhos das fotos, na ordem enviada, relativos à URL base da API. Mudam a cada foto nova, então podem ficar em cache indefinidamente.',
  })
  fotos: string[];

  @ApiProperty({
    type: ProductProducerResponse,
    description:
      'Responsável pela oferta (CA03, CA08, RN09): só dados de divulgação, nunca e-mail, telefone ou documentos',
  })
  produtor: ProductProducerResponse;

  @ApiProperty({
    type: String,
    nullable: true,
    example: 'dQw4w9WgXcQ',
    description:
      'Id do vídeo do YouTube divulgado pelo produtor, ou `null` sem vídeo. O app monta o embed em https://www.youtube-nocookie.com/embed/{videoId}.',
  })
  videoId: string | null;

  @ApiProperty({
    example: '2026-11-16T12:00:00.000Z',
    description: 'Data do cadastro',
  })
  criadoEm: string;

  @ApiProperty({
    example: true,
    description:
      'Se a oferta está disponível (RN10). As rotas públicas só devolvem disponíveis.',
  })
  disponivel: boolean;

  @ApiProperty({
    example: true,
    description:
      'Pagamento por Pix: se o aceite pede sinal de 50% para garantir a vaga',
  })
  exigeSinal: boolean;

  @ApiProperty({
    enum: PaymentMethod,
    isArray: true,
    example: ['dinheiro', 'pix'],
    description:
      'Formas que a produtora aceita no dia; vazio é combinar com ela',
  })
  formasPagamentoNoDia: PaymentMethod[];
}

/** Página do catálogo público de experiências (mesmo formato de `GET /products`). */
export class ExperienceListResponse {
  @ApiProperty({
    type: [ExperienceResponse],
    description:
      'Experiências da página, da mais nova à mais antiga; vazio quando não há registros.',
  })
  itens: ExperienceResponse[];

  @ApiProperty({ example: 12, description: 'Total que atende aos filtros' })
  total: number;

  @ApiProperty({ example: 1, description: 'Página devolvida' })
  pagina: number;

  @ApiProperty({ example: 20, description: 'Tamanho da página' })
  limite: number;
}
