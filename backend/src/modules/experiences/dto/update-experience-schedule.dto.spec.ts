import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { UpdateExperienceScheduleDto } from './update-experience-schedule.dto.js';

const agenda = { dias: [1, 2], inicio: '08:00', fim: '12:00' };

async function messages(body: unknown) {
  const dto = plainToInstance(UpdateExperienceScheduleDto, body);
  const errors = await validate(dto, {
    whitelist: true,
    forbidNonWhitelisted: true,
  });
  const flat = (list: typeof errors): string[] =>
    list.flatMap((e) => [
      ...Object.values(e.constraints ?? {}),
      ...flat(e.children ?? []),
    ]);
  return flat(errors);
}

describe('PATCH da agenda — corpo JSON aninhado', () => {
  it('aceita dias e período como objeto', async () => {
    expect(await messages({ agenda })).toEqual([]);
  });

  it.each([
    ['sem agenda', {}],
    ['agenda em texto', { agenda: JSON.stringify(agenda) }],
    ['sem dias', { agenda: { ...agenda, dias: [] } }],
    ['dia fora de 0 a 6', { agenda: { ...agenda, dias: [7] } }],
    ['dia não inteiro', { agenda: { ...agenda, dias: [1.5] } }],
    [
      'mais de sete dias',
      { agenda: { ...agenda, dias: [0, 1, 2, 3, 4, 5, 6, 0] } },
    ],
    ['início fora do formato', { agenda: { ...agenda, inicio: '8h' } }],
    ['fim fora do formato', { agenda: { ...agenda, fim: '24:00' } }],
    ['campo desconhecido', { agenda: { ...agenda, extra: true } }],
  ])('recusa %s', async (_, body) => {
    expect((await messages(body)).length).toBeGreaterThan(0);
  });
});
