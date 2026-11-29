export type ExperienceSchedule = {
    dias: number[];
    inicio: string;
    fim: string;
};
export type ExperienceSession = { inicio: string; fim: string };

export const EMPTY_EXPERIENCE_SCHEDULE: ExperienceSchedule = {
    dias: [],
    inicio: "",
    fim: "",
};
export const EXPERIENCE_CLOCK = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

function minutes(value: string) {
    const [hour, minute] = value.split(":").map(Number);
    return hour * 60 + minute;
}

function clock(value: number) {
    return [Math.floor(value / 60), value % 60]
        .map((part) => String(part).padStart(2, "0"))
        .join(":");
}

/** Simula a agenda da API na demonstração e verifica o rascunho do produtor. */
export function experienceSessions(
    agenda: ExperienceSchedule,
    duration: string,
): ExperienceSession[] {
    const match = /^(\d{1,4}) (minutos?|horas?)$/.exec(duration);
    if (
        !match ||
        !agenda.dias.length ||
        !EXPERIENCE_CLOCK.test(agenda.inicio) ||
        !EXPERIENCE_CLOCK.test(agenda.fim)
    )
        return [];
    const length = Number(match[1]) * (match[2].startsWith("hora") ? 60 : 1);
    if (!length) return [];
    const sessions: ExperienceSession[] = [];
    for (
        let start = minutes(agenda.inicio);
        start + length <= minutes(agenda.fim);
        start += length
    ) {
        sessions.push({ inicio: clock(start), fim: clock(start + length) });
    }
    return sessions;
}
