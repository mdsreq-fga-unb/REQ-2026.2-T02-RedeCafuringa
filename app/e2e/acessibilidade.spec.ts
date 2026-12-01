import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { entrarComoConsumidora } from "./fluxos";

/**
 * RNF04: os principais fluxos atendem à WCAG 2.1 nível AA. O axe roda aqui
 * num navegador real, que calcula o contraste das cores com o CSS de
 * verdade (o jsdom dos testes de unidade não faz esse cálculo).
 */
const WCAG_21_AA = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];

async function semViolacoes(page: Page, pagina: string) {
    await page.goto(pagina);
    await expect(page.getByRole("main")).toBeVisible();
    await page.waitForLoadState("networkidle");

    const { violations } = await new AxeBuilder({ page })
        .withTags(WCAG_21_AA)
        .analyze();
    const resumo = violations.map(
        (v) =>
            `${v.id} (${v.impact}): ${v.nodes
                .slice(0, 3)
                .map((n) => n.target.join(" "))
                .join(" | ")}`,
    );
    expect(resumo, `${pagina} tem violações de WCAG 2.1 AA`).toEqual([]);
}

async function entrarComoProdutora(page: Page) {
    await page.goto("/#/login/producer");
    await page.getByLabel("E-mail").fill("produtor@exemplo.com");
    await page.getByLabel("Senha", { exact: true }).fill("senha123");
    await page.getByRole("button", { name: "Entrar", exact: true }).click();
    await expect(page).not.toHaveURL(/#\/login/);
}

// O resultado do axe não depende do motor do navegador: basta um.
test.skip(
    ({ browserName }) => browserName !== "chromium",
    "O axe dá o mesmo resultado nos três navegadores",
);

test.describe("RNF04 · WCAG 2.1 AA no navegador", () => {
    for (const pagina of [
        "/#/explorar",
        "/#/buscar?q=queijo",
        "/#/oferta/mel",
        "/#/oferta/queijos?tipo=experiencia",
        "/#/produtor/demo-dona-maria",
        "/#/escolher-perfil",
        "/#/login/consumer",
        "/#/cadastro/consumidor",
        "/#/termos",
    ]) {
        test(`página pública ${pagina}`, async ({ page }) => {
            await semViolacoes(page, pagina);
        });
    }

    for (const pagina of [
        "/#/pre-reserva/queijos",
        "/#/reservas",
        "/#/conta",
    ]) {
        test(`página da consumidora ${pagina}`, async ({ page }) => {
            await entrarComoConsumidora(page);
            await semViolacoes(page, pagina);
        });
    }

    for (const pagina of [
        "/#/notificacoes",
        "/#/produtos/novo",
        "/#/experiencias/nova",
        "/#/minha-trajetoria",
        "/#/conta",
    ]) {
        test(`página da produtora ${pagina}`, async ({ page }) => {
            await entrarComoProdutora(page);
            await semViolacoes(page, pagina);
        });
    }
});
