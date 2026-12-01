# Como contribuir

## 1. Fluxo de contribuição

A branch `dev` é o tronco de trabalho e aceita **commit e push diretos**. A branch `main` é a versão íntegra: só recebe alterações por **pull request** vindo da `dev`.

```text
commit na dev  →  sem CI até existir um PR aberto
PR dev → main  →  checks (7 obrigatórios) + 1 aprovação
merge na main  →  site da documentação + atualização automática no Render
```

### 1.1. Trabalhando na `dev`

```bash
git switch dev
git pull --rebase                 # traz o trabalho da equipe antes de começar
# ... desenvolva e faça os commits ...
./scripts/dev.sh check            # as mesmas verificações do CI
git pull --rebase && git push
```

O CI **não roda** no push para a `dev`: ele roda no pull request e, depois do merge, na `main`. Antes de enviar, rode `./scripts/dev.sh check`. Com o PR da `dev` aberto, cada novo push passa pelos checks. Se quebrar, corrija ou reverta (`git revert`) antes de qualquer outra coisa. Force-push e exclusão da `dev` continuam bloqueados.

Para um trabalho longo ou arriscado, uma branch curta continua valendo (`./scripts/dev.sh branch feat/cadastro-produtor`), com merge ou PR para a `dev`.

### 1.2. Regras dos commits

1. **Commits pequenos e atômicos.** Cada commit trata de um único assunto. Adicione os arquivos explicitamente, evitando comandos genéricos como `git add -A`.
2. **Conventional Commits, em português:**

   ```text
   <tipo>(escopo): descrição
   ```

   Tipos permitidos: `feat` (nova funcionalidade), `fix` (correção), `docs` (documentação), `chore` (manutenção), `refactor` (refatoração), `test` (testes), `ci` (integração contínua), `style` (estilo) e `perf` (desempenho).

### 1.3. Levando a `dev` para a `main`

1. **Abra um PR da `dev` para a `main`**, com o título no padrão dos commits e a descrição preenchida conforme o [Padrão de Pull Request](pull-requests.md): o que mudou e por quê, critérios de aceitação, como foi verificado, guia de teste manual, riscos e o que ficou de fora.
2. **Aguarde os 7 checks obrigatórios e 1 aprovação.** O GitHub bloqueia o merge sem eles.
3. **Integre com merge commit**, preservando os commits individuais e a autoria da equipe. A `dev` não é apagada.

A `main` não recebe commits que não vieram da `dev`. Assim, não é preciso trazê-la de volta depois de cada merge.

### 1.4. Publicando em produção

O merge na `main` publica: o Render faz o build direto do repositório e atualiza o ambiente. Não há workflow de deploy. Depois do merge, acompanhe o deploy no painel do Render e confira o site, conforme [Operação: produção no Render](../backend/operacao.md#producao-no-render).

---

## 2. Checks do PR

Os pull requests para a `main` (obrigatório) e para a `dev` (opcional), e todo push nessas duas branches, passam pelas seguintes verificações:

| Check | O que executa |
|---|---|
| `docs-build` | Build da documentação com `mkdocs build`. |
| `backend` | Lint, formatação, verificação de tipos, build, validação do contrato OpenAPI e da referência da API, auditoria de dependências, testes, testes E2E, build da imagem e Hadolint. |
| `frontend` | Validação dos tipos do contrato, lint, formatação, verificação de tipos, build, testes com cobertura mínima e auditoria de dependências. |
| `docker-build (api)` e `docker-build (app)` | Build das imagens, análise Trivy para vulnerabilidades HIGH/CRITICAL e smoke test do app. |
| `actionlint` e `shellcheck` | Validação dos workflows do GitHub Actions e dos scripts shell. |

### 2.1. Atualização do contrato da API

Sempre que um endpoint for alterado, execute:

```bash
./scripts/dev.sh contract
```

Faça commit dos arquivos gerados junto com as alterações. O CI reprova o PR caso os arquivos do contrato estejam ausentes ou desatualizados.

Consulte os detalhes em [Contrato da API](../contrato_api/contratos.md).

---

## 3. Regras de qualidade

Todo código enviado ao repositório deve respeitar as seguintes regras:

- **Segredos:** nenhum segredo deve ser versionado. Variáveis com prefixo `VITE_` são públicas. O arquivo `.env` real nunca deve ser enviado ao repositório; somente o `.env.example` deve ser versionado.
- **Testes:** todo código novo deve vir acompanhado de testes. A cobertura do frontend possui um percentual mínimo por métrica, que não deve ser reduzido para permitir a aprovação de um PR.
- **Acessibilidade:** a interface deve atender ao padrão WCAG 2.1 AA. Utilize os tokens de cor definidos no app:
  - `--orange-text` para textos em laranja;
  - `--ink` sobre fundos laranja ou verdes.
- **Proteção de dados pessoais (LGPD):**
  - Respostas da API nunca devem retornar hashes de senha nem CPF completo.
  - O cache offline nunca deve armazenar respostas autenticadas.
- **Scripts:** scripts Bash devem passar no `shellcheck` e funcionar no Git Bash do Windows.

---

## 4. Ambiente local

As instruções para configurar e utilizar o ambiente de desenvolvimento estão documentadas nas seguintes páginas:

- [Frontend: operação](../frontend/operacao.md) — primeiros passos, variáveis de ambiente e problemas comuns do frontend.
- [Backend: operação](../backend/operacao.md) — configuração, execução e operação do backend.