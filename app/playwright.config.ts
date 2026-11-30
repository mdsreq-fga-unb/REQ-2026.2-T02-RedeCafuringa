import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

/**
 * Testes em navegador real dos requisitos não funcionais (RNF04, RNF05,
 * RNF06, RNF12 e RNF14). Rodam sobre o build de produção em modo
 * demonstração, sem depender da API nem do banco.
 *
 * RNF12 pede Chrome, Firefox e Edge (versão estável). No CI os três são
 * instalados; localmente o Edge entra só se estiver instalado, porque a
 * instalação dele no Linux exige sudo (`npx playwright install msedge`).
 */
const PORT = 4173;
const edgeInstalled =
    !!process.env.CI ||
    [
        "/opt/microsoft/msedge/msedge",
        "/Applications/Microsoft Edge.app",
        "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    ].some((path) => existsSync(path));

export default defineConfig({
    testDir: "./e2e",
    outputDir: "./test-results",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    reporter: process.env.CI
        ? [["list"], ["html", { open: "never" }]]
        : [["list"]],
    use: {
        baseURL: `http://localhost:${PORT}`,
        locale: "pt-BR",
        timezoneId: "America/Sao_Paulo",
        trace: "retain-on-failure",
    },
    projects: [
        {
            name: "chrome",
            use: { ...devices["Desktop Chrome"], channel: "chrome" },
        },
        { name: "firefox", use: { ...devices["Desktop Firefox"] } },
        ...(edgeInstalled
            ? [
                  {
                      name: "edge",
                      use: { ...devices["Desktop Edge"], channel: "msedge" },
                  },
              ]
            : []),
    ],
    webServer: {
        // Build de produção com os dados de demonstração, servido pelo
        // `vite preview` (com o service worker do PWA).
        command: `vite build --outDir dist-e2e --emptyOutDir && vite preview --outDir dist-e2e --port ${PORT} --strictPort`,
        env: { VITE_USE_MOCK_AUTH: "true", VITE_API_URL: "" },
        url: `http://localhost:${PORT}`,
        reuseExistingServer: !process.env.CI,
        timeout: 180_000,
    },
});
