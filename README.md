# REQ-2026.2-T02 — Rede Cafuringa

<p align="center">
  <img 
    src="/docs/img/propaganda.png" 
    alt="Rede Cafuringa" 
    width="750"
    style="border-radius: 15px;"
  >
</p></p>

<p align="center">
  <strong>Rede Cafuringa</strong><br>
  Tecnologia, agricultura familiar e preservação ambiental na APA de Cafuringa.
</p>

---

## Sobre o Projeto

O **Cafuringa** é uma plataforma web desenvolvida para apoiar a **preservação e regeneração ambiental da APA de Cafuringa**, promovendo a agricultura familiar, práticas agroecológicas e o fortalecimento econômico dos produtores locais.

A plataforma busca aproximar **produtores e comunidade**, valorizando a produção local e facilitando a comercialização direta de produtos e serviços.

### Objetivos

- Incentivar a agricultura familiar e práticas agroecológicas;
- Valorizar produtores e produtos da região;
- Facilitar a comercialização direta com a comunidade;
- Contribuir para a preservação ambiental da APA de Cafuringa;
- Fortalecer a economia e as iniciativas locais.

---

## Acesso

| Recurso          | Acesso                                                                                 |
| ---------------- | -------------------------------------------------------------------------------------- |
| **Website**      | [Acessar a aplicação](https://cafuringa-network-pwa.onrender.com/#/explorar)           |
| **Documentação** | [Acessar documentação](https://mdsreq-fga-unb.github.io/REQ-2026.2-T02-RedeCafuringa/) |
| **Repositório**  | [GitHub](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa)               |

Para acessar como admistrador para testes use:
Email: admin_req@gmail.com
Senha: Admin@123

---

## Backend e Infraestrutura

O código da API (NestJS + MongoDB) fica em [`backend/`](backend/).
Para rodar, testar, fazer deploy e operar:

- [`backend/README.md`](backend/README.md) — setup, scripts e deploy.
- [`docs/visao/arquitetura/backend/operacao.md`](docs/visao/arquitetura/backend/operacao.md) — deploy, health, logs, métricas, backup, incidentes.
- [`docs/visao/arquitetura/backend/seguranca.md`](docs/visao/arquitetura/backend/seguranca.md) — reporte, controles, auditoria e riscos residuais.
- [`docs/visao/arquitetura/backend/poc.md`](docs/visao/arquitetura/backend/poc.md) e [`docs/visao/arquitetura/backend/guia-estrutura-e-tdd.md`](docs/visao/arquitetura/backend/guia-estrutura-e-tdd.md) — decisões técnicas e TDD.
- [`app/`](app/README.md) — frontend (PWA); [`docs/visao/arquitetura/frontend/operacao.md`](docs/visao/arquitetura/frontend/operacao.md) — operação, variáveis, imagens e segurança.
- [`docs/visao/arquitetura/contrato_api/contratos.md`](docs/visao/arquitetura/contrato_api/contratos.md) — contrato OpenAPI entre backend e frontend; [`docs/visao/arquitetura/contrato_api/api.md`](docs/visao/arquitetura/contrato_api/api.md) — link para o Swagger UI com a referência dos endpoints.
- [`docs/visao/arquitetura/engenharia/visao-geral.md`](docs/visao/arquitetura/engenharia/visao-geral.md) — CI/CD, imagens e registro de decisões; [`docs/visao/arquitetura/engenharia/contribuindo.md`](docs/visao/arquitetura/engenharia/contribuindo.md) — fluxo de branches e PRs.

---

## Como Começar

Para executar a documentação localmente, instale as dependências do projeto:

```bash
pip install -r requirements.txt
```

Em seguida, execute:

```bash
mkdocs serve
```

A documentação estará disponível em:

```text
http://localhost:8000
```

---

## Ambiente de Desenvolvimento

Pré-requisitos: Git (com Git Bash no Windows), Node (versão do [`.nvmrc`](.nvmrc)) e Docker. Os comandos de rotina ficam em `scripts/dev.sh`:

```bash
./scripts/dev.sh setup     # confere pré-requisitos, instala dependências, cria backend/.env
./scripts/dev.sh up        # mongo + api + app  ->  app em http://localhost:5173, api em http://localhost:3000
./scripts/dev.sh mock on   # app com dados de demonstração (mock off volta para a API real)
./scripts/dev.sh check     # os mesmos passos do CI, antes de abrir o PR
./scripts/dev.sh docs      # documentação em http://localhost:8000
./scripts/dev.sh help      # todos os comandos
```

---

## Padrões de Contribuição

**Branches** — a `dev` aceita commit direto; a `main` só recebe PR vindo da `dev`, com os checks verdes e 1 aprovação. Para um trabalho longo ou arriscado, crie uma branch curta a partir da `dev` (`./scripts/dev.sh branch feat/cadastro-produtor`), no formato `<tipo>/<descricao>`:

```text
docs/atualiza-requisitos
feat/cadastro-produtor
fix/corrige-links
chore: remove imagens descontinuadas
refactor(styles): consolida regras duplicadas
```

```text
<tipo>: <descricao>
```

Tipos: `feat`, `fix`, `docs`, `chore`, `refactor`.

```text
docs: atualiza requisitos da unidade 2
feat: adiciona cadastro de produtor
fix: corrige links das USs
```

---

## Documentação Técnica

- [Como contribuir](visao/arquitetura/engenharia/contribuindo.md): fluxo de branches, commits e checks.
- [Padrão de Pull Request](visao/arquitetura/engenharia/pull-requests.md): modelo único para todos os PRs, com o que preencher em cada seção.
- [Infraestrutura: visão geral](visao/arquitetura/engenharia/visao-geral.md): CI/CD, imagens e registro de decisões.
- [Backend](visao/arquitetura/backend/operacao.md) e [Frontend](visao/arquitetura/frontend/operacao.md): operação.
- [Referência da API](visao/arquitetura/contrato_api/api.md) e [contrato](visao/arquitetura/contrato_api/contratos.md).

---

## Equipe

<table>
  <tr>
    <td align="center"><a href="https://github.com/Beatriz-ge"><img style="border-radius: 50%;" src="https://github.com/Beatriz-ge.png" width="100px;" alt=""/><br/><sub><b>Beatriz Lins</b></sub></a><br/>
    <td align="center"><a href="https://github.com/ItaloSamP"><img style="border-radius: 50%;" src="https://github.com/ItaloSamP.png" width="100px;" alt=""/><br/><sub><b>Ítalo Alves</b></sub></a><br/>
    <td align="center"><a href="https://github.com/lucaszg-g"><img style="border-radius: 50%;" src="https://github.com/lucaszg-g.png" width="100px;" alt=""/><br/><sub><b>Lucas Gabriel</b></sub></a><br/>
    <td align="center"><a href="https://github.com/AgenteL007"><img style="border-radius: 50%;" src="https://github.com/AgenteL007.png" width="100px;" alt=""/><br/><sub><b>Luccas Rodrigues</b></sub></a><br/>
    <td align="center"><a href="https://github.com/Pirata2040"><img style="border-radius: 50%;" src="https://github.com/Pirata2040.png" width="100px;" alt=""/><br/><sub><b>Paulo Filho</b></sub></a><br/>
    <td align="center"><a href="https://github.com/Pedroluizfo"><img style="border-radius: 50%;" src="https://github.com/Pedroluizfo.png" width="100px;" alt=""/><br/><sub><b>Pedro Luiz</b></sub></a><br/>
    <td align="center"><a href="https://github.com/macedoPedro20"><img style="border-radius: 50%;" src="https://github.com/macedoPedro20.png" width="100px;" alt=""/><br/><sub><b>Pedro Macedo</b></sub></a><br/>
  </tr>
</table>

<p align="center">
  <sub>Projeto desenvolvido no contexto da disciplina de Requisitos de Software — UnB/FGA.</sub>
</p>
