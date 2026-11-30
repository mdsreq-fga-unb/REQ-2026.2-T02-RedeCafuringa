import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { TermsText } from "@/features/terms/TermsDialog";
import { TERMS_VERSION } from "@/features/terms/termsVersion";

afterEach(cleanup);

it("publica a versão 1.0, sem o aviso de minuta", () => {
    render(<TermsText />);

    expect(TERMS_VERSION).toBe("1.0");
    expect(screen.getByText("Versão 1.0")).toBeTruthy();
    expect(screen.queryByText(/minuta/i)).toBeNull();
});

it("identifica a pessoa responsável, o contato e a vigência", () => {
    render(<TermsText />);

    expect(
        screen.getByRole("heading", { name: "2. Responsável e contato" }),
    ).toBeTruthy();
    expect(
        screen.getAllByText(/pedrinhodelcastilo@gmail\.com/).length,
    ).toBeGreaterThan(0);
    expect(screen.getByText(/^Vigência:/)).toBeTruthy();
    expect(screen.queryByText(/ainda precisa confirmar um canal/)).toBeNull();
});

it("explica a exclusão de contas e os dados guardados no aparelho", () => {
    render(<TermsText />);

    expect(
        screen.getByRole("heading", {
            name: "7. Remoção de conteúdo e exclusão de contas",
        }),
    ).toBeTruthy();
    expect(
        screen.getByRole("heading", {
            name: "9. Dados guardados no seu aparelho",
        }),
    ).toBeTruthy();
});

it("não publica campos a preencher nem marcação que o texto não renderiza", () => {
    const { container } = render(<TermsText />);
    const text = container.textContent ?? "";

    expect(text).not.toMatch(/\[[^\]]*\]/);
    expect(text).not.toContain("**");
});
