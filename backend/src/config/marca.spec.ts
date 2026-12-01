import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { OPENAPI_TITLE } from '../openapi/openapi-description.js';
import { buildResetEmail } from '../modules/auth/password-reset/domain/reset-email.js';

/**
 * A marca da plataforma é "Cafuringa Network": vale para as mensagens da API,
 * os e-mails e a documentação do Swagger. Nomes de lugar ("Cafuringa, DF")
 * continuam como estão.
 */
const MARCA = 'Cafuringa Network';
const caminho = (relativo: string) =>
  fileURLToPath(new URL(relativo, import.meta.url));

function arquivos(pasta: string): string[] {
  return readdirSync(pasta).flatMap((nome) => {
    const atual = join(pasta, nome);
    if (statSync(atual).isDirectory()) return arquivos(atual);
    return nome.endsWith('.ts') && !nome.endsWith('.spec.ts') ? [atual] : [];
  });
}

/** Tira os comentários: só os textos que chegam às pessoas contam. */
const semComentarios = (codigo: string) =>
  codigo.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

describe('marca Cafuringa Network', () => {
  it('nenhuma mensagem da API usa a marca antiga', () => {
    const comMarcaAntiga = arquivos(caminho('..'))
      .filter((arquivo) =>
        semComentarios(readFileSync(arquivo, 'utf8')).includes(
          'Rede Cafuringa',
        ),
      )
      .map((arquivo) => arquivo.replace(caminho('..'), 'src/'));

    expect(comMarcaAntiga).toEqual([]);
  });

  it('o título da API e o e-mail de recuperação usam a marca nova', () => {
    const email = buildResetEmail({
      link: 'https://cafuringa.com.br/#/nova-senha?token=x',
      ttlMinutes: 30,
    });

    expect(OPENAPI_TITLE).toBe(`${MARCA} API`);
    expect(email.subject).toContain(MARCA);
    expect(email.text).toContain(MARCA);
  });

  it('o remetente dos e-mails nos exemplos de configuração usa a marca nova', () => {
    for (const exemplo of ['../../.env.example', '../../deploy/.env.example']) {
      expect(readFileSync(caminho(exemplo), 'utf8')).toMatch(
        new RegExp(`^MAIL_FROM=${MARCA} <`, 'm'),
      );
    }
  });
});
