# HU04 — Consultar usuários cadastrados

## 1. Identificação
<!-- REQUISITOS_HU_META_AUTO_INICIO -->
| Campo | Informação |
|---|---|
| **ID da História** | HU04 |
| **Requisito Funcional** | [RF04 — Consultar usuários cadastrados](../requisitos_software.md#71-requisitos-funcionais) |
| **Requisito Não Funcional** | [RNF03](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF04](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF05](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF08](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF11](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF12](../requisitos_software.md#72-requisitos-nao-funcionais) |
| **Regra de Negócio** | [RN01](../requisitos_software.md#73-lista-de-regras-de-negocio), [RN03](../requisitos_software.md#73-lista-de-regras-de-negocio) |
| **Característica de Produto** | [CP1](../solucao.md#23-caracteristicas-do-produto) |
| **Objetivos Específicos** | [OE2](../solucao.md#22-objetivos-especificos-oe-do-produto) |
| **Prioridade** | Média |
| **Escopo** | MVP |
| **Iteração** | [Iteração 6](../evidencias/iteracao6.md) |
<!-- REQUISITOS_HU_META_AUTO_FIM -->

---

## 2. História de Usuário

*Como administrador, quero consultar os usuários cadastrados, para acompanhar e administrar os perfis existentes.*

---

## 3. Critérios de Aceitação

**CA01 — Acesso à consulta de usuários**

- **Dado** que estou autenticado na plataforma com um perfil de administrador, **quando** acessar a funcionalidade de gerenciamento de usuários, **então** o sistema deve disponibilizar a consulta dos usuários cadastrados.

**CA02 — Visualização de consumidores**

- **Dado** que existam consumidores cadastrados na plataforma, **quando** acessar a consulta de usuários, **então** o sistema deve apresentar os registros correspondentes aos perfis de consumidores.

**CA03 — Visualização de produtores**

- **Dado** que existam produtores cadastrados na plataforma, **quando** acessar a consulta de usuários, **então** o sistema deve apresentar os registros correspondentes aos perfis de produtores.

**CA04 — Visualização de administradores**

- **Dado** que existam outros administradores cadastrados na plataforma, **quando** acessar a consulta de usuários, **então** o sistema deve apresentar os registros correspondentes aos perfis administrativos.

**CA05 — Identificação do tipo de perfil**

- **Dado** que existam usuários de diferentes categorias cadastrados, **quando** consultar os registros, **então** o sistema deve permitir identificar o tipo de perfil correspondente a cada usuário.

**CA06 — Proteção das credenciais**

- **Dado** que estou consultando os usuários cadastrados, **quando** visualizar as informações dos registros, **então** o sistema não deve disponibilizar as senhas dos usuários.

**CA07 — Restrição de acesso**

- **Dado** que estou autenticado com um perfil de consumidor ou produtor, **quando** tentar acessar a funcionalidade de consulta de usuários, **então** o sistema deve impedir o acesso à funcionalidade administrativa.

**CA08 — Consulta sem registros**

- **Dado** que não existam usuários cadastrados ou que não existam registros disponíveis para apresentação, **quando** acessar a funcionalidade, **então** o sistema deve informar que não há usuários para exibir.

**CA09 — Consulta concluída**

- **Dado** que existam usuários cadastrados e que o administrador possua autorização para realizar a consulta, **quando** acessar a funcionalidade, **então** o sistema deve apresentar os registros disponíveis de forma organizada.

---

## 4. Relação com os Requisitos Não Funcionais

**[RNF03 — Prevenção e Recuperação de Erros](../requisitos_software.md#72-requisitos-nao-funcionais)**

Garante que o administrador receba mensagens claras caso ocorra alguma falha durante a consulta, como indisponibilidade dos registros ou problemas no carregamento das informações.

**[RNF04 — Acessibilidade Digital](../requisitos_software.md#72-requisitos-nao-funcionais)**

Permite que administradores com diferentes necessidades de acesso utilizem a interface de consulta, incluindo navegação por teclado, identificação adequada dos elementos e utilização de tecnologias assistivas.

**[RNF05 — Responsividade da Interface](../requisitos_software.md#72-requisitos-nao-funcionais)**

Garante que a interface de consulta dos usuários se adapte a diferentes tamanhos de tela, permitindo a visualização organizada dos registros em computadores e dispositivos móveis.

**[RNF08 — Controle de Acesso por Perfil](../requisitos_software.md#72-requisitos-nao-funcionais)**

Garante que somente usuários com perfil de administrador possam acessar a funcionalidade de consulta de todos os usuários cadastrados, impedindo o acesso por consumidores e produtores.

**[RNF11 — Proteção de Dados Pessoais](../requisitos_software.md#72-requisitos-nao-funcionais)**

Garante que as informações pessoais consultadas sejam tratadas conforme suas finalidades e permissões, impedindo a exposição de dados privados e, especialmente, de credenciais como senhas.

**[RNF12 — Compatibilidade entre Navegadores](../requisitos_software.md#72-requisitos-nao-funcionais)**

Garante que a funcionalidade de consulta e apresentação dos registros seja executada corretamente nos navegadores e ambientes previstos para utilização da plataforma.

---

## 5. Relação com as Regras de Negócio

**[RN01 — Perfis e permissões](../requisitos_software.md#73-lista-de-regras-de-negocio)**

Determina que a consulta de usuários seja disponibilizada exclusivamente ao perfil de administrador, respeitando as permissões estabelecidas para cada categoria de usuário.

**[RN03 — Gestão administrativa](../requisitos_software.md#73-lista-de-regras-de-negocio)**

Estabelece que consultas e intervenções administrativas sobre usuários sejam de responsabilidade exclusiva dos administradores. Dessa forma, a funcionalidade permite acompanhar os consumidores, produtores e demais administradores cadastrados na plataforma.

---

## 6. Relação com as Características de Produto

**[CP1 — Perfis](../solucao.md#23-caracteristicas-do-produto)**

A consulta de usuários permite que os administradores acompanhem os diferentes perfis existentes na Rede Cafuringa, incluindo consumidores, produtores e outros administradores. Dessa forma, contribui para a organização e o gerenciamento dos usuários cadastrados, mantendo a identificação das categorias de acesso à plataforma.

---

## 7. Relação com os Objetivos Específicos

**[OE2 — Visibilidade e oferta local](../solucao.md#22-objetivos-especificos-oe-do-produto)**

A consulta de usuários contribui indiretamente para a visibilidade das iniciativas locais ao permitir que a administração acompanhe os produtores cadastrados e a composição da base de usuários da Rede Cafuringa. Dessa forma, apoia o gerenciamento das informações necessárias à divulgação e à conexão entre produtores, consumidores e visitantes.

---

## 8. Protótipo

![Protótipo HU04](../../img/prototipo/HU4.png)

---

## 9. Atividades Relacionadas

| ID | Atividade | Descrição |
|---|---|---|
| AT01 | Definir as informações exibidas | Identificar quais informações dos usuários devem ser apresentadas durante a consulta, considerando os diferentes tipos de perfil e as restrições de privacidade. |
| AT02 | Desenvolver a interface de consulta | Implementar a interface destinada à apresentação dos usuários cadastrados na plataforma. |
| AT03 | Implementar recuperação dos registros | Desenvolver a funcionalidade responsável por recuperar os registros de consumidores, produtores e administradores cadastrados. |
| AT04 | Identificar os tipos de perfil | Implementar a identificação e apresentação da categoria correspondente a cada usuário consultado. |
| AT05 | Implementar controle de acesso | Garantir que somente usuários autenticados com perfil de administrador possam acessar a funcionalidade. |
| AT06 | Aplicar medidas de segurança e privacidade | Impedir a exposição de senhas e proteger as informações pessoais dos usuários durante a consulta. |
| AT07 | Implementar mensagens de retorno | Apresentar mensagens informativas para situações de consulta sem registros disponíveis ou ocorrência de falhas no carregamento. |
| AT08 | Verificar acessibilidade e responsividade | Avaliar a navegação por teclado, a identificação dos elementos e a adaptação da interface a diferentes tamanhos de tela. |
| AT09 | Executar testes de consulta | Testar a apresentação dos registros de consumidores, produtores e administradores, verificando também a ausência de senhas nas informações exibidas. |
| AT10 | Executar testes de autorização | Verificar se consumidores e produtores são impedidos de acessar a funcionalidade administrativa. |
| AT11 | Validar compatibilidade entre navegadores | Verificar o funcionamento da consulta nos navegadores e ambientes definidos no RNF12. |
| AT12 | Documentar e revisar a funcionalidade | Registrar o comportamento implementado, os resultados dos testes e eventuais pendências para revisão pela equipe. |

---

## 10. Checklist do Definition of Ready (DoR)

Marque os itens conforme a história atender a cada condição.

- [x] A HU possui definição clara e informação necessária para ser trabalhada?
- [x] O requisito está representado por uma história de usuário?
- [x] A HU está rastreada aos requisitos de origem?
- [x] A HU faz parte do escopo do MVP?
- [x] A HU está coberta por critérios de aceite?
- [x] Os RNFs e as restrições legais aplicáveis estão identificados?
- [x] A HU está mapeada para uma interface, quando necessário?
- [x] A HU cabe em uma iteração?
- [x] As dependências estão mapeadas?
- [x] Os responsáveis estão definidos?
- [x] O requisito está implementado no protótipo e validado?

---

## 11. Checklist do Definition of Done (DoD)

Marque os itens após a verificação da entrega.

- [x] Entrega um incremento do produto?
- [x] Contempla os critérios de aceite estabelecidos?
- [x] O desenvolvimento foi concluído integralmente?
- [x] Os testes foram executados e aprovados?
- [x] Está aderente aos padrões de codificação?
- [x] A funcionalidade foi revisada pela equipe?
- [x] Mantém os índices de performance do produto?
- [x] Atende aos requisitos de acessibilidade e responsividade?
- [x] Preserva a segurança e a privacidade dos dados?
- [x] Trata os erros do usuário?
- [x] Está livre de defeitos críticos?
- [x] Está documentado?

---

## Evidências

Registre abaixo **uma linha por contribuição**. Cada integrante deve informar o que realizou e inserir um link verificável para a evidência (por exemplo: **Pull Request, commit, resultado de teste, imagem ou vídeo**). Não registre atividades como concluídas sem comprovação.

| Integrante | Atividade realizada | Evidência (link ou arquivo) | Data |
|---|---|---|---|
| Pedro Luiz (pedroluizfo) | Backend da consulta de usuários: filtros, DTOs, service, rotas `GET /users` e `GET /users/:id` e testes e2e | [PR #59](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/59) · [commit 0c0fc703](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/0c0fc703) · [commit 592ac6d5](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/592ac6d5) · [commit 7353aea8](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/7353aea8) · [commit fda60b5f](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/fda60b5f) | 05/11/2026 |
| Lucas Gabriel Gomes Aguiar | Frontend da consulta administrativa de usuários com testes TDD e acesso restrito ao login administrativo | [PR #59](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/59) · [commit 10cdd746](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/10cdd746) · [commit 5c725043](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/5c725043) · [commit 5b6ee0c0](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/5b6ee0c0) | 06/11/2026 |
| Pedro Luiz (pedroluizfo) | Revisão do PR da consulta de usuários e merge na `dev` | [PR #59](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/59) (revisão aprovada) | 07/11/2026 |
| Lucas Gabriel Gomes Aguiar | Padronizou os avisos e estados vazios da consulta administrativa de usuários. | [commit aab4e542](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/aab4e542df204489f282719c6d00f5ffd3fb6439) | 28/11/2026 |
