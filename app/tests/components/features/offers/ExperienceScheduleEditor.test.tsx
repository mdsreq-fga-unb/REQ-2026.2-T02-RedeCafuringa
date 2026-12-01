import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { ExperienceScheduleEditor } from "@/features/offers/ExperienceScheduleEditor";
import type { Product } from "@/features/offers/productTypes";

vi.mock("@/features/auth/authMode", () => ({ isMockAuthEnabled: false }));

const experience = {
    id: "64b0c0ffee0000000000beef",
    duracao: "2 horas",
} as Product;

afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    localStorage.clear();
});

it("envia a agenda como objeto JSON, sem serializá-la em texto", async () => {
    localStorage.setItem("cafuringa-token", "token-produtor");
    const api = vi
        .fn<typeof fetch>()
        .mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", api);
    const user = userEvent.setup();
    render(<ExperienceScheduleEditor experience={experience} />);

    await user.click(screen.getByRole("checkbox", { name: "Terça-feira" }));
    fireEvent.change(screen.getByLabelText("Início do atendimento"), {
        target: { value: "0800" },
    });
    fireEvent.change(screen.getByLabelText("Fim do atendimento"), {
        target: { value: "1200" },
    });
    await user.click(screen.getByRole("button", { name: "Salvar horários" }));

    expect((await screen.findByRole("status")).textContent).toBe(
        "Horários atualizados",
    );
    const [url, init] = api.mock.calls[0];
    expect(String(url)).toMatch(
        /\/experiences\/64b0c0ffee0000000000beef\/agenda$/,
    );
    expect(init?.method).toBe("PATCH");
    expect(JSON.parse(String(init?.body))).toEqual({
        agenda: { dias: [2], inicio: "08:00", fim: "12:00" },
    });
});
