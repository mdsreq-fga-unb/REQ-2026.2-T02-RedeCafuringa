import { expect, test } from "@playwright/test";

/**
 * RNF06: as principais páginas públicas carregam o conteúdo principal em até
 * 5 segundos em pelo menos 90% das medições, com cache desabilitado, conexão
 * limitada a 1,5 Mbps e latência de 300 ms, e ao menos 10 medições por
 * página, da solicitação até a tela ficar interativa.
 *
 * É uma emulação no Chromium (rede e CPU limitadas pelo DevTools Protocol).
 * O RNF fala em aparelho Android com 4 GB de RAM: a CPU 4× mais lenta
 * aproxima esse aparelho, e a medição num celular real fica registrada como
 * evidência manual.
 */
const LIMITE_MS = 5_000;
const MEDICOES = 10;
const MINIMO_DENTRO_DO_LIMITE = 9; // 90% de 10

const REDE_RURAL = {
    offline: false,
    latency: 300, // ms de RTT
    downloadThroughput: (1.5 * 1_000_000) / 8, // 1,5 Mbps em bytes/s
    uploadThroughput: (1.5 * 1_000_000) / 8,
};
const CPU_ANDROID_DE_ENTRADA = 4;

const PAGINAS = [
    {
        nome: "página inicial (Explorar)",
        url: "/#/explorar",
        titulo: "Servimos à terra",
    },
    { nome: "listagem de produtos", url: "/#/produtos", titulo: /Produtos/ },
    {
        nome: "detalhe de um produto",
        url: "/#/oferta/mel",
        titulo: "Mel do Cerrado",
    },
];

test.describe("RNF06 · carregamento em conexão limitada", () => {
    // Sem service worker: com ele, as visitas seguintes viriam do cache local
    // e a medição deixaria de ser "com cache desabilitado".
    test.use({ serviceWorkers: "block" });
    test.skip(
        ({ browserName }) => browserName !== "chromium",
        "A limitação de rede e CPU usa o DevTools Protocol do Chromium",
    );

    for (const pagina of PAGINAS) {
        test(pagina.nome, async ({ page }, testInfo) => {
            test.setTimeout(MEDICOES * 30_000);
            const cdp = await page.context().newCDPSession(page);
            await cdp.send("Network.enable");
            await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
            await cdp.send("Network.emulateNetworkConditions", REDE_RURAL);
            await cdp.send("Emulation.setCPUThrottlingRate", {
                rate: CPU_ANDROID_DE_ENTRADA,
            });

            const tempos: number[] = [];
            for (let i = 0; i < MEDICOES; i++) {
                // Sai do app a cada medição para forçar um carregamento completo.
                await page.goto("about:blank");
                await page.goto(pagina.url, { waitUntil: "commit" });
                await expect(
                    page.getByRole("heading", {
                        level: 1,
                        name: pagina.titulo,
                    }),
                ).toBeVisible({ timeout: 20_000 });
                await page.waitForLoadState("load");
                // Interativa: conteúdo visível, página carregada e a thread
                // principal livre para responder (o evaluate só roda quando ela
                // está desocupada).
                const ms = await page.evaluate(() => performance.now());
                tempos.push(Math.round(ms));
            }

            const dentro = tempos.filter((t) => t <= LIMITE_MS).length;
            const ordenados = [...tempos].sort((a, b) => a - b);
            await testInfo.attach("medicoes.json", {
                body: JSON.stringify({ pagina: pagina.url, tempos, dentro }),
                contentType: "application/json",
            });
            console.log(
                `RNF06 ${pagina.url}: ${tempos.join(", ")} ms · mediana ${ordenados[4]} · p90 ${ordenados[8]} · ${dentro}/${MEDICOES} em até ${LIMITE_MS} ms`,
            );
            expect(
                dentro,
                `${pagina.url}: ${dentro}/${MEDICOES} medições em até ${LIMITE_MS} ms (${tempos.join(", ")})`,
            ).toBeGreaterThanOrEqual(MINIMO_DENTRO_DO_LIMITE);
        });
    }
});
