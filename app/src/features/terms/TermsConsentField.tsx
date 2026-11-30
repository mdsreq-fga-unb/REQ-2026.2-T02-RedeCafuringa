import "./terms.css";

type Props = {
    checked: boolean;
    disabled: boolean;
    onChange: (checked: boolean) => void;
    onRead: () => void;
};

export function TermsConsentField({
    checked,
    disabled,
    onChange,
    onRead,
}: Props) {
    return (
        <div className="terms-consent-field">
            <label className="terms-consent-label">
                <input
                    type="checkbox"
                    checked={checked}
                    disabled={disabled}
                    onChange={(event) => onChange(event.target.checked)}
                />
                Concordo com os termos de uso
            </label>
            <button
                className="terms-consent-read"
                type="button"
                onClick={onRead}
                disabled={disabled}
            >
                Ler os termos de uso
            </button>
        </div>
    );
}
