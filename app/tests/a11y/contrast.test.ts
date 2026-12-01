import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

// Contraste WCAG 2.1 (fórmula da W3C). Cobre o que o jsdom não consegue medir:
// as combinações de cor do design, lidas direto de src/App.css.
function luminance(hex: string): number {
    const [r, g, b] = [1, 3, 5].map((i) => {
        const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
        return channel <= 0.03928
            ? channel / 12.92
            : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
}

// O Vitest roda com a raiz do app como diretório atual (no jsdom, import.meta.url não é
// uma URL de arquivo).
const css = readFileSync(resolve(process.cwd(), "src/App.css"), "utf8");

function token(name: string): string {
    const match = css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`));
    expect(match, `token --${name} em App.css`).not.toBeNull();
    return match![1];
}

/** Corpo da primeira regra que declara fundo ou cor para o seletor. */
function ruleFor(file: string, selector: string): string {
    const source = readFileSync(resolve(process.cwd(), file), "utf8").replace(
        /\/\*[\s\S]*?\*\//g,
        "",
    );
    const found = source.split("}").find((block) => {
        const [selectors, body] = block.split("{");
        return (
            body !== undefined &&
            selectors.split(",").some((item) => item.trim() === selector) &&
            body.includes("background")
        );
    });
    expect(found, `${selector} em ${file}`).toBeDefined();
    return `{${found!.split("{")[1]}`;
}

// Fundos reais do app: --paper (tela) e o card, que é #fffefa em App.css.
const CARD = "#fffefa";
const AA_TEXT = 4.5;
const AA_UI = 3;

describe("contraste dos tokens de cor (WCAG 2.1 AA)", () => {
    const paper = token("paper");
    const ink = token("ink");
    const muted = token("muted");
    const orange = token("orange");
    const green = token("green");
    const orangeText = token("orange-text");
    const orangeStrong = token("orange-text-strong");

    it("texto principal e secundário sobre o fundo", () => {
        expect(contrast(ink, paper)).toBeGreaterThanOrEqual(AA_TEXT);
        expect(contrast(ink, CARD)).toBeGreaterThanOrEqual(AA_TEXT);
        expect(contrast(muted, paper)).toBeGreaterThanOrEqual(AA_TEXT);
        expect(contrast(muted, CARD)).toBeGreaterThanOrEqual(AA_TEXT);
    });

    it("laranja usada como texto (marca, rótulos, preços, navegação)", () => {
        expect(contrast(orangeText, paper)).toBeGreaterThanOrEqual(AA_TEXT);
        expect(contrast(orangeText, CARD)).toBeGreaterThanOrEqual(AA_TEXT);
        expect(contrast(orangeStrong, CARD)).toBeGreaterThanOrEqual(AA_TEXT);
    });

    it("o estado ativo da navegação é mais escuro que o normal", () => {
        expect(contrast(orangeStrong, CARD)).toBeGreaterThan(
            contrast(orangeText, CARD),
        );
    });

    it("o botão principal usa texto branco sobre a laranja escura, em AA", () => {
        // Texto branco como no protótipo. Sobre a laranja da marca daria 2,3:1,
        // por isso o fundo do botão usa um tom mais escuro (RNF04).
        const button = token("orange-button");

        expect(orange).toBe("#ff8d28");
        expect(contrast("#ffffff", button)).toBeGreaterThanOrEqual(AA_TEXT);
        expect(contrast("#ffffff", orange)).toBeLessThan(AA_TEXT);
    });

    it.each([
        ["src/App.css", ".button-orange"],
        ["src/features/offers/product-registration.css", ".product-submit"],
        ["src/features/profile/publicProfile.css", ".explore-login"],
        ["src/App.css", '.birth-calendar-day[aria-pressed="true"]'],
    ])("%s: %s tem fundo laranja escuro e texto branco", (file, selector) => {
        const rule = ruleFor(file, selector);

        expect(rule).toMatch(/background:\s*var\(--orange-button\)/);
        expect(rule).toMatch(/[\s;{]color:\s*#fff\b/);
    });

    it("o texto branco continua legível com o mouse sobre o botão de oferta", () => {
        const rule = ruleFor(
            "src/features/offers/product-registration.css",
            ".product-submit:not(:disabled):hover",
        );
        const hover = rule.match(/background:\s*(#[0-9a-fA-F]{6})/);

        expect(hover).not.toBeNull();
        expect(contrast("#ffffff", hover![1])).toBeGreaterThanOrEqual(AA_TEXT);
    });

    it("o texto escuro mantém contraste sobre os botões verdes", () => {
        expect(contrast(ink, green)).toBeGreaterThanOrEqual(AA_TEXT);
        expect(contrast(ink, "#52c544")).toBeGreaterThanOrEqual(AA_TEXT); // verde suave
    });

    it("o contorno de foco tem pelo menos 3:1 (WCAG 1.4.11)", () => {
        expect(contrast(orangeText, paper)).toBeGreaterThanOrEqual(AA_UI);
        expect(contrast(orangeText, CARD)).toBeGreaterThanOrEqual(AA_UI);
    });

    it("a laranja da marca pura NÃO serve como texto (regressão)", () => {
        // Se este teste falhar, a marca passou a ter contraste suficiente e os tokens
        // --orange-text podem ser simplificados. Enquanto passar, ele impede que alguém
        // volte a usar var(--orange) como cor de texto.
        expect(contrast(orange, paper)).toBeLessThan(AA_TEXT);
    });

    it("nenhuma regra de texto usa a laranja pura como cor do texto", () => {
        const rules = css.split("}").map((r) => r.trim());
        const textUsesBrandOrange = rules.filter((r) =>
            /(^|[\s;{])color:\s*var\(--orange\)/.test(r),
        );
        expect(
            textUsesBrandOrange,
            "use var(--orange-text) para texto",
        ).toEqual([]);

        const greenButton = rules.find((r) => r.startsWith(".button-green {"));
        expect(greenButton).toMatch(/color:\s*var\(--ink\)/);
    });
});

describe("laranja de texto das telas de recuperação (HU10)", () => {
    it("o check do ícone de e-mail enviado tem contraste de elemento gráfico (3:1) sobre o círculo", () => {
        const accent = token("orange-text");

        expect(contrast(accent, "#eef7ea")).toBeGreaterThanOrEqual(AA_UI);
    });

    it("o endereço informado na faixa amarela tem contraste de texto (4,5:1)", () => {
        const rule = css.match(/\.recovery-sent\s*\{([^}]*)\}/);
        expect(rule, "regra .recovery-sent em App.css").not.toBeNull();
        const background = rule![1].match(/background:\s*(#[0-9a-fA-F]{6})/);
        const color = rule![1].match(/color:\s*var\(--([\w-]+)\)/);
        expect(background).not.toBeNull();
        expect(color).not.toBeNull();

        expect(
            contrast(token(color![1]), background![1]),
        ).toBeGreaterThanOrEqual(AA_TEXT);
    });

    it("o título da nova senha usa o laranja de texto", () => {
        expect(css).toMatch(
            /\.recovery-title-accent\s*[,{][^}]*--orange-text\)/,
        );
    });
});
