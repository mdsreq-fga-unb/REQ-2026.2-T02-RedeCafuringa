import { useId } from "react";
import type { ExperienceSchedule } from "./experienceSchedule";

const weekdays = [
    "Domingo",
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado",
];

const timeFields = [
    { key: "inicio", label: "Início do atendimento", example: "08:00" },
    { key: "fim", label: "Fim do atendimento", example: "17:00" },
] as const;

function formatTimeInput(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    return digits.length > 2
        ? digits.slice(0, 2) + ":" + digits.slice(2)
        : digits;
}

export function ExperienceScheduleFields({
    value,
    onChange,
    showConsultationHint = false,
}: {
    value: ExperienceSchedule;
    onChange: (value: ExperienceSchedule) => void;
    showConsultationHint?: boolean;
}) {
    const titleId = useId();
    const timeHint = useId();
    return (
        <div
            className="experience-schedule"
            role="group"
            aria-labelledby={titleId}
        >
            <div className="experience-schedule-heading">
                <h2 id={titleId}>Horários de pré-reserva</h2>
                <p className="experience-schedule-hint">
                    Defina em quais dias e horários você recebe visitantes para
                    esta experiência
                </p>
            </div>
            <fieldset className="experience-schedule-days">
                <legend>Dias de funcionamento</legend>
                <div className="experience-schedule-day-options">
                    {weekdays.map((label, day) => (
                        <label key={day} className="choice-option">
                            <input
                                type="checkbox"
                                checked={value.dias.includes(day)}
                                onChange={(event) =>
                                    onChange({
                                        ...value,
                                        dias: event.target.checked
                                            ? [...value.dias, day]
                                            : value.dias.filter(
                                                  (item) => item !== day,
                                              ),
                                    })
                                }
                            />
                            <span>{label}</span>
                        </label>
                    ))}
                </div>
            </fieldset>
            <fieldset className="experience-schedule-period">
                <legend>Período de atendimento</legend>
                <p id={timeHint} className="experience-schedule-hint">
                    Use o horário de Brasília no formato de 24 horas. O app
                    divide esse período em sessões conforme a duração da
                    experiência.
                </p>
                <div className="experience-schedule-hours">
                    {timeFields.map(({ key, label, example }) => (
                        <label key={key}>
                            <span>{label}</span>
                            <input
                                className="text-input"
                                type="text"
                                inputMode="numeric"
                                placeholder={"Ex.: " + example}
                                maxLength={5}
                                aria-describedby={timeHint}
                                value={value[key]}
                                onChange={(event) =>
                                    onChange({
                                        ...value,
                                        [key]: formatTimeInput(
                                            event.target.value,
                                        ),
                                    })
                                }
                            />
                        </label>
                    ))}
                </div>
            </fieldset>
            {showConsultationHint && (
                <p className="experience-schedule-hint experience-schedule-note">
                    Sem uma agenda, a experiência fica disponível apenas para
                    consulta
                </p>
            )}
        </div>
    );
}
