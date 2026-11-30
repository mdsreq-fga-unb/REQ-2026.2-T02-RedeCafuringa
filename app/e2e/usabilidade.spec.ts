import { expect, test, type Page } from "@playwright/test";

/**
 * RNF01 e RNF02 exigem teste de usabilidade com pessoas (protocolo em
 * docs/visao/evidencias/protocolo_usabilidade.md). Este teste é o sinal
 * automático: cada tarefa do protocolo precisa ser possível em poucos passos
 * a partir da página inicial, para que alguém em primeiro acesso consiga
 * concluí-la em até 60 segundos.
 */
const MAXIMO_DE_PASSOS = 3;

type Passo = (page: Page) => Promise<void>;

async function executar(page: Page, passos: Passo[]) {
    await page.goto("/");
    for (const passo of passos) await passo(page);
    return passos.length;
}

const buscar =
    (termo: string): Passo =>
    async (page) => {
        await page
            .getByRole("searchbox", {
                name: "Buscar produtoras e suas ofertas",
            })
            .fill(termo);
        await page.getByRole("button", { name: "Buscar", exact: true }).click();
    };

const abrir =
    (nome: RegExp): Passo =>
    async (page) => {
        await page.getByRole("button", { name: nome }).first().click();
    };

test.describe("RNF01 e RNF02 · tarefas do teste de usabilidade em poucos passos", () => {
    test("localizar um produto específico e abrir os detalhes", async ({
        page,
    }) => {
        const passos = await executar(page, [
            buscar("mel"),
            abrir(/Mel do Cerrado/),
        ]);

        await expect(
            page.getByRole("heading", { level: 1, name: "Mel do Cerrado" }),
        ).toBeVisible();
        expect(passos).toBeLessThanOrEqual(MAXIMO_DE_PASSOS);
    });

    test("localizar uma experiência específica e abrir os detalhes", async ({
        page,
    }) => {
        const passos = await executar(page, [
            buscar("queijo"),
            abrir(/Visita e Degustação/),
        ]);

        await expect(
            page.getByRole("heading", {
                level: 1,
                name: "Visita e Degustação de Queijos",
            }),
        ).toBeVisible();
        expect(passos).toBeLessThanOrEqual(MAXIMO_DE_PASSOS);
    });

    test("localizar uma produtora e ver o perfil", async ({ page }) => {
        const passos = await executar(page, [abrir(/^Dona Maria/)]);

        await expect(
            page.getByRole("heading", { level: 1, name: "Dona Maria" }),
        ).toBeVisible();
        expect(passos).toBeLessThanOrEqual(MAXIMO_DE_PASSOS);
    });
});
