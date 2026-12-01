import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { BackButton } from "@/components/navigation/BackButton";
import { ActionButton } from "@/components/ui/ActionButton";
import type { Product } from "@/features/offers/productTypes";
import {
    BookingDateField,
    BookingSelectField,
    BookingTimeField,
    BookingParticipantsField,
    BookingTextAreaField,
} from "./BookingFields";
import {
    clearBookingDraft,
    loadBookingDraft,
    saveBookingDraft,
} from "./bookingDraft";
import { describeBookingError } from "./bookingErrors";
import { acceptedPaymentMethods, paymentOptionsFor } from "./bookingOptions";
import { buildBookingPayload } from "./bookingPayload";
import { createBooking } from "./bookingService";
import type {
    Booking,
    BookingField,
    BookingFormErrors,
    BookingFormValues,
} from "./bookingTypes";
import { availableSessions, validateBookingForm } from "./bookingValidation";
import { depositNotice } from "./bookingDepositNotice";

/** Pagamento por Pix: o que acontece com o pagamento se a produtora aceitar. */
function DepositNotice({
    experience,
    participants,
    method,
}: {
    experience: BookingExperience;
    participants: number;
    method: string;
}) {
    const text = depositNotice({
        pricePerPerson: experience.price ?? 0,
        participants,
        requiresDeposit: experience.requiresDeposit,
        method,
    });
    return (
        <p className="booking-deposit-notice" aria-live="polite">
            {text}
        </p>
    );
}
import "./bookings.css";

export type BookingExperience = Pick<
    Product,
    "id" | "name" | "producerName" | "local" | "duracao" | "agenda" | "sessoes"
> &
    Partial<Pick<Product, "price" | "requiresDeposit" | "dayPaymentMethods">>;

type BookingFormPageProps = {
    experience: BookingExperience;
    onBack: () => void;
    onSent: (booking: Booking) => void;
};

const EMPTY_VALUES: BookingFormValues = {
    data: "",
    horario: "",
    participantes: "",
    formaPagamento: "",
    mensagem: "",
};

const FIELD_IDS: Record<BookingField, string> = {
    data: "booking-date",
    horario: "booking-time",
    participantes: "booking-participants",
    formaPagamento: "booking-payment",
    mensagem: "booking-message",
};

/** Ordem da tela: o primeiro campo com erro recebe o foco. */
const FOCUS_ORDER: BookingField[] = [
    "data",
    "horario",
    "participantes",
    "formaPagamento",
    "mensagem",
];

export function BookingFormPage({
    experience,
    onBack,
    onSent,
}: BookingFormPageProps) {
    // O rascunho só existe depois de uma falha no envio (CA08): quem volta ao
    // formulário, ou entra de novo após a sessão expirar, retoma de onde parou.
    const [values, setValues] = useState<BookingFormValues>(
        () => loadBookingDraft(experience.id) ?? EMPTY_VALUES,
    );
    const [now, setNow] = useState(() => new Date());
    const hasDate = Boolean(values.data);
    useEffect(() => {
        if (!hasDate) return;
        const timer = window.setInterval(() => setNow(new Date()), 15_000);
        return () => window.clearInterval(timer);
    }, [hasDate]);
    const { agenda, sessoes } = experience;
    const options = availableSessions(values.data, agenda, sessoes, now);
    const [errors, setErrors] = useState<BookingFormErrors>({});
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [focusRequest, setFocusRequest] = useState<{
        id: string;
        n: number;
    } | null>(null);

    // O foco só pode ir para o campo depois que o erro foi renderizado.
    useEffect(() => {
        if (focusRequest) document.getElementById(focusRequest.id)?.focus();
    }, [focusRequest]);

    const requestFocus = (id: string) =>
        setFocusRequest((current) => ({ id, n: (current?.n ?? 0) + 1 }));

    const setField = (field: keyof BookingFormValues, value: string) =>
        setValues((current) => ({ ...current, [field]: value }));

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (submitting) return;
        setSubmitError(null);

        const currentTime = new Date();
        const validationErrors = validateBookingForm(
            values,
            currentTime,
            acceptedPaymentMethods(experience),
        );
        if (
            !validationErrors.data &&
            !validationErrors.horario &&
            !availableSessions(values.data, agenda, sessoes, currentTime).some(
                ({ inicio }) => inicio === values.horario,
            )
        ) {
            validationErrors.horario =
                "Escolha um horário disponível para a data";
        }
        setErrors(validationErrors);
        const firstInvalid = FOCUS_ORDER.find(
            (field) => validationErrors[field],
        );
        if (firstInvalid) {
            requestFocus(FIELD_IDS[firstInvalid]);
            return;
        }

        setSubmitting(true);
        let booking: Booking;
        try {
            booking = await createBooking(
                buildBookingPayload(experience.id, values),
            );
        } catch (error) {
            saveBookingDraft(experience.id, values);
            setSubmitError(describeBookingError(error));
            return;
        } finally {
            setSubmitting(false);
        }
        clearBookingDraft(experience.id);
        onSent(booking);
    };

    return (
        <section className="login-page booking-page">
            <BackButton label="Voltar" onClick={onBack} />
            <h1>Planeje seu encontro</h1>

            <div className="booking-summary">
                <p>Anfitrião: {experience.producerName}</p>
                {experience.duracao && <p>Duração: {experience.duracao}</p>}
                {experience.local && <p>Local: {experience.local}</p>}
            </div>
            <DepositNotice
                experience={experience}
                participants={Number(values.participantes) || 0}
                method={values.formaPagamento}
            />

            <form
                className="login-form booking-form"
                noValidate
                onSubmit={handleSubmit}
            >
                <BookingDateField
                    id={FIELD_IDS.data}
                    label="Data desejada"
                    required
                    value={values.data}
                    error={errors.data}
                    onChange={(data) => {
                        const currentTime = new Date();
                        setNow(currentTime);
                        setValues((current) => ({
                            ...current,
                            data,
                            horario: availableSessions(
                                data,
                                agenda,
                                sessoes,
                                currentTime,
                            ).some(({ inicio }) => inicio === current.horario)
                                ? current.horario
                                : "",
                        }));
                        setErrors((current) => ({
                            ...current,
                            data: undefined,
                            horario: undefined,
                        }));
                    }}
                />
                <BookingTimeField
                    key={values.data}
                    id={FIELD_IDS.horario}
                    label="Horário"
                    required
                    value={
                        options.some(({ inicio }) => inicio === values.horario)
                            ? values.horario
                            : ""
                    }
                    dateSelected={Boolean(values.data)}
                    options={options.map(({ inicio, fim }) => ({
                        value: inicio,
                        label: `${inicio} – ${fim}`,
                    }))}
                    error={errors.horario}
                    onChange={(value) => {
                        const currentTime = new Date();
                        setNow(currentTime);
                        if (
                            availableSessions(
                                values.data,
                                agenda,
                                sessoes,
                                currentTime,
                            ).some(({ inicio }) => inicio === value)
                        ) {
                            setField("horario", value);
                            setErrors((current) => ({
                                ...current,
                                horario: undefined,
                            }));
                        }
                    }}
                />
                <BookingParticipantsField
                    id={FIELD_IDS.participantes}
                    label="Participantes"
                    required
                    value={values.participantes}
                    error={errors.participantes}
                    onChange={(value) => setField("participantes", value)}
                />
                <BookingSelectField
                    id={FIELD_IDS.formaPagamento}
                    label="Forma de pagamento"
                    required
                    value={values.formaPagamento}
                    options={paymentOptionsFor(experience)}
                    error={errors.formaPagamento}
                    onChange={(value) => setField("formaPagamento", value)}
                />
                <BookingTextAreaField
                    id={FIELD_IDS.mensagem}
                    error={errors.mensagem}
                    label="Mensagem ao produtor"
                    value={values.mensagem}
                    onChange={(value) => setField("mensagem", value)}
                />

                {submitError && (
                    <p className="form-alert booking-form-alert" role="alert">
                        {submitError}
                    </p>
                )}

                <div className="login-actions">
                    <ActionButton
                        variant="orange"
                        type="submit"
                        disabled={submitting}
                    >
                        {submitting ? "Enviando…" : "Enviar pré-reserva"}
                    </ActionButton>
                </div>
            </form>
        </section>
    );
}
