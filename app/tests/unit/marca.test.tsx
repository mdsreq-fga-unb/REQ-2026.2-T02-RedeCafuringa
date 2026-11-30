import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { BrandHeader } from "@/components/layout/BrandHeader";

/**
 * A marca da plataforma é "Cafuringa Network". Os nomes de lugar ("Cafuringa,
 * DF", "APA de Cafuringa", "território da Cafuringa") continuam como estão.
 */
const MARCA = "Cafuringa Network";

// O Vitest roda com a raiz do app como diretório atual.
const raiz = process.cwd();
const ler = (caminho: string) => readFileSync(resolve(raiz, caminho), "utf8");

function arquivos(pasta: string): string[] {
    return readdirSync(pasta).flatMap((nome) => {
        const caminho = join(pasta, nome);
        if (statSync(caminho).isDirectory()) return arquivos(caminho);
        return /\.(tsx?|js|md)$/.test(nome) ? [caminho] : [];
    });
}

/** Tira os comentários: só o texto que chega à tela conta. */
const semComentarios = (codigo: string) =>
    codigo.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");

afterEach(cleanup);

describe("marca Cafuringa Network", () => {
    it("o cabeçalho mostra a marca nova", () => {
        render(<BrandHeader onHome={() => {}} />);

        expect(
            screen.getByRole("button", { name: `${MARCA}, início` }),
        ).toBeTruthy();
        expect(screen.getByText(MARCA)).toBeTruthy();
    });

    it("a aba do navegador e a descrição da página usam a marca nova", () => {
        const html = ler("index.html");

        expect(html).toContain(`<title>${MARCA}</title>`);
        expect(html).toContain(`content="${MARCA}:`);
    });

    it("o app instalado (PWA) usa a marca nova", () => {
        expect(ler("vite.config.ts")).toContain(`name: "${MARCA}"`);
    });

    it("nenhum texto do app usa a marca antiga", () => {
        const comMarcaAntiga = [
            ...arquivos(resolve(raiz, "src")),
            resolve(raiz, "index.html"),
            resolve(raiz, "vite.config.ts"),
        ].filter((arquivo) =>
            semComentarios(readFileSync(arquivo, "utf8")).includes(
                "Rede Cafuringa",
            ),
        );

        expect(comMarcaAntiga.map((a) => a.replace(`${raiz}/`, ""))).toEqual(
            [],
        );
    });
});
