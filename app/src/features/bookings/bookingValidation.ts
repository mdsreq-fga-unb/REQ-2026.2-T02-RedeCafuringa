import {
    EXPERIENCE_CLOCK,
    type ExperienceSchedule,
    type ExperienceSession,
} from "@/features/offers/experienceSchedule";
import {
    BOOKING_MESSAGE_MAX,
    MAX_PARTICIPANTS,
    PAYMENT_METHODS,
    type PaymentMethod,
    type BookingField,
    type BookingFormErrors,
    type BookingFormValues,
} from "./bookingTypes";

const REQUIRED_MESSAGES: Record<Exclude<BookingField, "mensagem">, string> = {
    data: "Informe a data desejada",
    horario: "Escolha o horário",
    participantes: "Informe o número de participantes",
    formaPagamento: "Escolha a forma de pagamento",
};

type Rule = { isValid: (value: string) => boolean; message: string };

const VALUE_RULES: Partial<Record<BookingField, Rule>> = {
    horario: {
        isValid: (value) => EXPERIENCE_CLOCK.test(value),
        message: "Escolha um horário da lista",
    },
    participantes: {
        isValid: (value) => {
            const count = Number(value);
            return (
                Number.isInteger(count) &&
                count >= 1 &&
                count <= MAX_PARTICIPANTS
            );
        },
        message: `Informe de 1 a ${MAX_PARTICIPANTS} participantes`,
    },
};

const PAYMENT_MESSAGE = "Escolha uma forma de pagamento da lista";

const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

function weekdayOf(value: string): number | undefined {
    if (!DATE_PATTERN.test(value)) return undefined;
    const date = new Date(value + "T00:00:00Z");
    if (
        !Number.isFinite(date.getTime()) ||
        date.toISOString().slice(0, 10) !== value
    )
        return undefined;
    return date.getUTCDay();
}

const brasiliaClock = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
});

function localDateTime(now: Date) {
    const { year, month, day, hour, minute } = Object.fromEntries(
        brasiliaClock
            .formatToParts(now)
            .map(({ type, value }) => [type, value]),
    );
    return `${year}-${month}-${day}T${hour}:${minute}`;
}

export function bookingToday(now = new Date()) {
    return localDateTime(now).slice(0, 10);
}

export function availableSessions(
    date: string,
    agenda?: ExperienceSchedule,
    sessions?: ExperienceSession[],
    now = new Date(),
) {
    const weekday = weekdayOf(date);
    if (weekday === undefined || !agenda?.dias.includes(weekday)) return [];
    const localNow = localDateTime(now);
    return (sessions ?? []).filter(
        ({ inicio }) => `${date}T${inicio}` > localNow,
    );
}

function validateSchedule(
    values: BookingFormValues,
    now: Date,
    errors: BookingFormErrors,
): void {
    const data = values.data.trim();
    if (!data) return; // a obrigatoriedade já foi tratada

    if (weekdayOf(data) === undefined) {
        errors.data = "Informe uma data válida";
        return;
    }

    const localNow = localDateTime(now);
    if (data < localNow.slice(0, 10)) {
        errors.data = "A data não pode estar no passado";
        return;
    }

    if (errors.horario) return; // horário ausente ou inválido já tem erro
    if (`${data}T${values.horario}` <= localNow) {
        errors.horario = "Esse horário já passou";
    }
}

export function validateBookingForm(
    values: BookingFormValues,
    now: Date = new Date(),
    /** Formas que a experiência aceita; por padrão, todas. */
    accepted: readonly PaymentMethod[] = PAYMENT_METHODS,
): BookingFormErrors {
    const errors: BookingFormErrors = {};
    for (const field of Object.keys(
        REQUIRED_MESSAGES,
    ) as (keyof typeof REQUIRED_MESSAGES)[]) {
        const value = values[field].trim();
        if (!value) {
            errors[field] = REQUIRED_MESSAGES[field];
            continue;
        }
        const rule = VALUE_RULES[field];
        if (rule && !rule.isValid(value)) errors[field] = rule.message;
    }
    const payment = values.formaPagamento.trim();
    if (payment && !(accepted as readonly string[]).includes(payment)) {
        errors.formaPagamento = PAYMENT_MESSAGE;
    }
    if (values.mensagem.length > BOOKING_MESSAGE_MAX) {
        errors.mensagem = `Escreva uma mensagem de até ${BOOKING_MESSAGE_MAX} caracteres`;
    }
    validateSchedule(values, now, errors);
    return errors;
}
