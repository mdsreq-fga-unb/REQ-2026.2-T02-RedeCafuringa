import { useEffect, useId, useRef, useState } from "react";
import { TERMS_VERSION } from "./termsVersion";
import text from "./termos-uso.md?raw";
import "./terms.css";

export function TermsText({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
    const Heading = headingLevel === 2 ? "h2" : "h3";
    return (
        <>
            <p>Versão {TERMS_VERSION}</p>
            <p>
                <strong>
                    Minuta sujeita à validação dos responsáveis pelo projeto
                    antes da publicação definitiva.
                </strong>
            </p>
            {text
                .trim()
                .split(/\n\s*\n/)
                .map((block) =>
                    block.startsWith("## ") ? (
                        <Heading key={block}>{block.slice(3)}</Heading>
                    ) : (
                        <p key={block}>{block}</p>
                    ),
                )}
            <p>
                <a
                    href="https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados-1/direito-dos-titulares"
                    target="_blank"
                    rel="noreferrer"
                >
                    Direitos dos titulares na ANPD
                </a>
            </p>
        </>
    );
}

type Props = {
    onAccept: (version: string) => void | Promise<void>;
    onDecline: () => void;
};

export function TermsDialog({ onAccept, onDecline }: Props) {
    const titleId = useId();
    const dialog = useRef<HTMLDialogElement>(null);
    const reading = useRef<HTMLDivElement>(null);
    const submitting = useRef(false);
    const [confirmed, setConfirmed] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const element = dialog.current;
        const previous = document.activeElement;
        if (!element) return;
        if (typeof element.showModal === "function") element.showModal();
        else element.setAttribute("open", "");
        reading.current?.focus();
        return () => {
            if (typeof element.close === "function") element.close();
            else element.removeAttribute("open");
            if (previous instanceof HTMLElement && previous.isConnected)
                previous.focus();
        };
    }, []);

    async function accept() {
        if (!confirmed || submitting.current) return;
        submitting.current = true;
        setBusy(true);
        setError("");
        try {
            await onAccept(TERMS_VERSION);
        } catch {
            setError(
                "Não foi possível confirmar o aceite. Tente novamente ou recarregue a página para conferir a versão vigente",
            );
        } finally {
            submitting.current = false;
            setBusy(false);
        }
    }

    return (
        <dialog
            ref={dialog}
            className="terms-dialog"
            aria-labelledby={titleId}
            aria-modal="true"
            onCancel={(event) => {
                event.preventDefault();
                if (!submitting.current) onDecline();
            }}
        >
            <h2 id={titleId}>Termos de uso da Rede Cafuringa</h2>
            <div
                ref={reading}
                className="terms-reading"
                tabIndex={0}
                role="region"
                aria-label="Texto dos termos de uso"
            >
                <TermsText headingLevel={3} />
            </div>
            <label className="terms-confirmation">
                <input
                    type="checkbox"
                    checked={confirmed}
                    disabled={busy}
                    onChange={(event) => setConfirmed(event.target.checked)}
                />
                Li e aceito os termos de uso
            </label>
            {error && (
                <p role="alert" className="field-error">
                    {error}
                </p>
            )}
            <div className="terms-actions">
                <button
                    type="button"
                    className="button button-outline"
                    disabled={busy}
                    onClick={onDecline}
                >
                    Não aceitar
                </button>
                <button
                    type="button"
                    className="button button-orange"
                    disabled={!confirmed || busy}
                    onClick={() => void accept()}
                >
                    Aceitar e continuar
                </button>
            </div>
        </dialog>
    );
}
