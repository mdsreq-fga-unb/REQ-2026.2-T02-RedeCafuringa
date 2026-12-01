import { test } from "@playwright/test";
import { FLUXOS_PRINCIPAIS } from "./fluxos";

/**
 * RNF12: os fluxos principais funcionam no Google Chrome, no Mozilla Firefox
 * e no Microsoft Edge (versão estável). Cada projeto do playwright.config.ts
 * é um desses navegadores; este arquivo roda em todos.
 */
test.describe("RNF12 · fluxos principais em cada navegador", () => {
    for (const [nome, fluxo] of FLUXOS_PRINCIPAIS) {
        test(nome, async ({ page }) => {
            await fluxo(page);
        });
    }
});
