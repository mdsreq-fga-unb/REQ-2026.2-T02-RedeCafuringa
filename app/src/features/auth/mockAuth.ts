// Usuários falsos para desenvolvimento enquanto não existe backend.
// Só são usados com VITE_USE_MOCK_AUTH=true (ver .env.development).
import type { AuthResult, Role } from "../../shared/types";
import { producerName } from "../offers/offerData";
import { InvalidCredentialsError } from "./errors";
import type { ConsumerSignupData } from "./registrationService";
import type { components } from "../../shared/api/schema";

type UserDetail = components["schemas"]["UserDetailResponse"];
type ProducerDetails = Pick<
    UserDetail,
    | "nomeIniciativa"
    | "nomeResponsavel"
    | "cnpj"
    | "localidade"
    | "categoriaOfertada"
    | "formasPagamento"
    | "telefone"
>;

type MockUser = {
    // Administrador não tem CPF (HU03).
    cpf?: string;
    password: string;
    email: string;
    user: AuthResult["user"];
    producerDetails?: ProducerDetails;
};

const mockUsers: MockUser[] = [
    {
        cpf: "52998224725",
        email: "ana@exemplo.com",
        password: "senha123",
        user: {
            id: 1,
            name: "Gabriela Pereira da Silva",
            role: "consumer",
        },
    },
    {
        cpf: "11144477735",
        email: "produtor@exemplo.com",
        password: "senha123",
        user: { id: 2, name: producerName, role: "producer" },
        producerDetails: {
            nomeIniciativa: "Flor do campo",
            nomeResponsavel: producerName,
            localidade: "Cafuringa, Brasília, DF",
            categoriaOfertada: "Produtos",
            formasPagamento: ["Pix", "Cartão de crédito"],
        },
    },
    {
        email: "admin@exemplo.com",
        password: "senha123",
        user: { id: 3, name: "Administradora", role: "admin" },
    },
];

const registeredUsersKey = "cafuringa-mock-users";

function readRegisteredUsers(): MockUser[] {
    try {
        const saved = JSON.parse(
            localStorage.getItem(registeredUsersKey) || "[]",
        ) as unknown;
        if (!Array.isArray(saved)) return [];
        return saved.filter(
            (item): item is MockUser =>
                typeof item?.cpf === "string" &&
                typeof item?.password === "string" &&
                typeof item?.email === "string" &&
                typeof item?.user?.id === "string" &&
                typeof item?.user?.name === "string" &&
                item?.user?.role === "consumer",
        );
    } catch {
        return [];
    }
}

// Só existe com o login falso ligado (dados fictícios de demonstração): por isso a
// senha do administrador criado na demonstração fica no localStorage para ele poder entrar.
const mockAdminsKey = "cafuringa-mock-admin-emails";

type MockAdmin = { email: string; password: string };

function readMockAdmins(): MockAdmin[] {
    try {
        const saved = JSON.parse(
            localStorage.getItem(mockAdminsKey) || "[]",
        ) as unknown;
        if (!Array.isArray(saved)) return [];
        return saved.filter(
            (item): item is MockAdmin =>
                typeof item?.email === "string" &&
                typeof item?.password === "string",
        );
    } catch {
        return [];
    }
}

export async function registerMockAdmin(data: {
    email: string;
    senha: string;
}): Promise<void> {
    const email = data.email.trim().toLowerCase();
    const admins = readMockAdmins();
    if (
        admins.some((item) => item.email === email) ||
        mockUsers.some((item) => item.email === email) ||
        readRegisteredUsers().some((item) => item.email === email)
    ) {
        throw new Error("E-mail já cadastrado");
    }
    admins.push({ email, password: data.senha });
    localStorage.setItem(mockAdminsKey, JSON.stringify(admins));
}

export async function registerMockConsumer(
    data: Omit<ConsumerSignupData, "versaoTermos">,
): Promise<void> {
    const cpf = data.cpf.replace(/\D/g, "");
    const email = data.email.trim().toLowerCase();
    const registeredUsers = readRegisteredUsers();

    if (
        registeredUsers.some((item) => item.cpf === cpf) ||
        mockUsers.some((item) => item.cpf === cpf)
    ) {
        throw new Error("CPF já cadastrado");
    }
    if (registeredUsers.some((item) => item.email === email)) {
        throw new Error("E-mail já cadastrado");
    }

    registeredUsers.push({
        cpf,
        email,
        password: data.senha,
        user: {
            id: `consumer-${Date.now()}-${registeredUsers.length + 1}`,
            name: data.nome.trim(),
            role: "consumer",
        },
    });
    localStorage.setItem(registeredUsersKey, JSON.stringify(registeredUsers));
}

export const demoHint =
    "Demonstração: ana@exemplo.com (consumidora) ou produtor@exemplo.com (produtora), senha senha123.";

export async function loginMock(credentials: {
    email: string;
    password: string;
}): Promise<AuthResult> {
    await new Promise((resolve) => setTimeout(resolve, 400));

    const adminUsers: MockUser[] = readMockAdmins().map((item, index) => ({
        email: item.email,
        password: item.password,
        user: {
            id: `admin-${index + 1}`,
            name: "Administradora",
            role: "admin" as const,
        },
    }));
    const found = [...mockUsers, ...readRegisteredUsers(), ...adminUsers].find(
        (item) =>
            item.email === credentials.email.trim().toLowerCase() &&
            item.password === credentials.password,
    );
    if (!found) throw new InvalidCredentialsError();

    return {
        token: `mock-token-${found.user.id}`,
        user: { ...found.user, cpf: found.cpf, email: found.email },
    };
}

export function registerMockUser(account: {
    cpf: string;
    email: string;
    password: string;
    name: string;
    role: Role;
    producerDetails?: ProducerDetails;
}): AuthResult["user"] {
    const numericIds = mockUsers
        .map((item) => Number(item.user.id))
        .filter(Number.isFinite);
    const nextId = Math.max(0, ...numericIds) + 1;
    const user: AuthResult["user"] = {
        id: nextId,
        name: account.name,
        role: account.role,
    };
    mockUsers.push({
        cpf: account.cpf,
        email: account.email.trim().toLowerCase(),
        password: account.password,
        user,
        producerDetails: account.producerDetails,
    });
    return user;
}

export function updateMockConsumerName(id: string | null, name: string) {
    const registered = readRegisteredUsers();
    const account = registered.find((item) => item.user.id === id);
    if (account) {
        account.user.name = name;
        localStorage.setItem(registeredUsersKey, JSON.stringify(registered));
        return;
    }

    const example = mockUsers.find(
        (item) => String(item.user.id) === id && item.user.role === "consumer",
    );
    if (!example) throw new Error("Conta não encontrada");
    example.user.name = name;
}

export function readMockProducerAccount(id: AuthResult["user"]["id"]) {
    return mockUsers.find(
        (item) =>
            String(item.user.id) === String(id) &&
            item.user.role === "producer",
    )?.producerDetails;
}

export function updateMockProducerAccount(
    id: AuthResult["user"]["id"],
    details: Pick<
        ProducerDetails,
        "nomeIniciativa" | "categoriaOfertada" | "formasPagamento"
    >,
) {
    const account = mockUsers.find(
        (item) =>
            String(item.user.id) === String(id) &&
            item.user.role === "producer",
    );
    if (!account) throw new Error("Produtora não encontrada");
    account.producerDetails = { ...account.producerDetails, ...details };
}

export function isMockCpfRegistered(cpf: string): boolean {
    return [...mockUsers, ...readRegisteredUsers()].some(
        (item) => item.cpf === cpf,
    );
}

function normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
}

/** Usado pela recuperação de acesso (HU10) para só gerar link quando a conta existe. */
export function isMockEmailRegistered(email: string): boolean {
    const target = normalizeEmail(email);
    return (
        mockUsers.some((item) => item.email === target) ||
        readRegisteredUsers().some((item) => item.email === target) ||
        readMockAdmins().some((item) => item.email === target)
    );
}

/**
 * Troca a senha onde o usuário estiver guardado: usuários fixos e produtores
 * (memória, valem até recarregar a página), consumidores e administradores
 * cadastrados (localStorage). Devolve false quando o e-mail não tem conta.
 */
export function updateMockPassword(
    email: string,
    newPassword: string,
): boolean {
    const target = normalizeEmail(email);
    let updated = false;

    for (const item of mockUsers) {
        if (item.email === target) {
            item.password = newPassword;
            updated = true;
        }
    }

    const registered = readRegisteredUsers();
    if (registered.some((item) => item.email === target)) {
        localStorage.setItem(
            registeredUsersKey,
            JSON.stringify(
                registered.map((item) =>
                    item.email === target
                        ? { ...item, password: newPassword }
                        : item,
                ),
            ),
        );
        updated = true;
    }

    const admins = readMockAdmins();
    if (admins.some((item) => item.email === target)) {
        localStorage.setItem(
            mockAdminsKey,
            JSON.stringify(
                admins.map((item) =>
                    item.email === target
                        ? { ...item, password: newPassword }
                        : item,
                ),
            ),
        );
        updated = true;
    }

    return updated;
}

/** Projeção de consulta: nunca retorna as senhas usadas pelo login de demonstração. */
export function readMockUserDetails(): UserDetail[] {
    const perfilByRole = {
        consumer: "CONSUMIDOR",
        producer: "PRODUTOR",
        admin: "ADMINISTRADOR",
    } as const;
    const maskCpf = (value?: string) => {
        const digits = value?.replace(/\D/g, "");
        return digits?.length === 11
            ? `***.${digits.slice(3, 6)}.${digits.slice(6, 9)}-**`
            : undefined;
    };
    const maskCnpj = (value?: string) => {
        const digits = value?.replace(/\D/g, "");
        return digits?.length === 14
            ? `**.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8, 12)}-**`
            : undefined;
    };
    return [
        ...mockUsers,
        ...readRegisteredUsers(),
        ...readMockAdmins().map((item, index): MockUser => ({
            ...item,
            user: {
                id: `admin-${index + 1}`,
                name: "Administradora",
                role: "admin",
            },
        })),
    ].map((item) => {
        const details = item.producerDetails;
        return {
            id: String(item.user.id),
            nome: details?.nomeResponsavel || item.user.name,
            email: item.email,
            perfil: perfilByRole[item.user.role],
            cpf: maskCpf(item.cpf),
            ...(item.user.role === "producer" && details
                ? {
                      nomeIniciativa: details.nomeIniciativa,
                      nomeResponsavel: details.nomeResponsavel,
                      cnpj: maskCnpj(details.cnpj),
                      localidade: details.localidade,
                      categoriaOfertada: details.categoriaOfertada,
                      formasPagamento: details.formasPagamento
                          ? [...details.formasPagamento]
                          : undefined,
                      telefone: details.telefone,
                  }
                : {}),
        };
    });
}
