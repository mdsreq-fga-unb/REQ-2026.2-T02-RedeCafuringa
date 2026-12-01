# Infraestrutura: visão geral

## 1. Estrutura do repositório

A estrutura principal do repositório está organizada da seguinte forma:

```text
backend/        API NestJS + MongoDB (Dockerfile, compose de desenvolvimento e deploy/ de produção)
app/            Frontend React + Vite (PWA), Dockerfile e nginx
shared/         Contrato OpenAPI gerado a partir do backend (openapi.json)
scripts/        dev.sh (comandos de rotina), smoke test da imagem e hook do MkDocs que publica o Swagger UI
docs/           Documentação do projeto (MkDocs)
.github/        Workflows de CI/CD
compose.yaml    Ambiente local completo: MongoDB + API + app
```

### 1.1. Branches permanentes

O repositório mantém três branches permanentes:

- `main`: branch principal;
- `dev`: branch de trabalho (tronco), com commit direto;
- `gh-pages`: branch que armazena o site gerado.

As demais branches são criadas para atividades específicas e devem ser curtas, sendo encerradas após o merge.

---

## 2. Esteiras de CI/CD

Os workflows de CI/CD automatizam a validação, construção e publicação dos componentes do projeto.

| Workflow | Jobs | Em PR (`dev`/`main`) | Em push na `main` |
|---|---|---|---|
| `ci.yml` (docs) | `docs-build`, `docs-deploy` | Build | Build e **publicação no GitHub Pages** |
| `backend-ci.yml` | `backend` | Sim | Sim |
| `frontend-ci.yml` | `frontend`, `e2e-browsers`, `e2e-performance` (informativo) | Sim | Sim |
| `docker-ci.yml` | `docker-build` | Build, scan e smoke test | O mesmo; nada é publicado |
| `actionlint.yml`, `shellcheck.yml` | `actionlint`, `shellcheck` | Sim | Sim |

### 2.1. Regras gerais dos workflows

- Os workflows de verificação rodam em **todos os pull requests** para `dev` e `main` e em todo push na `main`, sem filtros por pastas. Assim nenhum check obrigatório fica sem executar.
- Não rodam no push para a `dev`: com um PR aberto, isso executaria tudo duas vezes. Sem PR aberto, um commit na `dev` fica sem CI.
- Todas as GitHub Actions são fixadas por SHA de commit.
- As permissões seguem o princípio do menor privilégio:
  - `contents: read` como permissão padrão;
  - `pages` e `id-token` somente na publicação da documentação.

---

## 3. Imagens Docker e produção

O CI constrói as imagens da API e do app para validar os `Dockerfile`, procurar vulnerabilidades (Trivy) e testar a imagem do app. **Nada é publicado.** A produção roda no Render, que faz o build direto do repositório (veja [operação](../backend/operacao.md#producao-no-render)).

As imagens publicadas antes no GitHub Container Registry (até a versão `1.0.0`, além das tags das branches) **não são mais atualizadas**.

---

## 4. Proteção do repositório

Cada branch permanente tem o seu ruleset:

| Regra | `main` | `dev` |
|---|---|---|
| Alteração somente por pull request | Sim | Não (commit direto liberado) |
| Aprovação de revisor | 1 | — |
| 7 checks obrigatórios verdes | Sim | Não (o CI roda no pull request) |
| Force-push bloqueado | Sim | Sim |
| Exclusão bloqueada | Sim | Sim |

Os 7 checks obrigatórios são `docs-build`, `backend`, `frontend`, `docker-build (api)`, `docker-build (app)`, `actionlint` e `shellcheck`. Não há exceção para administradores nem exigência de a branch estar atualizada com a base.

> **Não remova o bloqueio de exclusão da `dev`.** O repositório apaga automaticamente a branch de origem depois do merge de um PR; sem o bloqueio, o merge de `dev` em `main` apagaria a `dev`.

O GitHub Actions utiliza `read` como permissão padrão.

---

## 5. Registro de decisões

A tabela a seguir registra as principais decisões de infraestrutura, seus motivos e os locais relacionados no repositório.

| Decisão | Motivo | Onde |
|---|---|---|
| Merge commit, sem squash | Preserva os commits e a autoria da equipe. | [Como contribuir](contribuindo.md) |
| Histórico do backend reescrito somente nos 2 commits que continham `.venv-preview` (88 MB) | O ambiente virtual foi versionado por engano. A recriação somente dos commits afetados preservou os outros 246 commits, seus SHAs e assinaturas. | Histórico da branch `dev` |
| Contrato OpenAPI gerado a partir do código, com verificações de drift no CI | Evita divergências silenciosas entre frontend e backend. | [Contrato da API](../contrato_api/contratos.md) |
| Lint específico por app (oxlint no backend e ESLint no frontend) | Cada aplicação já possuía sua configuração. A migração não traria ganhos relevantes. | `backend/`, `app/` |
| Trivy utilizado como imagem fixada por digest, e não como action | Evita o risco de utilizar tags mutáveis de actions de terceiros na cadeia de suprimentos. | `docker-ci.yml` |
| Imagem-base do nginx `1.30-alpine-slim` | A versão `1.29-alpine` apresentava CVEs HIGH/CRITICAL com correção disponível. A versão slim não apresentava vulnerabilidades identificadas na análise e é aproximadamente 3 vezes menor. | `app/Dockerfile` |
| CSP gerada durante o build da imagem | A origem da API só é conhecida no momento do build, e o nginx é executado com `read_only`. | `app/nginx/csp.ts` |
| Cache offline restrito a GET público | Por requisitos de LGPD, respostas autenticadas não devem permanecer no dispositivo após o logout. | `app/src/pwa/runtime-caching.ts` |
| Token de cor `--orange-text` | O laranja original da marca apresenta contraste de 2,2:1 como texto. O tom escuro mantém o matiz e atende ao WCAG AA. | `app/src/App.css` |
| Variável de ambiente ausente é aceita, mas variável inválida não | O app pode ser construído antes de a API estar publicada. | `app/src/shared/config/env.ts` |
| Login falso (`VITE_USE_MOCK_AUTH`) restrito ao desenvolvimento | O login real já foi integrado, mas o login falso permanece disponível para demonstrações. | `compose.yaml`, `app/.env.example` |

---

## 6. Fora de escopo (por enquanto)

As seguintes atividades ainda não foram implementadas:

- Deploy em VPS com o compose de produção (descrito em [operação e infraestrutura](../backend/operacao.md), nunca executado num servidor);
- Lighthouse;
- Detecção automática de breaking changes por meio do `oasdiff`.