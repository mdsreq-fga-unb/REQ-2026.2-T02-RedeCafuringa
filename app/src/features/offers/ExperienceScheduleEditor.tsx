import { useState, type FormEvent } from "react";
import { ActionButton } from "@/components/ui/ActionButton";
import { ExperienceScheduleFields } from "./ExperienceScheduleFields";
import {
    EMPTY_EXPERIENCE_SCHEDULE,
    experienceSessions,
} from "./experienceSchedule";
import { updateExperienceSchedule } from "./experienceService";
import type { Product } from "./productTypes";

export function ExperienceScheduleEditor({
    experience,
}: {
    experience: Product;
}) {
    const [agenda, setAgenda] = useState(
        experience.agenda ?? EMPTY_EXPERIENCE_SCHEDULE,
    );
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [saved, setSaved] = useState(false);

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (busy) return;
        setSaved(false);
        setError("");
        if (!experienceSessions(agenda, experience.duracao ?? "").length) {
            setError(
                "Informe os dias e um período que comporte a duração da experiência",
            );
            return;
        }
        setBusy(true);
        try {
            await updateExperienceSchedule(experience.id, agenda);
            setSaved(true);
        } catch {
            setError("Não foi possível salvar os horários. Tente novamente");
        } finally {
            setBusy(false);
        }
    }

    return (
        <section className="offer-page">
            <h2>Editar horários da experiência</h2>
            <form onSubmit={submit}>
                <fieldset disabled={busy}>
                    <ExperienceScheduleFields
                        value={agenda}
                        onChange={(value) => {
                            setAgenda(value);
                            setSaved(false);
                            setError("");
                        }}
                    />
                    <ActionButton type="submit" variant="orange">
                        {busy ? "Salvando…" : "Salvar horários"}
                    </ActionButton>
                </fieldset>
                {error && (
                    <p role="alert" className="field-error">
                        {error}
                    </p>
                )}
                {saved && <p role="status">Horários atualizados</p>}
            </form>
        </section>
    );
}
