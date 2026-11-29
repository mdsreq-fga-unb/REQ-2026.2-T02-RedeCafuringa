# HU03 — Cadastrar usuário administrador

## 1. Identificação
<!-- REQUISITOS_HU_META_AUTO_INICIO -->
| Campo | Informação |
|---|---|
| **ID da História** | HU03 |
| **Requisito Funcional** | [RF03 — Cadastrar usuário administrador](../requisitos_software.md#71-requisitos-funcionais) |
| **Requisito Não Funcional** | [RNF03](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF04](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF07](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF08](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF10](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF11](../requisitos_software.md#72-requisitos-nao-funcionais), [RNF12](../requisitos_software.md#72-requisitos-nao-funcionais) |
| **Regra de Negócio** | [RN01](../requisitos_software.md#73-lista-de-regras-de-negocio), [RN03](../requisitos_software.md#73-lista-de-regras-de-negocio), [RN05](../requisitos_software.md#73-lista-de-regras-de-negocio) |
| **Característica de Produto** | [CP1](../solucao.md#23-caracteristicas-do-produto) |
| **Objetivos Específicos** | [OE2](../solucao.md#22-objetivos-especificos-oe-do-produto) |
| **Prioridade** | Média |
| **Escopo** | MVP |
| **Iteração** | [Iteração 6](../evidencias/iteracao6.md) |
<!-- REQUISITOS_HU_META_AUTO_FIM -->

---

## 2. História de Usuário

*Como responsável pela administração, quero cadastrar usuários administradores, para permitir apoio no gerenciamento da plataforma.*

---

## 3. Critérios de Aceitação

**CA01 — Cadastro com dados válidos**

- **Dado** que estou no fluxo autorizado de cadastro de administrador, **quando** informar um e-mail válido e uma senha que atenda aos critérios estabelecidos, **então** o sistema deve permitir a criação da conta de administrador.

**CA02 — Validação de campos obrigatórios**

- **Dado** que existam campos obrigatórios vazios ou inválidos, **quando** eu tentar concluir o cadastro, **então** o sistema deve impedir a criação da conta e informar os campos que precisam ser corrigidos.

**CA03 — Validação do formato do e-mail**

- **Dado** que o e-mail informado esteja em formato inválido, **quando** eu tentar concluir o cadastro, **então** o sistema deve impedir a operação e apresentar uma mensagem indicando a necessidade de correção.

**CA04 — E-mail já cadastrado**

- **Dado** que o e-mail informado já esteja associado a uma conta existente, **quando** eu tentar cadastrar um novo administrador utilizando esse endereço, **então** o sistema deve impedir a duplicidade e informar o problema.

**CA05 — Cadastro de administrador**

- **Dado** que os dados informados sejam válidos e não exista duplicidade de e-mail, **quando** o cadastro for concluído, **então** o sistema deve registrar a conta com o perfil de administrador.

**CA06 — Permissões administrativas**

- **Dado** que a conta de administrador tenha sido cadastrada, **quando** o usuário acessar a plataforma, **então** o sistema deve disponibilizar as funcionalidades administrativas compatíveis com esse perfil.

**CA07 — Cadastro concluído**

- **Dado** que todos os dados obrigatórios sejam válidos, **quando** o cadastro for concluído, **então** o sistema deve informar que a operação foi realizada com sucesso.

---

## 4. Relação com os Requisitos Não Funcionais

**[RNF03 — Prevenção e Recuperação de Erros](../requisitos_software.md#72-requisitos-nao-funcionais)**

Garante que o responsável consiga identificar e corrigir erros durante o cadastro, como campos obrigatórios vazios, e-mail inválido ou duplicado, por meio de mensagens claras e orientações para correção.

**[RNF04 — Acessibilidade Digital](../requisitos_software.md#72-requisitos-nao-funcionais)**

Permite que responsáveis pela administração com diferentes necessidades de acesso utilizem o formulário de cadastro, incluindo usuários que navegam por teclado ou utilizam tecnologias assistivas.

**[RNF07 — Resiliência à Perda de Conexão](../requisitos_software.md#72-requisitos-nao-funcionais)**

Evita que os dados já preenchidos sejam apagados automaticamente caso ocorra uma interrupção de conexão durante o cadastro, permitindo uma nova tentativa de envio.

**[RNF08 — Controle de Acesso por Perfil](../requisitos_software.md#72-requisitos-nao-funcionais)**

Garante que a conta criada seja identificada como perfil de administrador e receba as permissões correspondentes, impedindo que usuários de outros perfis acessem funcionalidades administrativas.

**[RNF10 — Proteção da Comunicação](../requisitos_software.md#72-requisitos-nao-funcionais)**

Protege os dados transmitidos durante o cadastro, especialmente o e-mail e a senha utilizados na criação da conta administrativa, por meio de comunicação segura.

**[RNF11 — Proteção de Dados Pessoais](../requisitos_software.md#72-requisitos-nao-funcionais)**

Garante que os dados utilizados no cadastro tenham finalidade funcional definida e sejam tratados adequadamente, impedindo a exposição indevida das informações da conta administrativa.

**[RNF12 — Compatibilidade entre Navegadores](../requisitos_software.md#72-requisitos-nao-funcionais)**

Garante que o formulário de cadastro e seu fluxo de conclusão funcionem nos navegadores e ambientes previstos para utilização da plataforma.

---

## 5. Relação com as Regras de Negócio

**[RN01 — Perfis e permissões](../requisitos_software.md#73-lista-de-regras-de-negocio)**

Determina que a conta criada seja identificada como administrador, recebendo as permissões necessárias para executar as funcionalidades administrativas da plataforma.

**[RN03 — Gestão administrativa](../requisitos_software.md#73-lista-de-regras-de-negocio)**

Estabelece que as atividades administrativas sobre usuários, conteúdos e informações institucionais sejam realizadas exclusivamente por administradores, justificando a necessidade de disponibilizar contas específicas para os responsáveis pelo gerenciamento da plataforma.

**[RN05 — Autenticação e recuperação de acesso](../requisitos_software.md#73-lista-de-regras-de-negocio)**

Define que o acesso à conta administrativa deve utilizar e-mail e senha, sendo essas as credenciais registradas durante o cadastro. A recuperação de acesso deve verificar a titularidade antes de permitir a redefinição das credenciais.

---

## 6. Relação com as Características de Produto

**[CP1 — Perfis](../solucao.md#23-caracteristicas-do-produto)**

O cadastro de administradores permite estabelecer os perfis responsáveis pelo gerenciamento da Rede Cafuringa. Dessa forma, possibilita a organização das permissões administrativas e a identificação dos usuários autorizados a realizar atividades de gestão da plataforma.

---

## 7. Relação com os Objetivos Específicos

**[OE2 — Visibilidade e oferta local](../solucao.md#22-objetivos-especificos-oe-do-produto)**

O cadastro de usuários administradores contribui indiretamente para a visibilidade das iniciativas locais, pois permite estruturar os responsáveis pela manutenção e organização das informações disponibilizadas na Rede Cafuringa. Dessa forma, apoia o gerenciamento da plataforma e a continuidade da divulgação dos produtores, produtos e experiências da região.

---

## 8. Protótipo

![Protótipo HU03](../../img/prototipo/HU3.png)

---

## 9. Atividades Relacionadas

| ID | Atividade | Descrição |
|---|---|---|
| AT01 | Definir os campos do cadastro | Identificar e disponibilizar os campos necessários à criação da conta administrativa: e-mail e senha. |
| AT02 | Implementar o formulário de cadastro | Desenvolver a interface para preenchimento e envio dos dados do usuário administrador. |
| AT03 | Implementar validação dos campos | Validar o preenchimento obrigatório, o formato do e-mail e os critérios definidos para a senha. |
| AT04 | Verificar duplicidade de e-mail | Impedir a criação de uma nova conta quando o e-mail informado já estiver associado a outro usuário. |
| AT05 | Registrar a conta administrativa | Implementar o processamento e armazenamento dos dados válidos, associando a conta ao perfil de administrador. |
| AT06 | Aplicar permissões administrativas | Garantir que a conta criada receba as permissões correspondentes ao perfil de administrador. |
| AT07 | Implementar mensagens de retorno | Informar o usuário sobre erros de preenchimento, duplicidades e conclusão bem-sucedida do cadastro. |
| AT08 | Aplicar medidas de segurança e privacidade | Proteger as credenciais utilizadas no cadastro e impedir a exposição indevida dos dados da conta administrativa. |
| AT09 | Verificar acessibilidade e responsividade | Avaliar a navegação por teclado, a identificação dos campos, o contraste e a adaptação do formulário a diferentes telas. |
| AT10 | Tratar interrupções de conexão | Garantir que os dados já preenchidos não sejam apagados automaticamente durante uma interrupção temporária da conexão, antes de uma nova tentativa de envio. |
| AT11 | Executar testes do cadastro | Testar o fluxo com dados válidos, campos vazios ou inválidos, e-mail duplicado e conclusão bem-sucedida. |
| AT12 | Validar compatibilidade entre navegadores | Verificar o funcionamento do cadastro nos navegadores e ambientes definidos no RNF12. |
| AT13 | Documentar e revisar a funcionalidade | Registrar o comportamento implementado, os resultados dos testes e eventuais pendências para revisão pela equipe. |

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
| Italo Alves | Cadastro de administrador por administrador (`POST /users/admins`), administrador inicial no boot e login administrativo real com guarda de rota | [PR #58](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/58) · [commit 7c0f82c9](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/7c0f82c9) · [commit 21827b37](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/21827b37) · [commit 6d8e05a9](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/6d8e05a9) | 05/11/2026 |
| Lucas Gabriel Gomes Aguiar | Frontend do cadastro de administrador (testes TDD, modo de demonstração) e da tela de login administrativo conforme o protótipo | [PR #58](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/58) · [commit cfb86161](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/cfb86161) · [commit 48765f4e](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/48765f4e) · [commit 71684e71](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/71684e71) | 05/11/2026 |
| Pedro Luiz (pedroluizfo) | Ajuste na criação de usuário administrador | [PR #59](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/59) · [commit 81f559c5](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/81f559c5) | 06/11/2026 |
| Pedro Luiz (pedroluizfo) | Revisão do PR do cadastro de administrador, administrador inicial e login administrativo, e merge na `dev` | [PR #58](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/58) (revisão aprovada) | 05/11/2026 |
| Lucas Gabriel Gomes Aguiar | Padronizou as mensagens curtas de validação e retorno do cadastro administrativo. | [commit aab4e542](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/commit/aab4e542df204489f282719c6d00f5ffd3fb6439) | 28/11/2026 |
