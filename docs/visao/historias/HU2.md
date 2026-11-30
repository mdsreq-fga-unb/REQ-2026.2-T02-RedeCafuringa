# HU02 — Cadastrar perfil de produtor

## 1. Identificação

<!-- REQUISITOS_HU_META_AUTO_INICIO -->
| Campo | Informação |
|---|---|
| **ID da História** | HU02 |
| **Requisito Funcional** | [RF02 — Cadastrar perfil de produtor](../requisitos_software.md#71-requisitos-funcionais) |
| **Requisito Não Funcional** | [RNF03](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF04](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF07](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF08](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF11](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF15](../requisitos_software.md#72-requisitos-nao-funcionais) |
| **Regra de Negócio** | [RN01](../requisitos_software.md#73-lista-de-regras-de-negocio), [RN02](../requisitos_software.md#73-lista-de-regras-de-negocio), [RN05](../requisitos_software.md#73-lista-de-regras-de-negocio), [RN07](../requisitos_software.md#73-lista-de-regras-de-negocio), [RN08](../requisitos_software.md#73-lista-de-regras-de-negocio), [RN09](../requisitos_software.md#73-lista-de-regras-de-negocio) |
| **Característica de Produto** | [CP1](../solucao.md#23-caracteristicas-do-produto) |
| **Objetivos Específicos** | [OE2](../solucao.md#22-objetivos-especificos-oe-do-produto) |
| **Prioridade** | Alta |
| **Escopo** | MVP |
| **Iteração** | [Iteração 6](../evidencias/iteracao6.md) |
<!-- REQUISITOS_HU_META_AUTO_FIM -->

---

## 2. História de Usuário

_Como produtor ou responsável por uma iniciativa, quero cadastrar meu perfil de produtor, para divulgar minha produção, meus produtos e minhas experiências._

---

## 3. Critérios de Aceitação

**CA01 — Cadastro com dados válidos**

- **Dado** que estou na tela de cadastro de produtor, **quando** informar os dados obrigatórios válidos, incluindo responsável, CPF, localidade, categorias ofertadas, formas de pagamento, e-mail e senha, **então** o sistema deve permitir a criação do perfil.

**CA02 — Identificação da iniciativa**

- **Dado** que estou preenchendo o cadastro de produtor, **quando** informar o nome da iniciativa ou propriedade, **então** o sistema deve registrar essa informação para identificação e apresentação do perfil na plataforma, quando aplicável.

**CA03 — Identificação jurídica da iniciativa**

- **Dado** que a iniciativa esteja enquadrada como MEI, **quando** realizar o cadastro, **então** o sistema deve permitir informar o CNPJ correspondente, conforme os campos e condições definidos para esse tipo de cadastro.

**CA04 — Validação de campos obrigatórios**

- **Dado** que existam campos obrigatórios vazios ou inválidos, **quando** eu tentar concluir o cadastro, **então** o sistema deve impedir a criação do perfil e informar os campos que precisam ser corrigidos.

**CA05 — Validação de CPF e CNPJ**

- **Dado** que o CPF ou CNPJ informado esteja em formato inválido, **quando** eu tentar concluir o cadastro, **então** o sistema deve impedir a criação do perfil e apresentar uma mensagem indicando a necessidade de correção.

**CA06 — E-mail já cadastrado**

- **Dado** que o e-mail informado já esteja associado a uma conta, **quando** eu tentar realizar o cadastro, **então** o sistema deve impedir o cadastro duplicado e informar o problema.

**CA07 — CPF ou CNPJ já cadastrado**

- **Dado** que o CPF ou CNPJ informado já esteja associado a outro cadastro, **quando** eu tentar concluir o cadastro, **então** o sistema deve impedir a duplicidade, conforme as regras de unicidade definidas para o sistema.

**CA08 — Seleção de categorias ofertadas**

- **Dado** que estou preenchendo o cadastro, **quando** selecionar as categorias correspondentes às atividades da minha iniciativa, **então** o sistema deve registrar essas informações para classificar o perfil e facilitar sua localização pelos consumidores.

**CA09 — Cadastro concluído**

- **Dado** que todos os dados obrigatórios sejam válidos e não existam duplicidades, **quando** o cadastro for concluído, **então** o sistema deve registrar o perfil de produtor e informar que a operação foi realizada com sucesso.

**CA10 — Permissões do perfil**

- **Dado** que o cadastro tenha sido concluído, **quando** o usuário acessar a plataforma com sua conta de produtor, **então** o sistema deve disponibilizar as funcionalidades compatíveis com esse perfil, respeitando as permissões estabelecidas.

---

## 4. Protótipo

![Protótipo HU02](../../img/prototipo/HU2.png)

---

## 5. Atividades Relacionadas

| ID   | Atividade                                   | Descrição                                                                                                                                                                                           |
| ---- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AT01 | Definir os campos do cadastro               | Identificar e disponibilizar os campos necessários ao cadastro: nome da iniciativa, responsável, CPF, CNPJ quando aplicável, localidade, categorias ofertadas, formas de pagamento, e-mail e senha. |
| AT02 | Implementar o formulário de cadastro        | Desenvolver a interface para preenchimento e envio dos dados do produtor ou responsável pela iniciativa.                                                                                            |
| AT03 | Implementar identificação da iniciativa     | Permitir o registro do nome da propriedade, associação, comunidade ou iniciativa, quando houver.                                                                                                    |
| AT04 | Implementar identificação do responsável    | Disponibilizar os campos necessários para identificar a pessoa responsável pelo perfil, incluindo CPF.                                                                                              |
| AT05 | Implementar identificação jurídica          | Permitir o preenchimento do CNPJ quando aplicável, considerando as condições estabelecidas para iniciativas enquadradas como MEI.                                                                   |
| AT06 | Implementar seleção de categorias           | Disponibilizar opções para classificação das categorias de produtos e experiências oferecidas pela iniciativa.                                                                                      |
| AT07 | Registrar localidade e formas de pagamento  | Implementar o preenchimento e armazenamento das informações de localização e das formas de pagamento disponibilizadas pelo produtor.                                                                |
| AT08 | Implementar validação dos campos            | Validar o preenchimento obrigatório, os formatos de CPF, CNPJ e e-mail, além dos critérios definidos para a senha.                                                                                  |
| AT09 | Verificar duplicidade de dados              | Impedir o cadastro quando o e-mail, CPF ou CNPJ já estiver associado a outro cadastro, conforme as regras de unicidade adotadas.                                                                    |
| AT10 | Registrar o perfil de produtor              | Implementar o processamento e armazenamento dos dados válidos, associando a conta ao perfil de produtor.                                                                                            |
| AT11 | Implementar mensagens de retorno            | Informar o usuário sobre erros de preenchimento, duplicidades e conclusão bem-sucedida do cadastro.                                                                                                 |
| AT12 | Aplicar medidas de segurança e privacidade  | Proteger os dados pessoais e impedir a exposição pública de informações cadastrais privadas, como CPF e CNPJ.                                                                                       |
| AT13 | Aplicar permissões do perfil                | Garantir que a conta criada receba as permissões correspondentes ao perfil de produtor.                                                                                                             |
| AT14 | Verificar acessibilidade e responsividade   | Avaliar a navegação por teclado, identificação dos campos, contraste e adaptação do formulário a diferentes telas.                                                                                  |
| AT15 | Tratar interrupções de conexão              | Garantir que os dados já preenchidos não sejam apagados automaticamente durante uma interrupção temporária da conexão, antes de uma nova tentativa de envio.                                        |
| AT16 | Verificar as medidas de proteção de menores | Avaliar as medidas de proteção de dados, privacidade e consentimento aplicáveis ao fluxo de cadastro, conforme as regras definidas para a plataforma.                                               |
| AT17 | Executar testes do cadastro                 | Testar o fluxo com dados válidos, campos obrigatórios vazios ou inválidos, CPF e CNPJ inválidos, e-mail duplicado, documentos duplicados e conclusão bem-sucedida.                                  |
| AT18 | Documentar e revisar a funcionalidade       | Registrar o comportamento implementado, os resultados dos testes e eventuais pendências para revisão pela equipe.                                                                                   |

---

## 6. Checklist do Definition of Ready (DoR)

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

## 7. Checklist do Definition of Done (DoD)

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
| Luccas Rodrigues dos Santos | Backend do cadastro de produtor: DTO, categorias ofertadas, validação de CNPJ e testes | [PR #57](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/57) · [commit 8cab179e](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/8cab179e) · [commit 887f1b5c](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/887f1b5c) · [commit b1231c1a](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/b1231c1a) · [commit 15a328f6](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/15a328f6) | 04/11/2026 |
| Pedro Augusto (macedoPedro20) | Validação de CNPJ (dígitos verificadores) e telefone com DDD, com máscaras | [PR #55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/55) · [commit ebcaaf81](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/ebcaaf81) · [commit 05143e74](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/05143e74) · [commit aa88d326](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/aa88d326) | 01/11/2026 |
| Lucas Gabriel Gomes Aguiar | Frontend do cadastro de produtor: botão de cadastro por perfil e página de sucesso | [PR #55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/55) · [commit 3f342444](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/3f342444) · [commit 90181cad](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/90181cad) | 04/11/2026 |
| Italo Alves | Telefone do produtor na API e cadastro de produtor alinhado ao contrato (multisseleção de categorias e duração) | [PR #58](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/58) · [commit ba4848e7](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/ba4848e7) · [commit bd441b89](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/bd441b89) | 05/11/2026 |
| Lucas Gabriel Gomes Aguiar | Integração e merge na `dev` do PR do cadastro de produtor | [PR #55](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/55) | 05/11/2026 |
| Pedro Luiz (pedroluizfo) | Revisão do PR que integra frontend e backend do cadastro de consumidor e produtor, e merge na `dev` | [PR #57](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/57) (revisão aprovada) | 05/11/2026 |
| Lucas Gabriel Gomes Aguiar | Padronizou os textos curtos de validação e retorno no cadastro de produtor. | [commit aab4e542](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/aab4e542df204489f282719c6d00f5ffd3fb6439) | 28/11/2026 |
| Lucas Gabriel Gomes Aguiar | Adicionou o aceite versionado ao cadastro de produtor e a verificação independente de maioridade pela API. O aceite é persistido com a criação da conta. | [commit 7355e873](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/7355e873154b8b9ad44ea704a59878b5311055d6) | 28/11/2026 |
| Lucas Gabriel Gomes Aguiar | Direcionou a confirmação de cadastro autenticado da produtora a Explorar. O teste de integração verifica o destino e o acesso posterior à Conta pelo menu. | [commit d2572ec2](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/d2572ec226b1d26d31e5bdfed114852105685637) | 29/11/2026 |
