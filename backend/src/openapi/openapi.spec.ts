import SwaggerParser from '@apidevtools/swagger-parser';
import type { OpenAPIObject } from '@nestjs/swagger';
import { getMetadataStorage } from 'class-validator';
import { OPENAPI_VERSION } from '../app.setup.js';
import { ErrorResponse } from '../common/dto/error.response.js';
import { ReceivedBookingResponse } from '../modules/bookings/dto/received-booking.response.js';
import { RespondBookingDto } from '../modules/bookings/dto/respond-booking.dto.js';
import { LoginDto } from '../modules/auth/dto/login.dto.js';
import { LoginResponse } from '../modules/auth/dto/login.response.js';
import { CreateConsumerDto } from '../modules/users/dto/create-consumer.dto.js';
import { UserDetailResponse } from '../modules/users/dto/user-detail.response.js';
import { UserListResponse } from '../modules/users/dto/user-list.response.js';
import { UserSummaryResponse } from '../modules/users/dto/user-summary.response.js';
import { UserResponse } from '../modules/users/dto/user.response.js';
import { generateOpenApiDocument } from './generate-openapi.js';

type SchemaProperty = {
  description?: string;
  example?: unknown;
  $ref?: string;
};

type Operation = {
  operationId?: string;
  summary?: string;
  description?: string;
  tags?: string[];
  security?: Record<string, string[]>[];
  responses: Record<string, { content?: unknown; headers?: unknown }>;
};

describe('contrato OpenAPI', () => {
  let doc: OpenAPIObject;
  let operations: { method: string; path: string; op: Operation }[];

  beforeAll(async () => {
    doc = await generateOpenApiDocument();
    operations = Object.entries(doc.paths).flatMap(([path, item]) =>
      Object.entries(item as Record<string, Operation>)
        .filter(([method]) =>
          ['get', 'post', 'put', 'patch', 'delete'].includes(method),
        )
        .map(([method, op]) => ({ method, path, op })),
    );
  }, 60_000);

  it('é um OpenAPI 3 válido (referências resolvem, schemas bem formados)', async () => {
    await expect(
      SwaggerParser.validate(structuredClone(doc) as never),
    ).resolves.toBeDefined();
  });

  it('declara versão do contrato, servidor, contato e esquema Bearer', () => {
    expect(doc.openapi).toMatch(/^3\./);
    expect(doc.info.version).toBe(OPENAPI_VERSION);
    expect(doc.info.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(doc.info.contact?.name).toBe('Equipe Bytelab');
    expect(doc.servers?.length).toBeGreaterThan(0);
    expect(doc.components?.securitySchemes).toMatchObject({
      bearer: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
    });
  });

  it('expõe exatamente as rotas públicas esperadas e nenhuma de métricas', () => {
    expect(
      operations.map((o) => `${o.method.toUpperCase()} ${o.path}`).sort(),
    ).toEqual([
      'DELETE /api/v1/producers/me/photo',
      'DELETE /api/v1/users/{id}',
      'GET /api/v1/auth/me',
      'GET /api/v1/bookings/mine',
      'GET /api/v1/bookings/notifications',
      'GET /api/v1/bookings/received',
      'GET /api/v1/bookings/received/{id}',
      'GET /api/v1/bookings/{id}',
      'GET /api/v1/experiences',
      'GET /api/v1/experiences/{id}',
      'GET /api/v1/experiences/{id}/photos/{photoId}',
      'GET /api/v1/health',
      'GET /api/v1/health/live',
      'GET /api/v1/health/ready',
      'GET /api/v1/producers',
      'GET /api/v1/producers/me/trajectory',
      'GET /api/v1/producers/{id}/photo',
      'GET /api/v1/producers/{id}/trajectory',
      'GET /api/v1/products',
      'GET /api/v1/products/{id}',
      'GET /api/v1/products/{id}/photos/{photoId}',
      'GET /api/v1/search',
      'GET /api/v1/users',
      'GET /api/v1/users/producers/me',
      'GET /api/v1/users/{id}',
      'PATCH /api/v1/bookings/received/{id}/cancel',
      'PATCH /api/v1/bookings/received/{id}/payment/confirm',
      'PATCH /api/v1/bookings/received/{id}/payment/not-found',
      'PATCH /api/v1/bookings/received/{id}/payment/received',
      'PATCH /api/v1/bookings/received/{id}/payment/refunded',
      'PATCH /api/v1/bookings/received/{id}/payment/waive',
      'PATCH /api/v1/bookings/received/{id}/response',
      'PATCH /api/v1/bookings/{id}/cancel',
      'PATCH /api/v1/bookings/{id}/payment/sent',
      'PATCH /api/v1/experiences/{id}/agenda',
      'POST /api/v1/auth/login',
      'POST /api/v1/auth/password-reset/confirm',
      'POST /api/v1/auth/password-reset/request',
      'POST /api/v1/auth/password-reset/validate',
      'POST /api/v1/bookings',
      'POST /api/v1/experiences',
      'POST /api/v1/products',
      'POST /api/v1/users/admins',
      'POST /api/v1/users/consumers',
      'POST /api/v1/users/producers',
      'POST /api/v1/users/producers/check-identity',
      'PUT /api/v1/producers/me/photo',
      'PUT /api/v1/producers/me/trajectory',
      'PUT /api/v1/users/consumers/me',
      'PUT /api/v1/users/me/terms',
      'PUT /api/v1/users/producers/me',
    ]);
  });

  it('toda operação tem operationId único, resumo, descrição e tag', () => {
    const ids = operations.map((o) => o.op.operationId);
    expect(new Set(ids).size).toBe(ids.length);
    for (const { method, path, op } of operations) {
      const name = `${method} ${path}`;
      expect(op.operationId, name).toMatch(/^[a-z]+[A-Za-z]+$/);
      expect(op.summary, name).toBeTruthy();
      expect(op.description, name).toBeTruthy();
      expect(op.tags?.length, name).toBeGreaterThan(0);
    }
  });

  it('toda tag usada está descrita', () => {
    const described = new Set((doc.tags ?? []).map((t) => t.name));
    for (const { op } of operations) {
      for (const tag of op.tags ?? []) expect(described.has(tag)).toBe(true);
    }
  });

  it('só /auth/me, aceite dos termos, rotas administrativas, trajetória e foto próprias, cadastros de oferta e rotas de pré-reserva exigem Bearer; o resto é público', () => {
    const protectedOps = operations
      .filter((o) => o.op.security?.some((s) => 'bearer' in s))
      .map((o) => `${o.method} ${o.path}`);
    expect(protectedOps.sort()).toEqual([
      'delete /api/v1/producers/me/photo',
      'delete /api/v1/users/{id}',
      'get /api/v1/auth/me',
      'get /api/v1/bookings/mine',
      'get /api/v1/bookings/notifications',
      'get /api/v1/bookings/received',
      'get /api/v1/bookings/received/{id}',
      'get /api/v1/bookings/{id}',
      'get /api/v1/producers/me/trajectory',
      'get /api/v1/users',
      'get /api/v1/users/producers/me',
      'get /api/v1/users/{id}',
      'patch /api/v1/bookings/received/{id}/cancel',
      'patch /api/v1/bookings/received/{id}/payment/confirm',
      'patch /api/v1/bookings/received/{id}/payment/not-found',
      'patch /api/v1/bookings/received/{id}/payment/received',
      'patch /api/v1/bookings/received/{id}/payment/refunded',
      'patch /api/v1/bookings/received/{id}/payment/waive',
      'patch /api/v1/bookings/received/{id}/response',
      'patch /api/v1/bookings/{id}/cancel',
      'patch /api/v1/bookings/{id}/payment/sent',
      'patch /api/v1/experiences/{id}/agenda',
      'post /api/v1/bookings',
      'post /api/v1/experiences',
      'post /api/v1/products',
      'post /api/v1/users/admins',

      'put /api/v1/producers/me/photo',
      'put /api/v1/producers/me/trajectory',
      'put /api/v1/users/consumers/me',
      'put /api/v1/users/me/terms',
      'put /api/v1/users/producers/me',
    ]);
  });

  it('respostas de erro usam o schema ErrorResponse; 429 documenta Retry-After', () => {
    expect(doc.components?.schemas).toHaveProperty('ErrorResponse');
    for (const { method, path, op } of operations) {
      for (const [status, response] of Object.entries(op.responses)) {
        if (!status.startsWith('4')) continue;
        expect(
          JSON.stringify(response),
          `${method} ${path} ${status}`,
        ).toContain('#/components/schemas/ErrorResponse');
        if (status === '429') {
          expect(response.headers, `${method} ${path}`).toHaveProperty(
            'Retry-After',
          );
        }
      }
    }
  });

  it('não vaza dados sensíveis nos schemas (senha só na entrada, CPF mascarado na saída)', () => {
    const schemas = doc.components?.schemas as Record<
      string,
      { properties?: Record<string, { description?: string }> }
    >;
    for (const out of [
      'UserResponse',
      'ProducerResponse',
      'AdminResponse',
      'LoginResponse',
      'UserSummaryResponse',
      'UserDetailResponse',
    ]) {
      expect(Object.keys(schemas[out].properties ?? {})).not.toContain('senha');
      expect(Object.keys(schemas[out].properties ?? {})).not.toContain('hash');
    }
    expect(schemas.UserResponse.properties?.cpf.description).toMatch(
      /mascarado/i,
    );
    // HU04: a consulta administrativa só expõe documentos mascarados.
    expect(schemas.UserSummaryResponse.properties).not.toHaveProperty('cpf');
    expect(schemas.UserDetailResponse.properties?.cpf.description).toMatch(
      /mascarado/i,
    );
    expect(schemas.UserDetailResponse.properties?.cnpj.description).toMatch(
      /mascarado/i,
    );
  });

  it('toda propriedade de schema tem descrição ou exemplo', () => {
    const schemas = doc.components?.schemas as Record<
      string,
      { properties?: Record<string, SchemaProperty> }
    >;
    for (const [schemaName, schema] of Object.entries(schemas)) {
      for (const [prop, def] of Object.entries(schema.properties ?? {})) {
        expect(
          def.description || def.example !== undefined || def.$ref,
          `${schemaName}.${prop}`,
        ).toBeTruthy();
      }
    }
  });

  it('toda operação documenta uma resposta de sucesso (2xx)', () => {
    for (const { method, path, op } of operations) {
      const success = Object.entries(op.responses).filter(([status]) =>
        status.startsWith('2'),
      );
      expect(success.length, `${method} ${path}`).toBeGreaterThan(0);
      for (const [status, response] of success) {
        // 204 e respostas sem corpo não têm schema; o resto precisa tê-lo.
        if (status === '204') continue;
        expect(
          JSON.stringify(response),
          `${method} ${path} ${status}`,
        ).toContain('"schema"');
      }
    }
  });

  it('campo @IsOptional nos DTOs de entrada não aparece como obrigatório', () => {
    const schemas = doc.components?.schemas as Record<
      string,
      { required?: string[] }
    >;
    const storage = getMetadataStorage();
    for (const dto of [LoginDto, CreateConsumerDto, RespondBookingDto]) {
      const optional = storage
        .getTargetValidationMetadatas(dto, '', false, false)
        .filter((m) => m.type === 'conditionalValidation')
        .map((m) => m.propertyName);
      for (const prop of optional) {
        expect(
          schemas[dto.name].required ?? [],
          `${dto.name}.${prop}`,
        ).not.toContain(prop);
      }
    }
  });

  it('pagamento por Pix: chave da produtora, sinal, cancelamento e notificações', () => {
    type Prop = {
      type?: string;
      nullable?: boolean;
      enum?: string[];
      $ref?: string;
      allOf?: Array<{ $ref?: string }>;
      items?: { enum?: string[] };
    };
    const schemas = doc.components?.schemas as Record<
      string,
      { required?: string[]; properties?: Record<string, Prop> }
    >;
    const props = (name: string) => schemas[name]?.properties ?? {};
    const refersTo = (prop: Prop | undefined, schema: string) =>
      JSON.stringify(prop ?? {}).includes(`#/components/schemas/${schema}`);

    // Chave Pix: a produtora envia e vê; o perfil público nunca traz.
    expect(refersTo(props('SaveTrajectoryDto').pix, 'SavePixDto')).toBe(true);
    expect(props('SaveTrajectoryDto').pix?.nullable).toBe(true);
    expect(props('SavePixDto').tipo?.enum).toEqual([
      'cpf',
      'cnpj',
      'telefone',
      'email',
      'aleatoria',
    ]);
    expect(refersTo(props('OwnTrajectoryResponse').pix, 'OwnPixResponse')).toBe(
      true,
    );
    expect(props('PublicTrajectoryResponse')).not.toHaveProperty('pix');

    // Sinal no detalhe da pré-reserva, com a situação valendo agora.
    expect(
      refersTo(
        props('BookingDetailResponse').pagamento,
        'BookingPaymentResponse',
      ),
    ).toBe(true);
    expect(
      refersTo(props('BookingDetailResponse').pix, 'BookingPixResponse'),
    ).toBe(true);
    expect(props('BookingPaymentResponse').situacao?.enum).toEqual([
      'aguardando-sinal',
      'comprovante-enviado',
      'sinal-confirmado',
      'expirado',
      'dispensado',
      'pagamento-recebido',
    ]);
    expect(props('BookingPaymentResponse').devolucao?.enum).toEqual([
      'pendente',
      'feita',
      'retido',
    ]);

    // Cancelamento com o destino do sinal, e as notificações de cada passo.
    expect(
      refersTo(props('CancelBookingResponse').sinal, 'CancelDepositResponse'),
    ).toBe(true);
    expect(props('BookingNotificationResponse')).toHaveProperty('pagamento');
    expect(props('BookingNotificationResponse')).toHaveProperty('devolucao');

    // Experiência: sinal e formas aceitas no dia, sempre presentes na resposta.
    expect(schemas.ExperienceResponse.required).toEqual(
      expect.arrayContaining(['exigeSinal', 'formasPagamentoNoDia']),
    );
    const form = JSON.stringify(
      (
        doc.paths['/api/v1/experiences'] as Record<
          string,
          { requestBody?: unknown }
        >
      ).post.requestBody,
    );
    expect(form).toContain('"exigeSinal"');
    expect(form).toContain('"formasPagamentoNoDia"');
  });

  it('vídeo do YouTube: link opcional na entrada e id na saída', () => {
    const schemas = doc.components?.schemas as Record<
      string,
      {
        required?: string[];
        properties?: Record<string, { type?: string; nullable?: boolean }>;
      }
    >;
    // Cadastros de oferta são multipart: o corpo é descrito na própria rota.
    for (const path of ['/api/v1/products', '/api/v1/experiences']) {
      const body = JSON.stringify(
        (doc.paths[path] as Record<string, { requestBody?: unknown }>).post
          .requestBody,
      );
      const form = (
        JSON.parse(body) as {
          content: Record<
            string,
            { schema: { required?: string[]; properties: object } }
          >;
        }
      ).content['multipart/form-data'].schema;
      expect(form.properties, path).toHaveProperty('videoUrl');
      expect(form.required ?? [], path).not.toContain('videoUrl');
    }
    expect(schemas.SaveTrajectoryDto.properties).toHaveProperty('videoUrl');
    expect(schemas.SaveTrajectoryDto.required ?? []).not.toContain('videoUrl');
    expect(schemas.SaveTrajectoryDto.properties?.videoUrl).toMatchObject({
      type: 'string',
      nullable: true,
    });
    for (const output of ['ProductResponse', 'ExperienceResponse']) {
      expect(schemas[output].properties?.videoId, output).toMatchObject({
        type: 'string',
        nullable: true,
      });
    }
    for (const output of [
      'OwnTrajectoryResponse',
      'PublicTrajectoryResponse',
    ]) {
      expect(schemas[output].properties, output).toHaveProperty('videoId');
      expect(schemas[output].required ?? [], output).not.toContain('videoId');
    }
  });

  it('todo DTO usado na API aparece no contrato', () => {
    const names = Object.keys(doc.components?.schemas ?? {});
    for (const dto of [
      ErrorResponse,
      LoginDto,
      LoginResponse,
      CreateConsumerDto,
      UserResponse,
      UserListResponse,
      UserSummaryResponse,
      UserDetailResponse,
      ReceivedBookingResponse,
      RespondBookingDto,
    ]) {
      expect(names).toContain(dto.name);
    }
  });
});
