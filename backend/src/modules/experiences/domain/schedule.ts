import { normalizeDuracao } from './experience.js';

export const CLOCK_PATTERN = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
export type ExperienceSchedule = {
  dias: number[];
  inicio: string;
  fim: string;
};
export type ExperienceSession = { inicio: string; fim: string };

function minutes(value: string): number {
  const [hour, minute] = value.split(':').map(Number);
  return hour * 60 + minute;
}

function clock(value: number): string {
  return [Math.floor(value / 60), value % 60]
    .map((part) => String(part).padStart(2, '0'))
    .join(':');
}

export function readSchedule(value: unknown): ExperienceSchedule | undefined {
  if (typeof value === 'string') {
    try {
      value = JSON.parse(value) as unknown;
    } catch {
      return undefined;
    }
  }
  if (!value || typeof value !== 'object') return undefined;
  const { dias, inicio, fim } = value as Partial<ExperienceSchedule>;
  if (
    !Array.isArray(dias) ||
    !dias.length ||
    dias.length > 7 ||
    dias.some((day) => !Number.isInteger(day) || day < 0 || day > 6) ||
    typeof inicio !== 'string' ||
    !CLOCK_PATTERN.test(inicio) ||
    typeof fim !== 'string' ||
    !CLOCK_PATTERN.test(fim) ||
    inicio >= fim
  )
    return undefined;
  return { dias: [...new Set(dias)].sort((a, b) => a - b), inicio, fim };
}

export function experienceSessions(
  value: unknown,
  duration: unknown,
): ExperienceSession[] {
  const schedule = readSchedule(value);
  const normalized = normalizeDuracao(duration);
  if (!schedule || !normalized) return [];
  const [amount, unit] = normalized.split(' ');
  const length = Number(amount) * (unit.startsWith('hora') ? 60 : 1);
  const sessions: ExperienceSession[] = [];
  const closing = minutes(schedule.fim);
  for (
    let start = minutes(schedule.inicio);
    start + length <= closing;
    start += length
  ) {
    sessions.push({ inicio: clock(start), fim: clock(start + length) });
  }
  return sessions;
}
