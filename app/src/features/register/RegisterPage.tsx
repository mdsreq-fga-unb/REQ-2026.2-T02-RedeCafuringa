import { TermsConsentField } from "@/features/terms/TermsConsentField";
import { TermsDialog } from "@/features/terms/TermsDialog";
import { TERMS_VERSION } from "@/features/terms/termsVersion";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { useEffect, useRef, useState } from "react";
import type { FormEvent, InputHTMLAttributes } from "react";
import { formatCpf } from "@/features/auth/cpf";
import { BirthDateField } from "@/features/auth/registration";
import { BackButton } from "../../components/navigation/BackButton";
import { ActionButton } from "../../components/ui/ActionButton";
import {
    buildRegisterPayload,
    PAYMENT_METHOD_OPTIONS,
    validateRegisterForm,
} from "./registerForm";
import { checkProducerIdentity, registerProducer } from "./registerService";
import type { RegisterResult } from "./registerService";
import type {
    DocumentType,
    RegisterFormErrors,
    RegisterFormValues,
} from "./registerForm";
import { formatCnpj, formatPhone } from "./validators";
import { PasswordChecklist } from "./PasswordChecklist";

type RegisterPageProps = {
    onNavigate: (path: string) => void;
    initialValues?: RegisterFormValues;
    initialFailure?: RegisterFailure;
    onContinue?: (values: RegisterFormValues, version: string) => void;
};

const INITIAL_VALUES: RegisterFormValues = {
    documentType: "cpf",
    birthDate: "",
    name: "",
    responsible: "",
    document: "",
    cnpj: "",
    category: "Produtos",
    paymentMethods: [],
    phone: "",
    email: "",
    address: "",
    password: "",
    confirmPassword: "",
};

type TextFieldProps = Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "id" | "value" | "onChange"
> & {
    id: string;
    label: string;
    required?: boolean;
    value: string;
    error?: string;
    onChange: (value: string) => void;
};

function TextField({
    id,
    label,
    required = false,
    value,
    error,
    onChange,
    ...inputProps
}: TextFieldProps) {
    const Input = inputProps.type === "password" ? PasswordInput : "input";
    return (
        <div className="register-field" data-field={id}>
            <label
                className={`field-label ${required ? "field-label-required" : ""}`}
                htmlFor={id}
            >
                {label}
            </label>
            <Input
                {...inputProps}
                id={id}
                className="text-input"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                aria-label={label}
                aria-required={required}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
            />
            {error && (
                <p id={`${id}-error`} className="field-error">
                    {error}
                </p>
            )}
        </div>
    );
}

type SelectFieldProps = {
    id: string;
    label: string;
    required?: boolean;
    value: string;
    options: string[];
    onChange: (value: string) => void;
};

function SelectField({
    id,
    label,
    required = false,
    value,
    options,
    onChange,
}: SelectFieldProps) {
    return (
        <div className="register-field" data-field={id}>
            <label
                className={`field-label ${required ? "field-label-required" : ""}`}
                htmlFor={id}
            >
                {label}
            </label>
            <select
                id={id}
                className="text-input"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                aria-label={label}
                aria-required={required}
            >
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );
}

const DUPLICATE_MESSAGES = {
    email: "E-mail já cadastrado",
    document: "CPF já cadastrado",
    cnpj: "CNPJ já cadastrado",
} as const;

/** Id do elemento que recebe o foco quando o campo tem erro (ordem da tela). */
const FOCUS_ORDER: [keyof RegisterFormValues, string][] = [
    ["name", "register-name"],
    ["responsible", "register-responsible"],
    ["document", "register-document"],
    ["cnpj", "register-cnpj"],
    ["birthDate", "signup-birth-date"],
    ["address", "register-address"],
    ["paymentMethods", "register-payment-methods-0"],
    ["phone", "register-phone"],
    ["email", "register-email"],
    ["password", "register-password"],
    ["confirmPassword", "register-confirm-password"],
];

function PaymentMethodsField({
    selected,
    error,
    onChange,
}: {
    selected: string[];
    error?: string;
    onChange: (methods: string[]) => void;
}) {
    const toggle = (method: string) =>
        onChange(
            selected.includes(method)
                ? selected.filter((item) => item !== method)
                : PAYMENT_METHOD_OPTIONS.filter(
                      (option) =>
                          option === method || selected.includes(option),
                  ),
        );

    return (
        <div className="register-field" data-field="register-payment-methods">
            <fieldset
                className="choice-group"
                aria-labelledby="register-payment-methods-legend"
                aria-invalid={Boolean(error)}
                aria-describedby={
                    error ? "register-payment-methods-error" : undefined
                }
            >
                <legend
                    id="register-payment-methods-legend"
                    className="field-label field-label-required"
                >
                    Formas de pagamento
                </legend>
                {PAYMENT_METHOD_OPTIONS.map((method, index) => (
                    <label className="choice-option" key={method}>
                        <input
                            id={`register-payment-methods-${index}`}
                            type="checkbox"
                            value={method}
                            checked={selected.includes(method)}
                            onChange={() => toggle(method)}
                        />
                        {method}
                    </label>
                ))}
            </fieldset>
            {error && (
                <p id="register-payment-methods-error" className="field-error">
                    {error}
                </p>
            )}
        </div>
    );
}

type RegisterFailure = Extract<RegisterResult, { ok: false }>;

function rateLimitMessage(seconds?: number) {
    if (seconds === undefined)
        return "Muitas tentativas. Tente novamente em instantes";
    return `Muitas tentativas. Tente novamente em ${seconds} ${seconds === 1 ? "segundo" : "segundos"}`;
}

function FailureAlert({
    failure,
    onGoToLogin,
}: {
    failure: RegisterFailure;
    onGoToLogin: () => void;
}) {
    switch (failure.reason) {
        case "duplicate":
            if (failure.field) {
                // A mensagem aparece junto ao campo; aqui fica só o atalho.
                return (
                    <ActionButton
                        variant="orange"
                        type="button"
                        onClick={onGoToLogin}
                    >
                        Ir para o login
                    </ActionButton>
                );
            }
            return (
                <>
                    <p className="form-alert" role="alert">
                        CPF/CNPJ ou e-mail já cadastrado. Entre na sua conta ou
                        recupere o acesso
                    </p>
                    <ActionButton
                        variant="orange"
                        type="button"
                        onClick={onGoToLogin}
                    >
                        Ir para o login
                    </ActionButton>
                </>
            );
        case "invalid":
            return (
                <div className="form-alert" role="alert">
                    <p>Confira os dados informados:</p>
                    <ul>
                        {failure.messages.map((message) => (
                            <li key={message}>{message}</li>
                        ))}
                    </ul>
                </div>
            );
        case "rate_limit":
            return (
                <p className="form-alert" role="alert">
                    {rateLimitMessage(failure.retryAfterSeconds)}
                </p>
            );
        case "blocked":
            return (
                <p className="form-alert" role="alert">
                    {failure.message}
                </p>
            );
        case "error":
            return (
                <p className="form-alert" role="alert">
                    Não foi possível concluir o cadastro agora. Tente novamente
                    em instantes
                </p>
            );
    }
}

export function RegisterPage({
    onNavigate,
    initialValues,
    initialFailure,
    onContinue,
}: RegisterPageProps) {
    const [values, setValues] = useState<RegisterFormValues>(
        initialValues ?? INITIAL_VALUES,
    );
    const duplicateField =
        initialFailure?.reason === "duplicate"
            ? initialFailure.field
            : undefined;
    const [errors, setErrors] = useState<RegisterFormErrors>(
        duplicateField
            ? { [duplicateField]: DUPLICATE_MESSAGES[duplicateField] }
            : {},
    );
    const [loading, setLoading] = useState(false);
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [termsDialog, setTermsDialog] = useState<"read" | "submit" | null>(
        null,
    );
    const [failure, setFailure] = useState<RegisterFailure | null>(
        initialFailure ?? null,
    );

    const [focusRequest, setFocusRequest] = useState<{
        id: string;
        n: number;
    } | null>(() => {
        const id = FOCUS_ORDER.find(([field]) => field === duplicateField)?.[1];
        return id ? { id, n: 0 } : null;
    });
    const pending = useRef<AbortController | null>(null);
    useEffect(() => () => pending.current?.abort(), []);

    // O foco só pode ir para o campo depois que o erro foi renderizado.
    useEffect(() => {
        if (focusRequest) document.getElementById(focusRequest.id)?.focus();
    }, [focusRequest]);

    const requestFocus = (id: string) =>
        setFocusRequest((current) => ({ id, n: (current?.n ?? 0) + 1 }));

    const isMei = values.documentType === "cnpj";

    const setField = <K extends keyof RegisterFormValues>(
        field: K,
        value: RegisterFormValues[K],
    ) => {
        if (pending.current) return;
        setValues((current) => ({ ...current, [field]: value }));
        setErrors((current) => ({ ...current, [field]: undefined }));
        if (failure?.reason === "duplicate" && failure.field === field)
            setFailure(null);
    };

    const changeDocumentType = (type: DocumentType) => {
        if (pending.current) return;
        setValues((current) => ({
            ...current,
            documentType: type,
            cnpj: "",
        }));
        setErrors({});
        setFailure(null);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (pending.current) return;
        setFailure(null);

        const validationErrors = validateRegisterForm(values);
        setErrors(validationErrors);
        const firstInvalid = FOCUS_ORDER.find(
            ([field]) => validationErrors[field],
        );
        if (firstInvalid) {
            requestFocus(firstInvalid[1]);
            return;
        }

        if (!termsAccepted) {
            setTermsDialog("submit");
            return;
        }
        await continueWithTerms(TERMS_VERSION);
    };

    const continueWithTerms = async (version: string) => {
        const request = new AbortController();
        pending.current = request;
        setLoading(true);
        let result: RegisterResult;
        try {
            const payload = buildRegisterPayload(values);
            result = await (onContinue
                ? checkProducerIdentity(payload, request.signal)
                : registerProducer(payload, {
                      version,
                      birthDate: values.birthDate,
                  }));
        } catch {
            result = { ok: false, reason: "error" };
        }

        if (request.signal.aborted) return;
        pending.current = null;
        setLoading(false);
        if (result.ok) {
            if (onContinue) onContinue(values, version);
            else onNavigate("/conta-criada/producer");
            return;
        }

        if (result.reason === "duplicate" && result.field) {
            setErrors({ [result.field]: DUPLICATE_MESSAGES[result.field] });
            requestFocus(
                result.field === "email"
                    ? "register-email"
                    : result.field === "cnpj"
                      ? "register-cnpj"
                      : "register-document",
            );
        }
        setFailure(result);
    };

    return (
        <section className="login-page register-page">
            <BackButton label="Voltar" onClick={() => onNavigate("/entrar")} />
            <h1>Cadastro de produtora</h1>
            {termsDialog && (
                <TermsDialog
                    onAccept={(version) => {
                        setTermsAccepted(true);
                        setTermsDialog(null);
                        if (termsDialog === "submit")
                            return continueWithTerms(version);
                    }}
                    onDecline={() => {
                        setTermsAccepted(false);
                        setTermsDialog(null);
                    }}
                />
            )}

            <form
                className="login-form register-form"
                onSubmit={handleSubmit}
                aria-busy={loading}
                noValidate
            >
                {failure && (
                    <div className="register-form-alert">
                        <FailureAlert
                            failure={failure}
                            onGoToLogin={() => onNavigate("/entrar")}
                        />
                    </div>
                )}

                <TextField
                    id="register-name"
                    label="Nome da iniciativa"
                    required
                    type="text"
                    autoComplete="name"
                    placeholder="Ex.: Sítio Raízes"
                    value={values.name}
                    error={errors.name}
                    onChange={(value) => setField("name", value)}
                />

                <TextField
                    id="register-responsible"
                    label="Responsável"
                    required
                    type="text"
                    autoComplete="name"
                    placeholder="Nome completo da responsável"
                    value={values.responsible}
                    error={errors.responsible}
                    onChange={(value) => setField("responsible", value)}
                />

                <fieldset className="choice-group register-document-type">
                    <legend className="field-label">Tipo de cadastro</legend>
                    <label className="choice-option">
                        <input
                            type="radio"
                            name="documentType"
                            value="cpf"
                            checked={!isMei}
                            onChange={() => changeDocumentType("cpf")}
                        />
                        Pessoa física (CPF)
                    </label>
                    <label className="choice-option">
                        <input
                            type="radio"
                            name="documentType"
                            value="cnpj"
                            checked={isMei}
                            onChange={() => changeDocumentType("cnpj")}
                        />
                        MEI (CPF e CNPJ)
                    </label>
                </fieldset>

                <TextField
                    id="register-document"
                    label="CPF"
                    required
                    type="text"
                    inputMode="numeric"
                    placeholder="000.000.000-00"
                    value={values.document}
                    error={errors.document}
                    onChange={(value) => setField("document", formatCpf(value))}
                />

                {isMei && (
                    <TextField
                        id="register-cnpj"
                        label="CNPJ"
                        required
                        type="text"
                        inputMode="numeric"
                        placeholder="00.000.000/0001-00"
                        value={values.cnpj}
                        error={errors.cnpj}
                        onChange={(value) =>
                            setField("cnpj", formatCnpj(value))
                        }
                    />
                )}

                <BirthDateField
                    value={values.birthDate}
                    error={errors.birthDate}
                    onChange={(value) => {
                        setField("birthDate", value);
                    }}
                />

                <SelectField
                    id="register-category"
                    label="Categoria"
                    required
                    value={values.category}
                    options={[
                        "Produtos",
                        "Experiências",
                        "Produtos e Experiências",
                    ]}
                    onChange={(value) => setField("category", value)}
                />

                <TextField
                    id="register-address"
                    label="Localidade"
                    type="text"
                    autoComplete="street-address"
                    placeholder="Ex.: Chácara 12, Núcleo Rural, Brasília"
                    value={values.address}
                    error={errors.address}
                    onChange={(value) => setField("address", value)}
                />

                <PaymentMethodsField
                    selected={values.paymentMethods}
                    error={errors.paymentMethods}
                    onChange={(methods) => setField("paymentMethods", methods)}
                />

                <TextField
                    id="register-phone"
                    label="Telefone"
                    required
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="Ex.: (61) 99999-9999"
                    value={values.phone}
                    error={errors.phone}
                    onChange={(value) => setField("phone", formatPhone(value))}
                />

                <TextField
                    id="register-email"
                    label="E-mail"
                    required
                    type="email"
                    autoComplete="email"
                    placeholder="Ex.: nome@exemplo.com"
                    value={values.email}
                    error={errors.email}
                    onChange={(value) => setField("email", value)}
                />

                <TextField
                    id="register-password"
                    label="Senha"
                    required
                    type="password"
                    autoComplete="new-password"
                    placeholder="8+ caracteres, com letras e números"
                    value={values.password}
                    error={errors.password}
                    onChange={(value) => setField("password", value)}
                />

                <TextField
                    id="register-confirm-password"
                    placeholder="Repita a senha criada"
                    label="Confirmar senha"
                    required
                    type="password"
                    autoComplete="new-password"
                    value={values.confirmPassword}
                    error={errors.confirmPassword}
                    onChange={(value) => setField("confirmPassword", value)}
                />
                <PasswordChecklist
                    id="register-password-rules"
                    password={values.password}
                    confirmation={values.confirmPassword}
                />

                <TermsConsentField
                    checked={termsAccepted}
                    disabled={loading}
                    onChange={setTermsAccepted}
                    onRead={() => setTermsDialog("read")}
                />
                <div className="login-actions">
                    <ActionButton
                        variant="orange"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Continuando…" : "Continuar"}
                    </ActionButton>
                </div>
            </form>
        </section>
    );
}
