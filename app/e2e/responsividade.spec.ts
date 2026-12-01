import { expect, test, type Page } from "@playwright/test";
import { entrarComoConsumidora, FLUXOS_PRINCIPAIS } from "./fluxos";

/**
 * RNF05: as funcionalidades principais continuam utilizáveis em telas de
 * 360 px a 1920 px, sem sobreposição de componentes e sem rolagem
 * horizontal. Os cliques dos fluxos já falham se outro elemento cobrir o
 * alvo (verificação de "actionability" do Playwright).
 */
const LARGURAS = [
    { largura: 360, altura: 740 },
    { largura: 768, altura: 1024 },
    { largura: 1280, altura: 800 },
    { largura: 1920, altura: 1080 },
];

const PAGINAS_PUBLICAS = [
    "/#/explorar",
    "/#/buscar?q=queijo",
    "/#/oferta/mel",
    "/#/oferta/queijos?tipo=experiencia",
    "/#/produtor/demo-dona-maria",
    "/#/escolher-perfil",
    "/#/login/consumer",
    "/#/cadastro/consumidor",
    "/#/termos",
];

const PAGINAS_DA_CONSUMIDORA = [
    "/#/pre-reserva/queijos",
    "/#/reservas",
    "/#/conta",
];

/** Elementos visíveis que passam da borda direita da tela. */
async function elementosForaDaTela(page: Page) {
    return page.evaluate(() => {
        const largura = document.documentElement.clientWidth;
        const fora: string[] = [];
        for (const el of Array.from(document.body.querySelectorAll("*"))) {
            const caixa = el.getBoundingClientRect();
            const estilo = getComputedStyle(el);
            if (
                caixa.width > 0 &&
                caixa.height > 0 &&
                estilo.visibility !== "hidden" &&
                caixa.right > largura + 1
            )
                fora.push(
                    `${el.tagName.toLowerCase()}.${el.className || "-"} (${Math.round(caixa.right)} px)`,
                );
        }
        return fora;
    });
}

async function semRolagemHorizontal(page: Page, pagina: string) {
    await page.goto(pagina);
    await expect(page.getByRole("main")).toBeVisible();
    await page.waitForLoadState("networkidle");

    const rolagem = await page.evaluate(
        () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
    );
    expect(
        rolagem,
        `${pagina}: rolagem horizontal; fora da tela: ${(await elementosForaDaTela(page)).slice(0, 5).join(", ")}`,
    ).toBeLessThanOrEqual(0);
}

/** A navegação fixa no rodapé não pode cobrir o fim do conteúdo. */
async function rodapeNaoCobreConteudo(page: Page, pagina: string) {
    await page.goto(pagina);
    await expect(page.getByRole("main")).toBeVisible();
    const navegacao = page.getByRole("navigation", {
        name: "Navegação principal",
    });
    if (!(await navegacao.isVisible())) return;

    // Rolagem instantânea: com `scroll-behavior: smooth`, medir durante a
    // animação daria uma sobreposição que não existe.
    await page.evaluate(() =>
        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: "instant",
        }),
    );
    const sobreposicao = await page.evaluate(() => {
        const nav = document.querySelector(
            'nav[aria-label="Navegação principal"]',
        );
        const main = document.querySelector("main");
        if (!nav || !main) return 0;
        const alvos = Array.from(
            main.querySelectorAll("button, a, input, select, textarea"),
        ).filter((el) => el.getBoundingClientRect().height > 0);
        const ultimo = alvos.at(-1);
        if (!ultimo) return 0;
        return (
            ultimo.getBoundingClientRect().bottom -
            nav.getBoundingClientRect().top
        );
    });
    expect(
        sobreposicao,
        `${pagina}: a navegação do rodapé cobre o último controle da página`,
    ).toBeLessThanOrEqual(0);
}

for (const { largura, altura } of LARGURAS) {
    test.describe(`RNF05 · ${largura} px`, () => {
        test.use({ viewport: { width: largura, height: altura } });

        for (const [nome, fluxo] of FLUXOS_PRINCIPAIS) {
            test(`fluxo: ${nome}`, async ({ page }) => {
                await fluxo(page);
            });
        }

        test("páginas públicas sem rolagem horizontal nem conteúdo coberto pelo rodapé", async ({
            page,
        }) => {
            for (const pagina of PAGINAS_PUBLICAS) {
                await semRolagemHorizontal(page, pagina);
                await rodapeNaoCobreConteudo(page, pagina);
            }
        });

        test("páginas da consumidora sem rolagem horizontal nem conteúdo coberto pelo rodapé", async ({
            page,
        }) => {
            await entrarComoConsumidora(page);
            for (const pagina of PAGINAS_DA_CONSUMIDORA) {
                await semRolagemHorizontal(page, pagina);
                await rodapeNaoCobreConteudo(page, pagina);
            }
        });
    });
}
