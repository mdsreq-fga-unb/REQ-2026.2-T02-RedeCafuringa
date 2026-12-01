import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { load } from 'js-yaml';

/**
 * RNF10: em produção, toda comunicação usa HTTPS e as requisições HTTP são
 * redirecionadas para HTTPS. Quem faz isso é o Caddy: com um domínio como
 * endereço do site, ele emite o certificado e redireciona a porta 80 para a
 * 443 sozinho, desde que o HTTPS automático não seja desligado.
 * (A exigência de origens HTTPS no CORS e no APP_PUBLIC_URL está em
 * env.validation.spec.ts.)
 */
function deployFile(name: string): string {
  return readFileSync(
    fileURLToPath(new URL(`../../deploy/${name}`, import.meta.url)),
    'utf8',
  );
}

const caddyfile = deployFile('Caddyfile');
const compose = load(deployFile('docker-compose.prod.yml')) as {
  services: Record<string, { ports?: string[] } | undefined>;
};

/**
 * Endereços dos blocos de site: linhas sem indentação que terminam em `{`,
 * menos o bloco de opções globais (`{` sozinho).
 */
const enderecos = caddyfile
  .split('\n')
  .filter((linha) => /^\S.*\{\s*$/.test(linha) && !linha.startsWith('#'))
  .map((linha) => linha.replace(/\{\s*$/, '').trim())
  .filter(Boolean);

describe('RNF10 · HTTPS em produção', () => {
  it('os sites são servidos por domínio, sem endereço HTTP explícito', () => {
    expect(enderecos).toEqual(['www.{$APP_DOMAIN}', '{$APP_DOMAIN}']);
    for (const endereco of enderecos) {
      expect(endereco).not.toMatch(/^http:\/\//);
      expect(endereco).not.toMatch(/:80$/);
    }
  });

  it('o HTTPS automático e o redirecionamento de HTTP não são desligados', () => {
    expect(caddyfile).not.toMatch(/auto_https\s+(off|disable_redirects)/);
  });

  it('o Caddy publica as portas 80 (redirecionamento e certificado) e 443', () => {
    expect(compose.services.caddy?.ports).toEqual(
      expect.arrayContaining(['80:80', '443:443']),
    );
  });

  it('o HSTS vale para o site inteiro por pelo menos um ano', () => {
    const hsts = /header Strict-Transport-Security "max-age=(\d+)/.exec(
      caddyfile,
    );
    expect(hsts).not.toBeNull();
    expect(Number(hsts![1])).toBeGreaterThanOrEqual(31_536_000);
  });
});
