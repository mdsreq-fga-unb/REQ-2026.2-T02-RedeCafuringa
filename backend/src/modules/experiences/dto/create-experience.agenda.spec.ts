import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateExperienceDto } from './create-experience.dto.js';

/** Campos de texto como chegam do multipart. */
const base = {
  nome: 'Trilha guiada da nascente',
  categoria: 'Experiência',
  descricao: 'Caminhada de 3 km até a nascente.',
  valorPorPessoa: '45',
  local: 'Sítio Boa Vista',
  duracao: '2 horas',
};
const agenda = JSON.stringify({ dias: [1], inicio: '08:00', fim: '12:00' });

async function messages(extra: Record<string, unknown>) {
  const dto = plainToInstance(CreateExperienceDto, { ...base, ...extra });
  const errors = await validate(dto, {
    whitelist: true,
    forbidNonWhitelisted: true,
  });
  return errors.flatMap((e) => Object.values(e.constraints ?? {}));
}

describe('experiência — agenda obrigatória no cadastro', () => {
  it('aceita o cadastro com a agenda informada', async () => {
    expect(await messages({ agenda })).toEqual([]);
  });

  it.each([
    ['ausente', {}],
    ['vazia', { agenda: '' }],
  ])('recusa o cadastro com a agenda %s', async (_, extra) => {
    expect(await messages(extra)).toContain(
      'Informe os dias e o período de atendimento da experiência',
    );
  });
});
