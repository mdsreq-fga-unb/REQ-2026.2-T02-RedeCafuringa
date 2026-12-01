import { spawnSync } from 'node:child_process';
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'js-yaml';

/**
 * Pipeline de deploy. Os scripts rodam de verdade, com git real em um
 * repositório temporário; só `docker`, `curl`, `gh` e `flock` são substitutos.
 */
const REPO = fileURLToPath(new URL('../../../', import.meta.url));
const DEPLOY = join(REPO, 'backend/deploy/deploy.sh');
const CHECK_RELEASE = join(REPO, 'scripts/check-release.sh');
// No Windows, "bash" sozinho costuma ser o do WSL; o projeto usa o Git Bash.
const BASH =
  process.platform === 'win32' ? 'C:/Program Files/Git/bin/bash.exe' : 'bash';

const posix = (path: string) => path.replace(/\\/g, '/');

// Cada caso cria repositórios e roda bash; no Windows isso passa dos 5 s padrão
// quando a suíte inteira está em paralelo.
vi.setConfig({ testTimeout: 60_000, hookTimeout: 60_000 });

let root: string;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'deploy-'));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

function write(path: string, content: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

function stub(name: string, body: string): void {
  const path = join(root, 'bin', name);
  write(path, `#!/usr/bin/env bash\n${body}\n`);
  chmodSync(path, 0o755);
}

function git(cwd: string, ...args: string[]): string {
  const result = spawnSync(
    'git',
    ['-c', 'user.name=t', '-c', 'user.email=t@example.com', ...args],
    { cwd, encoding: 'utf8' },
  );
  if (result.status !== 0) throw new Error(result.stderr);
  return result.stdout.trim();
}

function commit(cwd: string, message: string): void {
  git(cwd, 'add', '-A');
  git(cwd, 'commit', '-q', '--allow-empty', '-m', message);
}

/** Origem com v1.0.0 e v1.1.0 na main e v9.9.9 só na dev; devolve o clone. */
function createRepo(): string {
  const origin = join(root, 'origin');
  mkdirSync(origin);
  git(origin, 'init', '-q', '-b', 'main');
  write(join(origin, '.gitignore'), 'backend/deploy/.env\n');
  write(join(origin, 'backend/deploy/docker-compose.prod.yml'), 'v1.0.0\n');
  mkdirSync(join(origin, 'backend/deploy/backup'), { recursive: true });
  copyFileSync(
    join(REPO, 'backend/deploy/backup/backup.sh'),
    join(origin, 'backend/deploy/backup/backup.sh'),
  );
  commit(origin, 'v1.0.0');
  git(origin, 'tag', 'v1.0.0');
  write(join(origin, 'backend/deploy/docker-compose.prod.yml'), 'v1.1.0\n');
  commit(origin, 'v1.1.0');
  git(origin, 'tag', 'v1.1.0');
  git(origin, 'switch', '-q', '-c', 'dev');
  commit(origin, 'só na dev');
  git(origin, 'tag', 'v9.9.9');
  git(origin, 'switch', '-q', 'main');

  const app = join(root, 'app');
  git(root, 'clone', '-q', posix(origin), posix(app));
  return app;
}

function run(
  script: string,
  args: string[],
  env: Record<string, string>,
  cwd = root,
) {
  const result = spawnSync(
    BASH,
    [
      '-c',
      'export PATH="$(cd "$1" && pwd):$PATH"; shift; exec bash "$@"',
      '_',
      posix(join(root, 'bin')),
      posix(script),
      ...args,
    ],
    { cwd, encoding: 'utf8', env: { ...process.env, ...env } },
  );
  return {
    status: result.status,
    output: `${result.stdout}${result.stderr}`,
  };
}

describe('deploy.sh — aplica uma versão no servidor', () => {
  let app: string;

  const envFile = () => join(app, 'backend/deploy/.env');
  const imageTag = () =>
    /^IMAGE_TAG=(.*)$/m.exec(readFileSync(envFile(), 'utf8'))?.[1];
  const composeVersion = () =>
    readFileSync(
      join(app, 'backend/deploy/docker-compose.prod.yml'),
      'utf8',
    ).trim();
  const dockerLog = () =>
    existsSync(join(root, 'docker.log'))
      ? readFileSync(join(root, 'docker.log'), 'utf8')
      : '';
  const backups = () => {
    const dir = join(root, 'backups');
    return existsSync(dir)
      ? readdirSync(dir).filter((f) => f.endsWith('.archive.gz'))
      : [];
  };

  beforeEach(() => {
    app = createRepo();
    git(app, 'checkout', '-q', '--detach', 'v1.0.0');
    write(
      envFile(),
      [
        'IMAGE_TAG=1.0.0',
        'APP_DOMAIN=app.example.test',
        'MAIL_FROM=Plataforma <nao-responda@example.test>',
        'MONGO_ROOT_USER=raiz',
        'MONGO_ROOT_PASSWORD=senha-de-teste',
        '',
      ].join('\n'),
    );
    // RUNNING=1 simula a stack já no ar. FAIL_TAG=<versão> quebra o teste
    // HTTP quando essa versão está ativa; FAIL_ON=<trecho> quebra o docker.
    stub(
      'docker',
      [
        'echo "$*" >> "$STUB_DIR/docker.log"',
        'if [[ -n "${FAIL_ON:-}" && "$*" == *"$FAIL_ON"* ]]; then exit 1; fi',
        'case "$*" in',
        '  *"ps --status running -q"*) [[ "${RUNNING:-1}" == 1 ]] && echo abc ;;',
        '  *mongodump*) echo dados ;;',
        'esac',
        'exit 0',
      ].join('\n'),
    );
    stub(
      'curl',
      [
        'tag=$(grep "^IMAGE_TAG=" "$APP_DIR/backend/deploy/.env" | cut -d= -f2)',
        '[[ "$tag" != "${FAIL_TAG:-}" ]]',
      ].join('\n'),
    );
    stub('flock', 'exit 0');
  });

  const deploy = (args: string[], env: Record<string, string> = {}) =>
    run(DEPLOY, args, {
      APP_DIR: posix(app),
      DEPLOY_BACKUP_DIR: posix(join(root, 'backups')),
      STUB_DIR: posix(root),
      ...env,
    });

  it('faz backup, troca a versão, sincroniza índices e recria o Caddy', () => {
    const result = deploy(['1.1.0']);

    expect(result.output).toContain('deploy ok: 1.1.0');
    expect(result.status).toBe(0);
    expect(imageTag()).toBe('1.1.0');
    expect(composeVersion()).toBe('v1.1.0');
    expect(backups()).toHaveLength(1);
    const log = dockerLog();
    const order = [
      'mongodump',
      ' pull',
      'up -d --wait',
      'dist/database/sync-indexes.cli.js',
    ].map((step) => log.indexOf(step));
    expect(order.every((position) => position >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(log).toContain('--force-recreate --no-deps caddy');
  });

  it('recebe a versão pela chave SSH restrita (SSH_ORIGINAL_COMMAND)', () => {
    const result = deploy([], { SSH_ORIGINAL_COMMAND: '1.1.0' });

    expect(result.status).toBe(0);
    expect(imageTag()).toBe('1.1.0');
  });

  it.each(['', 'latest', 'v1.1.0', '1.1.0; rm -rf /', '$(id)'])(
    'recusa o pedido "%s" sem tocar em nada',
    (request) => {
      const result = deploy([], { SSH_ORIGINAL_COMMAND: request });

      expect(result.status).not.toBe(0);
      expect(result.output).toContain('versão inválida');
      expect(imageTag()).toBe('1.0.0');
      expect(dockerLog()).toBe('');
    },
  );

  it('recusa uma tag que não está na main', () => {
    const result = deploy(['9.9.9']);

    expect(result.status).not.toBe(0);
    expect(result.output).toContain('não está na main');
    expect(imageTag()).toBe('1.0.0');
    expect(dockerLog()).toBe('');
  });

  it('não muda nada se o backup falhar', () => {
    const result = deploy(['1.1.0'], { FAIL_ON: 'mongodump' });

    expect(result.status).not.toBe(0);
    expect(imageTag()).toBe('1.0.0');
    expect(composeVersion()).toBe('v1.0.0');
    expect(dockerLog()).not.toContain('up -d');
  });

  it('para se não conseguir saber o que está no ar, em vez de pular o backup', () => {
    const result = deploy(['1.1.0'], { FAIL_ON: 'ps --status' });

    expect(result.status).not.toBe(0);
    expect(imageTag()).toBe('1.0.0');
    expect(composeVersion()).toBe('v1.0.0');
    expect(dockerLog()).not.toContain('up -d');
  });

  it('não troca os containers se a imagem não baixar', () => {
    const result = deploy(['1.1.0'], { FAIL_ON: ' pull' });

    expect(result.status).not.toBe(0);
    expect(imageTag()).toBe('1.0.0');
    expect(composeVersion()).toBe('v1.0.0');
    expect(dockerLog()).not.toContain('up -d');
  });

  it('volta para a versão anterior se o teste final falhar', () => {
    const result = deploy(['1.1.0'], { FAIL_TAG: '1.1.0' });

    expect(result.status).not.toBe(0);
    expect(result.output).toContain('revertido para 1.0.0');
    expect(imageTag()).toBe('1.0.0');
    expect(composeVersion()).toBe('v1.0.0');
  });

  it('no primeiro deploy não há backup nem versão para voltar', () => {
    const result = deploy(['1.1.0'], { RUNNING: '0', FAIL_TAG: '1.1.0' });

    expect(result.status).not.toBe(0);
    expect(result.output).toContain('sem versão anterior no ar');
    expect(backups()).toHaveLength(0);
  });
});

describe('check-release.sh — só libera versão íntegra', () => {
  const REQUIRED = [
    'docs-build',
    'backend',
    'frontend',
    'e2e-browsers (Chrome, Firefox, Edge)',
    'docker-build (api)',
    'docker-build (app)',
    'actionlint',
    'shellcheck',
  ];
  let app: string;

  const line = (
    name: string,
    conclusion: string,
    at = '2026-01-01T00:00:00Z',
  ) => `${name}\t${at}\t${conclusion}`;
  const green = () => REQUIRED.map((name) => line(name, 'success'));

  beforeEach(() => {
    app = createRepo();
    stub('gh', 'cat "$STUB_DIR/checks.tsv"');
    stub(
      'docker',
      'if [[ -n "${FAIL_ON:-}" && "$*" == *"$FAIL_ON"* ]]; then exit 1; fi',
    );
  });

  const check = (
    version: string,
    checks: string[],
    env: Record<string, string> = {},
  ) => {
    write(join(root, 'checks.tsv'), `${checks.join('\n')}\n`);
    return run(
      CHECK_RELEASE,
      [version],
      { GITHUB_REPOSITORY: 'org/repo', STUB_DIR: posix(root), ...env },
      app,
    );
  };

  it('aprova tag da main com CI verde e as duas imagens', () => {
    const result = check('1.1.0', green());

    expect(result.output).toContain('release 1.1.0 liberada');
    expect(result.status).toBe(0);
  });

  it('reprova versão mal formada ou tag inexistente', () => {
    expect(check('latest', green()).status).not.toBe(0);
    expect(check('2.0.0', green()).output).toContain('não existe');
  });

  it('reprova tag que não está na main', () => {
    const result = check('9.9.9', green());

    expect(result.status).not.toBe(0);
    expect(result.output).toContain('não está na main');
  });

  it.each(REQUIRED)('reprova quando falta o check %s', (missing) => {
    const result = check(
      '1.1.0',
      green().filter((entry) => !entry.startsWith(`${missing}\t`)),
    );

    expect(result.status).not.toBe(0);
    expect(result.output).toContain(missing);
  });

  it('vale a execução mais recente de cada check', () => {
    const rerunFailed = [
      ...green(),
      line('backend', 'failure', '2026-01-02T00:00:00Z'),
    ];
    const rerunFixed = [
      ...green().filter((entry) => !entry.startsWith('backend\t')),
      line('backend', 'failure'),
      line('backend', 'success', '2026-01-02T00:00:00Z'),
    ];

    expect(check('1.1.0', rerunFailed).status).not.toBe(0);
    expect(check('1.1.0', rerunFixed).status).toBe(0);
  });

  it('reprova quando uma imagem da versão não foi publicada', () => {
    const result = check('1.1.0', green(), {
      FAIL_ON: 'rede-cafuringa-app:1.1.0',
    });

    expect(result.status).not.toBe(0);
    expect(result.output).toContain('rede-cafuringa-app:1.1.0');
  });
});

type Workflow = {
  on: Record<
    string,
    { branches?: string[]; paths?: string[]; inputs?: object } | null
  >;
  concurrency?: { group: string; 'cancel-in-progress': unknown };
  jobs: Record<
    string,
    {
      if?: string;
      needs?: string | string[];
      environment?: { name: string } | string;
      steps: { run?: string; uses?: string }[];
    }
  >;
};

const workflow = (name: string) =>
  load(
    readFileSync(join(REPO, `.github/workflows/${name}.yml`), 'utf8'),
  ) as Workflow;

describe('workflows — integridade das branches', () => {
  it('o site de documentação é publicado somente pela main', () => {
    const condition = workflow('ci').jobs.deploy.if ?? '';

    expect(condition).toContain("github.ref == 'refs/heads/main'");
    expect(condition).not.toContain('refs/heads/dev');
  });

  it.each([
    'ci',
    'backend-ci',
    'frontend-ci',
    'docker-ci',
    'actionlint',
    'shellcheck',
  ])('%s roda em todo push na dev e na main, sem filtro de pasta', (name) => {
    const push = workflow(name).on.push;

    expect(push?.branches).toEqual(['dev', 'main']);
    expect(push?.paths).toBeUndefined();
  });
});

describe('workflows — deploy de produção', () => {
  const deploy = () => workflow('deploy');

  it('só começa por ação manual, informando a versão', () => {
    expect(Object.keys(deploy().on)).toEqual(['workflow_dispatch']);
    expect(deploy().on.workflow_dispatch?.inputs).toHaveProperty('version');
  });

  it('roda a partir da main, para a dev não alcançar os segredos', () => {
    expect(deploy().jobs.preflight.if).toBe("github.ref == 'refs/heads/main'");
  });

  it('confere a release antes e usa o ambiente protegido "production"', () => {
    const { preflight, deploy: job } = deploy().jobs;

    expect(preflight.steps.map((s) => s.run ?? '').join('\n')).toContain(
      'scripts/check-release.sh',
    );
    expect(job.needs).toBe('preflight');
    expect(job.environment).toMatchObject({ name: 'production' });
  });

  it('faz um deploy por vez, sem cancelar o que está em andamento', () => {
    expect(deploy().concurrency).toEqual({
      group: 'deploy-production',
      'cancel-in-progress': false,
    });
  });

  it('não interpola entradas ou segredos dentro dos comandos de shell', () => {
    const commands = Object.values(deploy().jobs)
      .flatMap((job) => job.steps.map((s) => s.run ?? ''))
      .join('\n');

    expect(commands).not.toContain('${{');
    expect(commands).toContain('StrictHostKeyChecking=yes');
  });
});
