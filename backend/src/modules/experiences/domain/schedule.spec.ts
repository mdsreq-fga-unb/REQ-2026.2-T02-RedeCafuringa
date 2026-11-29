import { experienceSessions, readSchedule } from './schedule.js';

describe('sessões consecutivas da experiência', () => {
  it.each([
    [
      '08:00',
      '12:00',
      '60 minutos',
      ['08:00–09:00', '09:00–10:00', '10:00–11:00', '11:00–12:00'],
    ],
    ['09:00', '12:30', '90 minutos', ['09:00–10:30', '10:30–12:00']],
    [
      '14:00',
      '16:00',
      '30 minutos',
      ['14:00–14:30', '14:30–15:00', '15:00–15:30', '15:30–16:00'],
    ],
  ])(
    'gera sessões completas entre %s e %s com %s',
    (inicio, fim, duration, expected) => {
      expect(
        experienceSessions({ dias: [2], inicio, fim }, duration).map(
          ({ inicio, fim }) => inicio + '–' + fim,
        ),
      ).toEqual(expected);
    },
  );

  it.each(['0 minutos', '-30 minutos', '3 horas'])(
    'não gera horários com duração %s em uma janela de uma hora',
    (duration) => {
      expect(
        experienceSessions(
          { dias: [2], inicio: '08:00', fim: '09:00' },
          duration,
        ),
      ).toEqual([]);
    },
  );

  it.each([
    undefined,
    { dias: [], inicio: '08:00', fim: '09:00' },
    { dias: [2], inicio: '10:00', fim: '09:00' },
  ])('não fornece sessões para configuração inválida %j', (agenda) =>
    expect(experienceSessions(agenda, '30 minutos')).toEqual([]),
  );
});

describe('leitura da agenda enviada pela API', () => {
  const valid = { dias: [1, 3], inicio: '08:00', fim: '12:00' };

  it('lê JSON de formulário multipart e normaliza dias duplicados e desordenados', () => {
    expect(readSchedule(JSON.stringify({ ...valid, dias: [3, 1, 3] }))).toEqual(
      valid,
    );
  });

  it.each([
    '{',
    '123',
    { ...valid, dias: '1,3' },
    { ...valid, dias: [0, 1, 2, 3, 4, 5, 6, 6] },
    { ...valid, dias: [1.5] },
    { ...valid, dias: [-1] },
    { ...valid, dias: [7] },
    { ...valid, inicio: undefined },
    { ...valid, inicio: '08:60' },
    { ...valid, fim: undefined },
    { ...valid, fim: '24:00' },
  ])('recusa a agenda inválida %j', (agenda) => {
    expect(readSchedule(agenda)).toBeUndefined();
  });
});
