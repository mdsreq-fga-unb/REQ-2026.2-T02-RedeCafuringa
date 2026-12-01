type PasswordChecklistProps = {
    id: string;
    password: string;
    confirmation: string;
};

type Rule = { label: string; met: boolean };

/**
 * Lista visual das regras da senha. Cada item muda de cor e de símbolo
 * (○ → ✓) conforme a pessoa digita, para que o retorno não dependa só da cor.
 */
export function PasswordChecklist({
    id,
    password,
    confirmation,
}: PasswordChecklistProps) {
    const rules: Rule[] = [
        { label: "Mínimo de 8 caracteres", met: password.length >= 8 },
        { label: "Pelo menos 1 letra", met: /\p{L}/u.test(password) },
        { label: "Pelo menos 1 número", met: /\d/.test(password) },
        {
            label: "As duas senhas são iguais",
            met: password.length > 0 && password === confirmation,
        },
    ];

    return (
        <ul id={id} className="password-checklist" aria-label="Regras da senha">
            {rules.map(({ label, met }) => (
                <li key={label} className={met ? "is-met" : undefined}>
                    <span aria-hidden="true">{met ? "✓" : "○"}</span>
                    <span>
                        {label}
                        <span className="visually-hidden">
                            {met ? " (atendido)" : " (pendente)"}
                        </span>
                    </span>
                </li>
            ))}
        </ul>
    );
}
