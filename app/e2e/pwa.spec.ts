import { expect, test, type Page } from "@playwright/test";

/**
 * RNF14: a aplicação tem manifesto web válido e os recursos para ser
 * reconhecida como instalável, sem depender de loja de aplicativos.
 */
type Manifesto = {
    name?: string;
    short_name?: string;
    start_url?: string;
    scope?: string;
    display?: string;
    lang?: string;
    theme_color?: string;
    background_color?: string;
    icons?: { src: string; sizes: string; type?: string; purpose?: string }[];
};

async function lerManifesto(
    page: Page,
): Promise<{ url: string; json: Manifesto }> {
    await page.goto("/");
    const href = await page
        .locator('link[rel="manifest"]')
        .getAttribute("href");
    expect(href, "a página declara o manifesto").toBeTruthy();
    const url = new URL(href!, page.url()).toString();
    const resposta = await page.request.get(url);
    expect(resposta.ok(), "o manifesto é servido").toBe(true);
    return { url, json: (await resposta.json()) as Manifesto };
}

async function esperarServiceWorker(page: Page) {
    await page.goto("/");
    await page.evaluate(async () => {
        await navigator.serviceWorker.ready;
    });
    // Na primeira visita o service worker é instalado; depois de recarregar
    // ele passa a controlar a página.
    await page.reload();
    await expect
        .poll(() => page.evaluate(() => !!navigator.serviceWorker.controller))
        .toBe(true);
}

test.describe("RNF14 · PWA instalável", () => {
    test("o manifesto tem os campos exigidos para instalar", async ({
        page,
    }) => {
        const { json } = await lerManifesto(page);

        expect(json.name).toBe("Cafuringa Network");
        expect(json.short_name).toBeTruthy();
        expect(json.start_url).toBe("/");
        expect(json.scope).toBe("/");
        expect(json.display).toBe("standalone");
        expect(json.lang).toBe("pt-BR");
        expect(json.theme_color).toMatch(/^#[0-9a-f]{6}$/i);
        expect(json.background_color).toMatch(/^#[0-9a-f]{6}$/i);
    });

    test("os ícones de 192 px, 512 px e maskable existem e têm o tamanho declarado", async ({
        page,
    }) => {
        const { url, json } = await lerManifesto(page);
        const icones = json.icons ?? [];

        expect(icones.some((i) => i.sizes === "192x192")).toBe(true);
        expect(icones.some((i) => i.sizes === "512x512")).toBe(true);
        expect(icones.some((i) => i.purpose?.includes("maskable"))).toBe(true);

        for (const icone of icones) {
            const src = new URL(icone.src, url).toString();
            const [largura, altura] = icone.sizes.split("x").map(Number);
            const real = await page.evaluate(async (endereco) => {
                const imagem = new Image();
                imagem.src = endereco;
                await imagem.decode();
                return [imagem.naturalWidth, imagem.naturalHeight];
            }, src);
            expect(real, `${icone.src} tem ${icone.sizes}`).toEqual([
                largura,
                altura,
            ]);
        }
    });

    test("o service worker controla a página e o app abre sem conexão", async ({
        page,
        context,
    }) => {
        await esperarServiceWorker(page);

        await context.setOffline(true);
        await page.reload();
        await expect(page.getByRole("main")).toBeVisible();
        await context.setOffline(false);
    });

    test("o Chrome reconhece o app como instalável", async ({
        page,
        browserName,
    }) => {
        test.skip(
            browserName !== "chromium",
            "A verificação de instalabilidade é um recurso do Chrome e do Edge",
        );
        await esperarServiceWorker(page);

        const cdp = await page.context().newCDPSession(page);
        const { installabilityErrors } = await cdp.send(
            "Page.getInstallabilityErrors",
        );
        // O Playwright abre o navegador num perfil anônimo, e o Chrome não
        // oferece instalação em janela anônima: esse é o único motivo aceito.
        const erros = installabilityErrors
            .map((erro) => erro.errorId)
            .filter((id) => id !== "in-incognito");
        expect(erros).toEqual([]);
    });
});
