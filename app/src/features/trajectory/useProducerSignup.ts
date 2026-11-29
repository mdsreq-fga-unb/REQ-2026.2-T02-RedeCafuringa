import { useCallback, useEffect, useRef, useState } from "react";
import type { AuthResult } from "@/shared/types";
import { login } from "@/features/auth/authService";
import { buildRegisterPayload } from "@/features/register/registerForm";
import type { RegisterFormValues } from "@/features/register/registerForm";
import type { RegisterResult } from "@/features/register/registerService";
import { registerProducer } from "@/features/register/registerService";
import { emptyTrajectory, trajectoryBody } from "./trajectoryModel";
import type { TrajectoryDraft } from "./trajectoryModel";
import {
    photoError,
    saveTrajectory,
    syncPhoto,
    trajectoryError,
} from "./trajectoryService";
import { ApiHttpError } from "@/shared/api";

type Duplicate = Extract<RegisterResult, { ok: false; reason: "duplicate" }>;

export function useProducerSignup(
    onSuccess: (auth: AuthResult) => void,
    onDuplicate: () => void,
) {
    const [details, setDetails] = useState<RegisterFormValues | null>(null);
    const [draft, setDraft] = useState<TrajectoryDraft>(emptyTrajectory);
    const [error, setError] = useState("");
    const [duplicate, setDuplicate] = useState<Duplicate>();
    const [created, setCreated] = useState(false);
    const auth = useRef<AuthResult | null>(null);
    const termsVersion = useRef<string | null>(null);
    const busy = useRef(false);
    const active = useRef(true);
    const generation = useRef(0);
    useEffect(
        () => () => {
            active.current = false;
        },
        [],
    );

    const reset = useCallback(() => {
        active.current = false;
        generation.current += 1;
        setDetails(null);
        setDraft(emptyTrajectory);
        setError("");
        setCreated(false);
        setDuplicate(undefined);
        auth.current = null;
        termsVersion.current = null;
    }, []);
    const start = (values: RegisterFormValues, version: string) => {
        termsVersion.current = version;
        if (!details)
            setDraft((current) => ({ ...current, phone: values.phone }));
        generation.current += 1;
        active.current = true;
        setDetails(values);
        setDuplicate(undefined);
        setError("");
    };
    const submit = async () => {
        if (!details || !termsVersion.current || busy.current) return;
        busy.current = true;
        setError("");
        const currentGeneration = generation.current;
        const isCurrent = () =>
            active.current && generation.current === currentGeneration;
        let phase: "register" | "login" | "trajectory" | "photo" = "register";
        try {
            if (!created) {
                const result = await registerProducer(
                    buildRegisterPayload(details),
                    {
                        version: termsVersion.current,
                        birthDate: details.birthDate,
                    },
                );
                if (!isCurrent()) return;
                if (!result.ok) {
                    if (result.reason === "duplicate") {
                        setDuplicate(result);
                        onDuplicate();
                        return;
                    }
                    if (result.reason === "invalid")
                        throw new Error(result.messages.join(" "));
                    if (result.reason === "blocked")
                        throw new Error(result.message);
                    if (result.reason === "rate_limit")
                        throw new Error(
                            result.retryAfterSeconds
                                ? `Muitas tentativas. Aguarde ${result.retryAfterSeconds} segundos`
                                : "Muitas tentativas. Aguarde e tente novamente",
                        );
                    throw new Error(
                        "Não foi possível concluir o cadastro. Verifique a conexão e tente novamente",
                    );
                }
                setCreated(true);
            }
            if (!auth.current) {
                phase = "login";
                const result = await login({
                    email: details.email,
                    password: details.password,
                });
                if (!isCurrent()) return;
                auth.current = result;
            }
            phase = "trajectory";
            await saveTrajectory(trajectoryBody(draft), auth.current.token);
            if (!isCurrent()) return;
            // A foto vai depois da trajetória; se falhar, repetir reenvia os
            // textos (idempotente) e a foto, sem recriar a conta (CA07).
            phase = "photo";
            await syncPhoto(draft, auth.current.token);
            if (isCurrent()) {
                const result = auth.current;
                // O App limpa o rascunho ao sair da rota. Limpá-lo aqui,
                // antes da navegação, acionaria a proteção de etapa sem dados.
                onSuccess(result);
            }
        } catch (cause) {
            if (isCurrent()) {
                if (cause instanceof ApiHttpError && cause.status === 401)
                    auth.current = null;
                setError(
                    phase === "login"
                        ? "Sua conta foi criada, mas não foi possível entrar para registrar a trajetória. Verifique a conexão e tente novamente"
                        : phase === "photo"
                          ? `Sua conta foi criada e a trajetória foi salva, mas ${photoError(cause)}`
                          : cause instanceof Error &&
                              !("status" in cause) &&
                              cause.name === "Error"
                            ? cause.message
                            : trajectoryError(cause),
                );
            }
        } finally {
            busy.current = false;
        }
    };
    return {
        details,
        duplicate,
        draft,
        setDraft,
        start,
        submit,
        error,
        created,
        reset,
    };
}
