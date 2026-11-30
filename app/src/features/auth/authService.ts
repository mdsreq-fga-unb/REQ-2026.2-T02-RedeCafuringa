import { ApiHttpError, getApiClient } from "../../shared/api";
import type { components } from "../../shared/api/schema";
import type { AuthResult, Role } from "../../shared/types";
import {
    AccountDisabledError,
    InvalidCredentialsError,
    TooManyAttemptsError,
} from "./errors";
import { loginMock } from "./mockAuth";
import { isMockAuthEnabled } from "./authMode";
import { perfilField, type LoginProfile } from "./loginProfile";

export { isMockAuthEnabled } from "./authMode";

// Tipos vêm do contrato OpenAPI do backend (shared/openapi.json, via npm run api:types):
// se o backend mudar a rota ou os campos, o typecheck quebra aqui.
type LoginRequest = components["schemas"]["LoginDto"];
type LoginResponse = components["schemas"]["LoginResponse"];

export type Credentials = {
    email: string;
    password: string;
    /** Perfil da tela de login: escolhe a conta quando o e-mail tem duas. */
    profile?: LoginProfile;
};

const roleByPerfil: Partial<Record<LoginResponse["usuario"]["perfil"], Role>> =
    {
        CONSUMIDOR: "consumer",
        PRODUTOR: "producer",
        ADMINISTRADOR: "admin",
    };

/** Converte a resposta do backend (contrato OpenAPI) no formato usado pelo app. */
export function toAuthResult(response: LoginResponse): AuthResult {
    const role = roleByPerfil[response.usuario.perfil];
    if (!role) {
        throw new Error("Este perfil de acesso ainda não é suportado no app.");
    }
    return {
        token: response.accessToken,
        user: {
            id: response.usuario.id,
            name: response.usuario.nome,
            role,
            email: response.usuario.email,
            cpf: response.usuario.cpf,
            ...(typeof response.usuario.termosAceitos === "boolean"
                ? { termsAccepted: response.usuario.termosAceitos }
                : {}),
        },
    };
}

// POST /auth/login  { email, senha, perfil? }  ->  200 { accessToken, tokenType, expiresIn, usuario }
//   401 credenciais inválidas | 403 conta desativada (senha correta) | 429 muitas tentativas
export async function login(credentials: Credentials): Promise<AuthResult> {
    if (isMockAuthEnabled) return loginMock(credentials);

    const body: LoginRequest = {
        email: credentials.email.trim().toLowerCase(),
        senha: credentials.password,
        ...perfilField(credentials.profile),
    };

    let response: LoginResponse;
    try {
        response = await getApiClient().post<LoginResponse>(
            "/auth/login",
            body,
            { auth: false },
        );
    } catch (error) {
        if (error instanceof ApiHttpError) {
            if (error.status === 401) throw new InvalidCredentialsError();
            if (error.status === 403) throw new AccountDisabledError();
            if (error.status === 429) {
                throw new TooManyAttemptsError(error.retryAfterSeconds);
            }
        }
        throw new Error("Falha ao autenticar", { cause: error });
    }

    return toAuthResult(response);
}
