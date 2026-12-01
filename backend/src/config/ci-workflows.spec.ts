import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'js-yaml';

/**
 * Integração contínua. A produção roda no Render, que faz o build direto do
 * repositório e atualiza a partir da main; o CI só valida e publica o site.
 */
const REPO = fileURLToPath(new URL('../../../', import.meta.url));

type Job = { if?: string; permissions?: Record<string, string> };

type Workflow = {
  on: Record<
    string,
    { branches?: string[]; tags?: string[]; paths?: string[] } | null
  >;
  permissions?: Record<string, string>;
  jobs: Record<string, Job>;
};

const workflow = (name: string) =>
  load(
    readFileSync(join(REPO, `.github/workflows/${name}.yml`), 'utf8'),
  ) as Workflow;

const CHECKS = [
  'ci',
  'backend-ci',
  'frontend-ci',
  'docker-ci',
  'actionlint',
  'shellcheck',
];

describe('workflows — quando os checks rodam', () => {
  // Push na dev com PR aberto rodava tudo duas vezes.
  it.each(CHECKS)('%s roda em push só na main, sem filtro de pasta', (name) => {
    const push = workflow(name).on.push;

    expect(push?.branches).toEqual(['main']);
    expect(push?.tags).toBeUndefined();
    expect(push?.paths).toBeUndefined();
  });

  // Check obrigatório com filtro de pasta fica pendente e trava o PR.
  it.each(CHECKS)('%s roda em todo PR para a dev e a main', (name) => {
    const pullRequest = workflow(name).on.pull_request;

    expect(pullRequest?.branches).toEqual(['dev', 'main']);
    expect(pullRequest?.paths).toBeUndefined();
  });

  it('o site de documentação é publicado somente pela main', () => {
    const condition = workflow('ci').jobs.deploy.if ?? '';

    expect(condition).toContain("github.ref == 'refs/heads/main'");
    expect(condition).not.toContain('refs/heads/dev');
  });
});

describe('workflows — sem deploy nem publicação de imagens', () => {
  it('o Docker CI só valida as imagens, sem permissão para publicar', () => {
    const docker = workflow('docker-ci');

    expect(Object.keys(docker.jobs)).toEqual(['build']);
    expect(docker.permissions).toEqual({ contents: 'read' });
    expect(docker.jobs.build.permissions).toBeUndefined();
  });

  it.each([
    '.github/workflows/deploy.yml',
    'backend/deploy/deploy.sh',
    'scripts/check-release.sh',
  ])('o deploy por SSH foi removido: %s', (path) => {
    expect(existsSync(join(REPO, path))).toBe(false);
  });
});
