import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * RNF13: as funcionalidades essenciais rodam sem cobrança por usuário ou por
 * transação e sem depender de licença proprietária. Este teste confere a
 * licença de toda dependência de produção do backend e do app, lida do
 * package-lock.json (o npm grava a licença de cada pacote).
 */
const LICENCAS_LIVRES = new Set([
  'MIT',
  'MIT-0',
  'ISC',
  '0BSD',
  'BSD-2-Clause',
  'BSD-3-Clause',
  'Apache-2.0',
  'BlueOak-1.0.0',
  'MPL-2.0',
  'CC0-1.0',
  'CC-BY-4.0',
  'Unlicense',
  'PSF-2.0',
  'OFL-1.1',
  'LGPL-3.0-or-later',
]);

/**
 * Pacotes cujo lockfile não traz o campo `license`. A licença foi conferida
 * no package.json e no LICENSE do próprio pacote.
 */
const LICENCA_CONFERIDA: Record<string, string> = {
  busboy: 'MIT',
  streamsearch: 'MIT',
};

type Lockfile = {
  packages: Record<
    string,
    { license?: string; dev?: boolean; devOptional?: boolean }
  >;
};

function lockfile(caminho: string): Lockfile {
  return JSON.parse(
    readFileSync(fileURLToPath(new URL(caminho, import.meta.url)), 'utf8'),
  ) as Lockfile;
}

/** Pacotes de produção com licença fora da lista (ou sem licença). */
function licencasNaoLivres(lock: Lockfile): string[] {
  const problemas: string[] = [];
  for (const [caminho, pacote] of Object.entries(lock.packages)) {
    if (!caminho || pacote.dev || pacote.devOptional) continue;
    const nome = caminho.replace(/^.*node_modules\//, '');
    const licenca = pacote.license ?? LICENCA_CONFERIDA[nome];
    const partes = licenca
      ?.replace(/[()]/g, '')
      .split(/\s+(?:AND|OR)\s+/)
      .map((parte) => parte.trim());
    if (!partes?.every((parte) => LICENCAS_LIVRES.has(parte)))
      problemas.push(`${nome}: ${licenca ?? 'sem licença'}`);
  }
  return problemas;
}

describe('RNF13 · dependências de produção com licença livre', () => {
  it('backend', () => {
    expect(licencasNaoLivres(lockfile('../../package-lock.json'))).toEqual([]);
  });

  it('app', () => {
    expect(
      licencasNaoLivres(lockfile('../../../app/package-lock.json')),
    ).toEqual([]);
  });

  it('a verificação acusa licença proprietária ou ausente', () => {
    expect(
      licencasNaoLivres({
        packages: {
          '': {},
          'node_modules/livre': { license: 'MIT' },
          'node_modules/fechado': { license: 'SEE LICENSE IN EULA.txt' },
          'node_modules/sem-licenca': {},
          'node_modules/so-dev': { license: 'UNLICENSED', dev: true },
        },
      }),
    ).toEqual(['fechado: SEE LICENSE IN EULA.txt', 'sem-licenca: sem licença']);
  });
});
