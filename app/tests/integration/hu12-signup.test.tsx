import { acceptOpenTerms } from "../fixtures/terms";
import {
    act,
    cleanup,
    fireEvent,
    screen,
    waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
    activities,
    callsTo,
    continueSignup,
    fillTrajectory,
    json,
    mockTrajectoryApi,
    ownPath,
    photoPath,
    selectPhoto,
    signupRoute,
    story,
    token,
} from "../fixtures/hu12";

vi.mock("@/features/auth/authMode", () => ({ isMockAuthEnabled: false }));

beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    window.location.hash = "";
});
afterEach(() => {
    cleanup();
    localStorage.clear();
    sessionStorage.clear();
    window.location.hash = "";
    vi.unstubAllGlobals();
});

describe("HU12 — etapa de trajetória após os dados do produtor", () => {
    it("não permite alterar as credenciais pelo Voltar do navegador depois de criar a conta", async () => {
        const api = mockTrajectoryApi({
            save: () => json({ statusCode: 500, message: "Falha" }, 500),
        });
        const user = await continueSignup();
        fillTrajectory();
        await selectPhoto(user);
        await user.click(screen.getByRole("button", { name: "Criar conta" }));
        await screen.findByRole("alert");
        await act(async () => {
            window.location.hash = "#/cadastro";
        });
        await waitFor(() => expect(window.location.hash).toBe(signupRoute));
        expect(screen.queryByLabelText("Senha")).toBeNull();
        expect(screen.getByLabelText(/^Minha Trajetória/i)).toHaveProperty(
            "value",
            story,
        );
        expect(callsTo(api, "/api/v1/users/producers", "POST")).toHaveLength(1);
    });

    it("renova a autenticação se o token expirar antes de gravar, sem repetir o cadastro", async () => {
        let attempts = 0;
        const api = mockTrajectoryApi({
            save: () =>
                ++attempts === 1
                    ? json({ statusCode: 401, message: "Sessão expirada" }, 401)
                    : json({
                          trajetoria: story,
                          atividades: activities,
                          telefonePublico: false,
                      }),
        });
        const user = await continueSignup();
        fillTrajectory();
        await selectPhoto(user);
        await user.click(screen.getByRole("button", { name: "Criar conta" }));
        expect(await screen.findByRole("alert")).toHaveProperty(
            "textContent",
            expect.stringMatching(/sessão expirou/i),
        );
        await user.click(screen.getByRole("button", { name: "Criar conta" }));
        expect(
            await screen.findByRole("heading", {
                name: "Bem-vinda à Cafuringa Network!",
            }),
        ).toBeTruthy();
        expect(callsTo(api, "/api/v1/users/producers", "POST")).toHaveLength(1);
        expect(callsTo(api, "/api/v1/auth/login", "POST")).toHaveLength(2);
    });
    it("volta ao CPF se ele for cadastrado após a validação da primeira etapa", async () => {
        const api = mockTrajectoryApi({
            register: () => json({ message: "CPF já cadastrado" }, 409),
        });
        const user = await continueSignup();
        fillTrajectory();
        await user.click(screen.getByRole("button", { name: "Criar conta" }));

        await screen.findByText("CPF já cadastrado");
        const cpf = screen.getByLabelText("CPF");
        await waitFor(() => expect(document.activeElement).toBe(cpf));
        expect(window.location.hash).toBe("#/cadastro");
        expect(callsTo(api, "/api/v1/auth/login", "POST")).toHaveLength(0);
        expect(callsTo(api, ownPath, "PUT")).toHaveLength(0);
    });

    it.each([
        [400, "Dados de cadastro inválidos", /inválidos/i],
        [429, "Muitas tentativas", /muitas tentativas/i],
        [500, "Erro interno", /não foi possível concluir/i],
    ])(
        "falha %i no cadastro preserva a segunda etapa sem autenticar ou publicar (%s)",
        async (status, message, expected) => {
            const api = mockTrajectoryApi({
                register: () => json({ statusCode: status, message }, status),
            });
            const user = await continueSignup();
            fillTrajectory();
            await selectPhoto(user);
            await user.click(
                screen.getByRole("button", { name: "Criar conta" }),
            );
            expect(await screen.findByRole("alert")).toHaveProperty(
                "textContent",
                expect.stringMatching(expected),
            );
            expect(screen.getByLabelText(/^Minha Trajetória/i)).toHaveProperty(
                "value",
                story,
            );
            expect(callsTo(api, "/api/v1/auth/login", "POST")).toHaveLength(0);
            expect(callsTo(api, ownPath, "PUT")).toHaveLength(0);
        },
    );

    it("falha na autenticação após criar a conta repete o login sem recriar a conta", async () => {
        let attempts = 0;
        const api = mockTrajectoryApi({
            login: () => {
                if (++attempts === 1) throw new TypeError("Failed to fetch");
                return json({
                    accessToken: token,
                    tokenType: "Bearer",
                    expiresIn: 900,
                    usuario: {
                        id: "64b0c0ffee0000000000abcd",
                        nome: "Horta da Maria",
                        email: "maria@example.com",
                        perfil: "PRODUTOR",
                    },
                });
            },
        });
        const user = await continueSignup();
        fillTrajectory();
        await selectPhoto(user);
        await user.click(screen.getByRole("button", { name: "Criar conta" }));
        expect(await screen.findByRole("alert")).toBeTruthy();
        expect(callsTo(api, ownPath, "PUT")).toHaveLength(0);
        await user.click(screen.getByRole("button", { name: "Criar conta" }));
        expect(
            await screen.findByRole("heading", {
                name: "Bem-vinda à Cafuringa Network!",
            }),
        ).toBeTruthy();
        expect(callsTo(api, "/api/v1/users/producers", "POST")).toHaveLength(1);
        expect(callsTo(api, "/api/v1/auth/login", "POST")).toHaveLength(2);
    });
    it("permite concluir o cadastro sem selecionar uma foto", async () => {
        const api = mockTrajectoryApi();
        const user = await continueSignup();
        fillTrajectory();
        expect(screen.getByLabelText(/^Adicionar foto/i)).toHaveProperty(
            "required",
            false,
        );
        await user.click(screen.getByRole("button", { name: "Criar conta" }));
        expect(
            await screen.findByRole("heading", {
                name: "Bem-vinda à Cafuringa Network!",
            }),
        ).toBeTruthy();
        expect(callsTo(api, "/api/v1/users/producers", "POST")).toHaveLength(1);
        expect(callsTo(api, ownPath, "PUT")).toHaveLength(1);
    });
    it("Continuar abre Conte sua história sem concluir o cadastro nem criar a conta antecipadamente", async () => {
        const api = mockTrajectoryApi();
        await continueSignup();
        expect(window.location.hash).toBe(signupRoute);
        expect(
            screen.queryByRole("heading", {
                name: "Bem-vinda à Cafuringa Network!",
            }),
        ).toBeNull();
        expect(callsTo(api, "/api/v1/users/producers", "POST")).toHaveLength(0);
        expect(callsTo(api, ownPath, "PUT")).toHaveLength(0);
        expect(
            screen.getByRole("button", { name: "Criar conta" }),
        ).toBeTruthy();
    });

    it("Voltar recupera os dados pessoais e permite retornar à trajetória sem perder o rascunho", async () => {
        mockTrajectoryApi();
        const user = await continueSignup();
        fillTrajectory();
        await user.click(screen.getByRole("button", { name: "Voltar" }));
        expect(
            await screen.findByLabelText("Nome da iniciativa"),
        ).toHaveProperty("value", "Horta da Maria");
        expect(screen.getByLabelText("E-mail")).toHaveProperty(
            "value",
            "maria@example.com",
        );
        expect(screen.getByLabelText("Localidade")).toHaveProperty(
            "value",
            "Chácara 12, Núcleo Rural",
        );
        await user.click(screen.getByRole("button", { name: "Continuar" }));
        await acceptOpenTerms(user);
        expect(
            await screen.findByLabelText(/^Minha Trajetória/i),
        ).toHaveProperty("value", story);
        expect(screen.getByLabelText(/^Produção/i)).toHaveProperty(
            "value",
            activities,
        );
    });

    it("Criar conta registra o produtor, autentica e salva a trajetória com o token do novo titular", async () => {
        const api = mockTrajectoryApi();
        const user = await continueSignup();
        fillTrajectory();
        await selectPhoto(user);
        await user.click(screen.getByRole("button", { name: "Criar conta" }));
        await waitFor(() =>
            expect(callsTo(api, ownPath, "PUT")).toHaveLength(1),
        );
        const registration = callsTo(api, "/api/v1/users/producers", "POST");
        expect(registration).toHaveLength(1);
        expect(JSON.parse(String(registration[0][1]?.body))).toMatchObject({
            nomeIniciativa: "Horta da Maria",
            email: "maria@example.com",
        });
        expect(callsTo(api, "/api/v1/auth/login", "POST")).toHaveLength(1);
        const [, init] = callsTo(api, ownPath, "PUT")[0];
        expect(init?.headers).toMatchObject({
            Authorization: `Bearer ${token}`,
        });
        expect(JSON.parse(String(init?.body))).toMatchObject({
            trajetoria: story,
            atividades: activities,
        });
        expect(JSON.parse(String(init?.body))).not.toHaveProperty("cpf");
        expect(JSON.parse(String(init?.body))).not.toHaveProperty("senha");
        expect(
            await screen.findByRole("heading", {
                name: "Bem-vinda à Cafuringa Network!",
            }),
        ).toBeTruthy();
    });

    it("permite soltar uma imagem na caixa e enviá-la ao concluir o cadastro", async () => {
        const api = mockTrajectoryApi();
        const user = await continueSignup();
        fillTrajectory();
        const input = screen.getByLabelText(/^Adicionar foto/i);
        const picker = input.parentElement!;
        const invalid = new File(["texto"], "arquivo.txt", {
            type: "text/plain",
        });
        fireEvent.drop(picker, { dataTransfer: { files: [invalid] } });
        expect(await screen.findByRole("alert")).toHaveProperty(
            "textContent",
            "Escolha uma foto PNG, JPEG ou WebP",
        );
        const file = new File(["imagem"], "foto.png", { type: "image/png" });
        fireEvent.dragOver(picker, { dataTransfer: { dropEffect: "none" } });
        expect(picker.classList.contains("is-dragging")).toBe(true);
        fireEvent.drop(picker, { dataTransfer: { files: [file] } });
        expect(picker.classList.contains("is-dragging")).toBe(false);
        await screen.findByRole("img", { name: "Prévia da foto selecionada" });
        expect(screen.queryByRole("alert")).toBeNull();
        expect(callsTo(api, photoPath, "PUT")).toHaveLength(0);
        await user.click(screen.getByRole("button", { name: "Criar conta" }));
        await waitFor(() =>
            expect(callsTo(api, photoPath, "PUT")).toHaveLength(1),
        );
        expect(
            (callsTo(api, photoPath, "PUT")[0][1]?.body as FormData).get(
                "foto",
            ),
        ).toBe(file);
    });

    it("RF12: a foto escolhida no cadastro é enviada com o token do novo titular, depois da trajetória", async () => {
        const api = mockTrajectoryApi();
        const user = await continueSignup();
        fillTrajectory();
        const file = await selectPhoto(user);
        await user.click(screen.getByRole("button", { name: "Criar conta" }));
        expect(
            await screen.findByRole("heading", {
                name: "Bem-vinda à Cafuringa Network!",
            }),
        ).toBeTruthy();
        const [, init] = callsTo(api, photoPath, "PUT")[0];
        expect(init?.headers).toMatchObject({
            Authorization: `Bearer ${token}`,
        });
        expect((init?.body as FormData).get("foto")).toBe(file);
        const order = api.mock.calls.map(
            ([input, req]) =>
                `${req?.method ?? "GET"} ${new URL(String(input), "http://localhost").pathname}`,
        );
        expect(order.indexOf(`PUT ${ownPath}`)).toBeLessThan(
            order.indexOf(`PUT ${photoPath}`),
        );
    });

    it("RF12/CA07: se a foto falhar no cadastro, informa e permite repetir sem recriar a conta", async () => {
        let failPhoto = true;
        const api = mockTrajectoryApi({
            uploadPhoto: () =>
                failPhoto
                    ? json(
                          { message: "Envie uma foto em PNG, JPEG ou WebP." },
                          415,
                      )
                    : json({ fotoUrl: "/producers/x/photo?v=1" }),
        });
        const user = await continueSignup();
        fillTrajectory();
        await selectPhoto(user);
        await user.click(screen.getByRole("button", { name: "Criar conta" }));
        const alert = await screen.findByRole("alert");
        expect(alert.textContent).toMatch(/PNG, JPEG ou WebP/);
        failPhoto = false;
        await user.click(screen.getByRole("button", { name: "Criar conta" }));
        expect(
            await screen.findByRole("heading", {
                name: "Bem-vinda à Cafuringa Network!",
            }),
        ).toBeTruthy();
        expect(callsTo(api, "/api/v1/users/producers", "POST")).toHaveLength(1);
        expect(callsTo(api, photoPath, "PUT")).toHaveLength(2);
    });

    it("CA07: se a conta foi criada mas a trajetória falhou, preserva o rascunho e repete somente o PUT", async () => {
        let attempts = 0;
        const api = mockTrajectoryApi({
            save: () => {
                if (++attempts === 1) throw new TypeError("Failed to fetch");
                return json({
                    trajetoria: story,
                    atividades: activities,
                    telefonePublico: false,
                });
            },
        });
        const user = await continueSignup();
        fillTrajectory();
        await selectPhoto(user);
        await user.click(screen.getByRole("button", { name: "Criar conta" }));
        expect(await screen.findByRole("alert")).toHaveProperty(
            "textContent",
            expect.stringMatching(/não.*(conclu|salv|registr)|falha|conexão/i),
        );
        expect(screen.getByLabelText(/^Minha Trajetória/i)).toHaveProperty(
            "value",
            story,
        );
        expect(
            screen.queryByRole("heading", {
                name: "Bem-vinda à Cafuringa Network!",
            }),
        ).toBeNull();
        await user.click(
            screen.getByRole("button", {
                name: /tentar novamente|criar conta/i,
            }),
        );
        await waitFor(() =>
            expect(callsTo(api, ownPath, "PUT")).toHaveLength(2),
        );
        expect(callsTo(api, "/api/v1/users/producers", "POST")).toHaveLength(1);
        expect(
            callsTo(api, ownPath, "PUT").map(([, init]) =>
                JSON.parse(String(init?.body)),
            ),
        ).toEqual([
            expect.objectContaining({ trajetoria: story }),
            expect.objectContaining({ trajetoria: story }),
        ]);
    });

    it("não guarda senha, CPF ou foto em localStorage/sessionStorage para transportar as etapas", async () => {
        mockTrajectoryApi();
        const user = await continueSignup();
        fillTrajectory();
        const file = await selectPhoto(user);
        fireEvent.change(screen.getByLabelText(/^Número de Contato/i), {
            target: { value: "61988887777" },
        });
        for (const storage of [localStorage, sessionStorage]) {
            const saved = Object.values(storage).join(" ");
            expect(saved).not.toMatch(
                /SenhaSegura123|529[.\s-]*982[.\s-]*247[.\s-]*25|data:image/,
            );
        }
        expect(
            (screen.getByLabelText(/^Adicionar foto/i) as HTMLInputElement)
                .files?.[0],
        ).toBe(file);
    });
});
