import { expect, type Page } from "@playwright/test";

/**
 * Fluxos principais da plataforma, usados pelos testes de compatibilidade
 * entre navegadores (RNF12) e de responsividade (RNF05). Rodam sobre os dados
 * de demonstração (VITE_USE_MOCK_AUTH=true), definidos em
 * `src/features/offers/mockProducts.ts` e `src/features/auth/mockAuth.ts`.
 */

export const DEMO_CONSUMIDORA = {
    email: "ana@exemplo.com",
    senha: "senha123",
};

export const DEMO_PRODUTORA = {
    email: "produtor@exemplo.com",
    senha: "senha123",
};

/** Explorar → produto em destaque → detalhe com preço. */
export async function verDetalheDeProduto(page: Page) {
    await page.goto("/");
    await page.getByRole("button", { name: /Mel do Cerrado/ }).click();

    await expect(
        page.getByRole("heading", { level: 1, name: "Mel do Cerrado" }),
    ).toBeVisible();
    await expect(
        page.getByRole("heading", { name: "R$ 32 / unidade" }),
    ).toBeVisible();
}

/** Busca por palavra → experiência encontrada → detalhe. */
export async function buscarExperiencia(page: Page) {
    await page.goto("/");
    await page
        .getByRole("searchbox", { name: "Buscar produtoras e suas ofertas" })
        .fill("queijo");
    await page.getByRole("button", { name: "Buscar", exact: true }).click();

    await expect(
        page.getByRole("heading", { name: "Resultados para “queijo”" }),
    ).toBeVisible();
    await page.getByRole("button", { name: /Visita e Degustação/ }).click();
    await expect(
        page.getByRole("heading", {
            level: 1,
            name: "Visita e Degustação de Queijos",
        }),
    ).toBeVisible();
}

/** Explorar → produtora → perfil público com a trajetória. */
export async function verPerfilDeProdutora(page: Page) {
    await page.goto("/");
    await page.getByRole("button", { name: /^Dona Maria/ }).click();

    await expect(
        page.getByRole("heading", { level: 1, name: "Dona Maria" }),
    ).toBeVisible();
    await expect(
        page.getByRole("heading", { name: "Minha Trajetória" }),
    ).toBeVisible();
}

/** CPF válido e diferente a cada chamada (os de demonstração já existem). */
export function cpfAleatorio(): string {
    const base = Array.from({ length: 9 }, () =>
        Math.floor(Math.random() * 10),
    );
    if (base.every((d) => d === base[0])) base[0] = (base[0] + 1) % 10;
    const digito = (numeros: number[]) => {
        const soma = numeros.reduce(
            (total, d, i) => total + d * (numeros.length + 1 - i),
            0,
        );
        const resto = (soma * 10) % 11;
        return resto === 10 ? 0 : resto;
    };
    const d1 = digito(base);
    const d2 = digito([...base, d1]);
    const n = [...base, d1, d2].join("");
    return `${n.slice(0, 3)}.${n.slice(3, 6)}.${n.slice(6, 9)}-${n.slice(9)}`;
}

/** Cadastro de consumidora com aceite dos termos de uso. */
export async function cadastrarConsumidora(page: Page) {
    await page.goto("/#/cadastro/consumidor");
    await page.getByLabel("Nome completo").fill("Teste de Navegador");
    await page.getByLabel("CPF").fill(cpfAleatorio());
    await page.getByLabel("E-mail").fill(`navegador.${Date.now()}@exemplo.com`);
    await page.getByLabel("Data de nascimento").fill("15-03-1990");
    await page.getByLabel("Senha", { exact: true }).fill("senhaSegura1");
    await page.getByLabel("Confirmar senha").fill("senhaSegura1");
    await page
        .getByRole("checkbox", { name: "Concordo com os termos de uso" })
        .check();
    await page.getByRole("button", { name: "Criar conta" }).click();

    await expect(page).toHaveURL(/#\/conta-criada\/consumer/);
}

/** Login da consumidora de demonstração. */
export async function entrarComoConsumidora(page: Page) {
    await page.goto("/#/login/consumer");
    await page.getByLabel("E-mail").fill(DEMO_CONSUMIDORA.email);
    await page
        .getByLabel("Senha", { exact: true })
        .fill(DEMO_CONSUMIDORA.senha);
    await page.getByRole("button", { name: "Entrar", exact: true }).click();
    await expect(page).toHaveURL(/#\/explorar/);
}

/** Login da produtora de demonstração. */
export async function entrarComoProdutora(page: Page) {
    await page.goto("/#/login/producer");
    await page.getByLabel("E-mail").fill(DEMO_PRODUTORA.email);
    await page.getByLabel("Senha", { exact: true }).fill(DEMO_PRODUTORA.senha);
    await page.getByRole("button", { name: "Entrar", exact: true }).click();
    await expect(page).toHaveURL(/#\/explorar/);
}

/** Data DD/MM/AAAA daqui a `dias` dias, no fuso de Brasília. */
function dataFutura(dias: number): string {
    const data = new Date(Date.now() + dias * 86_400_000);
    return data.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
}

/** Consumidora logada pede uma pré-reserva de experiência. */
export async function solicitarPreReserva(page: Page) {
    await entrarComoConsumidora(page);
    await page.goto("/#/oferta/queijos?tipo=experiencia");
    await page.getByRole("button", { name: "Solicitar pré-reserva" }).click();
    await expect(
        page.getByRole("heading", { level: 1, name: "Planeje seu encontro" }),
    ).toBeVisible();

    // A agenda da experiência define os dias com horário: procura o primeiro.
    const horario = page.getByRole("button", { name: /^Horário/ });
    const data = page.getByRole("textbox", { name: /Data desejada/ });
    for (let dias = 1; dias <= 14; dias++) {
        await data.fill(dataFutura(dias));
        await data.blur();
        if ((await horario.getAttribute("aria-disabled")) !== "true") break;
    }
    await horario.click();
    await page
        .getByRole("group", { name: "Horários disponíveis" })
        .getByRole("button")
        .first()
        .click();
    await page
        .getByRole("combobox", { name: /Participantes/ })
        .selectOption({ label: "2 pessoas" });
    await page
        .getByRole("combobox", { name: /Forma de pagamento/ })
        .selectOption({ label: "Pix" });
    await page.getByRole("button", { name: "Enviar pré-reserva" }).click();

    await expect(page).toHaveURL(/#\/pre-reserva-enviada/);
}

export const FLUXOS_PRINCIPAIS = [
    ["ver o detalhe de um produto", verDetalheDeProduto],
    ["buscar uma experiência e abrir o detalhe", buscarExperiencia],
    ["ver o perfil de uma produtora", verPerfilDeProdutora],
    ["cadastrar uma consumidora com aceite dos termos", cadastrarConsumidora],
    ["solicitar uma pré-reserva", solicitarPreReserva],
] as const;
