import {
    cleanup,
    render,
    screen,
    waitFor,
    within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "@/app/App";
import { TERMS_VERSION } from "@/features/terms/termsVersion";
import { acceptOpenTerms } from "../fixtures/terms";

vi.mock("@/features/auth/authMode", () => ({ isMockAuthEnabled: false }));

afterEach(() => {
    cleanup();
    localStorage.clear();
    window.location.hash = "";
    vi.unstubAllGlobals();
});

function mockSession(accepted: boolean) {
    localStorage.setItem("cafuringa-role", "consumer");
    localStorage.setItem("cafuringa-token", "server-token");
    localStorage.setItem("cafuringa-user-id", "id");
    let current = accepted;
    let failNext = true;
    const fetch = vi.fn(
        async (input: RequestInfo | URL, init?: RequestInit) => {
            const url = String(input);
            if (url.endsWith("/auth/me")) {
                return Response.json({
                    id: "id",
                    nome: "Ana",
                    email: "ana@exemplo.com",
                    perfil: "CONSUMIDOR",
                    termosAceitos: current,
                });
            }
            if (url.endsWith("/users/me/terms")) {
                if (failNext) {
                    failNext = false;
                    throw new Error("offline");
                }
                expect(init?.method).toBe("PUT");
                expect(new Headers(init?.headers).get("Authorization")).toBe(
                    "Bearer server-token",
                );
                expect(JSON.parse(init?.body as string)).toEqual({
                    versaoTermos: TERMS_VERSION,
                });
                current = true;
                return new Response(null, { status: 204 });
            }
            return Response.json({ itens: [] });
        },
    );
    vi.stubGlobal("fetch", fetch);
    return () =>
        fetch.mock.calls.filter(([url]) =>
            String(url).endsWith("/users/me/terms"),
        );
}

describe("Termos gerais da Rede Cafuringa", () => {
    it("permite consultar os termos pelo cabeçalho sem autenticação ou aceite", async () => {
        window.location.hash = "#/explorar";
        render(<App />);
        const link = within(screen.getByRole("banner")).getByRole("link", {
            name: "Termos de uso",
        });
        expect(screen.getAllByRole("link", { name: "Termos de uso" })).toEqual([
            link,
        ]);
        await userEvent.setup().click(link);
        expect(
            await screen.findByRole("heading", {
                level: 1,
                name: /Termos de uso da Rede Cafuringa/,
            }),
        ).toBeTruthy();
        expect(screen.getByText(/Minuta sujeita à validação/)).toBeTruthy();
        expect(screen.queryByRole("checkbox")).toBeNull();
    });

    it("abre Explorar na raiz com sessão restaurada e solicita o aceite vigente", async () => {
        const requests = mockSession(false);
        window.location.hash = "#/";
        render(<App />);

        expect(
            await screen.findByRole("dialog", {
                name: "Termos de uso da Rede Cafuringa",
            }),
        ).toBeTruthy();
        expect(window.location.hash).toBe("#/explorar");
        expect(requests()).toHaveLength(0);
    });

    it("permite recusar sem registrar e mantém os acessos a Explorar e à Conta", async () => {
        const requests = mockSession(false);
        window.location.hash = "#/reservas";
        const user = userEvent.setup();
        render(<App />);
        const dialog = await screen.findByRole("dialog");
        expect(within(dialog).getByRole("checkbox")).toHaveProperty(
            "checked",
            false,
        );
        expect(
            within(dialog).getByRole("button", { name: "Aceitar e continuar" }),
        ).toHaveProperty("disabled", true);
        await user.click(
            within(dialog).getByRole("button", { name: "Não aceitar" }),
        );
        await screen.findByRole("heading", {
            name: "Conheça nossas produtoras",
        });
        expect(screen.queryByRole("dialog")).toBeNull();
        expect(requests()).toHaveLength(0);
        window.location.hash = "#/conta";
        await screen.findByText("ana@exemplo.com");
        window.location.hash = "#/reservas";
        await screen.findByRole("heading", {
            name: "Aceite os termos para continuar",
        });
        expect(requests()).toHaveLength(0);
    });

    it("mantém o bloqueio na falha, permite tentar de novo e respeita o aceite no recarregamento", async () => {
        const requests = mockSession(false);
        window.location.hash = "#/reservas";
        const user = userEvent.setup();
        const app = render(<App />);
        await acceptOpenTerms(user);
        const dialog = screen.getByRole("dialog");
        expect(await within(dialog).findByRole("alert")).toHaveProperty(
            "textContent",
            expect.stringContaining("Não foi possível confirmar o aceite"),
        );
        expect(requests()).toHaveLength(1);
        await user.click(
            within(dialog).getByRole("button", { name: "Aceitar e continuar" }),
        );
        await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
        expect(requests()).toHaveLength(2);
        app.unmount();
        window.location.hash = "#/conta";
        render(<App />);
        await screen.findByText("ana@exemplo.com");
        expect(screen.queryByRole("dialog")).toBeNull();
        expect(requests()).toHaveLength(2);
    });
});
