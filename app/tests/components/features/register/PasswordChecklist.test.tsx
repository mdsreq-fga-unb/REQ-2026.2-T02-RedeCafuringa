import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { PasswordChecklist } from "@/features/register/PasswordChecklist";

const item = (name: RegExp) =>
    screen
        .getAllByRole("listitem")
        .find((li) => name.test(li.textContent ?? ""));

describe("PasswordChecklist", () => {
    afterEach(cleanup);

    it("começa com todas as regras pendentes", () => {
        render(<PasswordChecklist id="r" password="" confirmation="" />);

        for (const name of [
            /Mínimo de 8 caracteres/,
            /Pelo menos 1 letra/,
            /Pelo menos 1 número/,
            /As duas senhas são iguais/,
        ])
            expect(item(name)?.classList.contains("is-met")).toBe(false);
    });

    it("marca cada regra conforme a senha é digitada", () => {
        render(
            <PasswordChecklist
                id="r"
                password="abcd1234"
                confirmation="abcd1234"
            />,
        );

        expect(screen.getAllByText(/\(atendido\)/)).toHaveLength(4);
    });

    it("não marca a igualdade quando a confirmação difere", () => {
        render(
            <PasswordChecklist
                id="r"
                password="abcd1234"
                confirmation="abcd12"
            />,
        );

        expect(
            item(/As duas senhas são iguais/)?.classList.contains("is-met"),
        ).toBe(false);
        expect(
            item(/Mínimo de 8 caracteres/)?.classList.contains("is-met"),
        ).toBe(true);
    });
});
