<span class="version-badge">Unidade 02</span>

## 8.1 Definition of Ready (DoR)

O DoR é um acordo entre a equipe Bytelab e o cliente, que atua como Dono do Produto, indicando quando uma História de Usuário (*"User Story"*) está preparada para ser puxada para uma iteração da fase de Construção do AUP. Trata-se de um critério de verificação: se algum dos itens abaixo não for atendido, a US retorna para refinamento e não é comprometida na iteração. Os itens verificados para determinar se uma US está *"Ready"* são:

* **A HU possui definição clara e informação necessária para ser trabalhada?** 

A HU deve ter detalhes suficientes para que a equipe entenda o que precisa ser feito, sem ambiguidades e sem dúvidas em aberto. Quando necessário, o esclarecimento com o cliente deve ter sido obtido e registrado.

* **O requisito está representado por uma história de usuário?** 

O requisito deve estar descrito no formato *"Como [ator], eu quero [ação] para que [valor]"*, com ator, objetivo e valor de negócio claros.

* **A HU está rastreada aos requisitos de origem?** 

A HU deve estar vinculada ao requisitos funcionais que a originou e à característica do produto correspondente.

* **A HU faz parte do escopo do MVP?** 

A HU deve compor os requisitos aprovados para o MVP ou ter sido formalmente repriorizada com o cliente.

* **A HU está coberta por critérios de aceite?** 

Critérios de aceitação objetivos e verificáveis devem estar presentes.

* **Os RNFs e as restrições legais aplicáveis estão identificados?** 

Os requisitos não funcionais que restringem a HU deve estar registrado.

* **A HU está mapeada para uma interface (quando necessário)?** 

Se a HU envolve interface, as telas e fluxos devem estar representados no protótipo navegável e revisados pela equipe.

* **A HU cabe em uma iteração?** 

A HU deve ter esforço técnico estimado na escala de 1 a 4 e ser pequena o suficiente para ser concluída dentro de uma única iteração. Itens com esforço 4 (Muito Alto) devem ser divididos antes de entrar em desenvolvimento.

* **As dependências estão mapeadas?** 

Dependências técnicas e funcionais com outras US devem estar identificadas e resolvidas ou planejadas na mesma iteração (ex.: autenticação antes da pré-reserva).

* **Os responsáveis estão definidos?** 

A US deve possuir ao menos um responsável pela implementação e um revisor designados no GitHub Projects.

* **O requisito está implementado no protótipo e validado?** 

Os requisitos devem ser sempre inseridos e adequados aos protóptipos e devem ser validados com o cliente após sua inclusão.

### Checklist do DoR

| Check | Pergunta |
| :---: | :--- |
| ☐ | A HU possui definição clara e informação necessária para ser trabalhada? |
| ☐ | O requisito está representado por uma história de usuário? |
| ☐ | A HU está rastreada aos requisitos de origem? |
| ☐ | A HU faz parte do escopo do MVP? |
| ☐ | A HU está coberta por critérios de aceite? |
| ☐ | Os RNFs e as restrições legais aplicáveis estão identificados? |
| ☐ | A HU está mapeada para uma interface (quando necessário)? |
| ☐ | A HU cabe em uma iteração? |
| ☐ | As dependências estão mapeadas? |
| ☐ | Os responsáveis estão definidos? |
| ☐ | O requisito está implementado no protótipo e validado? |

---

### Auditoria de prontidão — Issue #95

Os checklists nas fichas mostram o **estado declarado** das histórias. Um item marcado não registra automaticamente **quando** foi verificado, **quem** autorizou a entrada na iteração ou se uma exceção foi aceita.

| História | Situação documental | Pendência para comprovação histórica |
|---|---|---|
| [HU24](historias/HU24.md) | Responsáveis e protótipo estão informados e o checklist vigente está marcado. | Identificar, se disponível, revisão do protótipo e decisão de prontidão **antes** do início da Iteração 8. |
| [HU39](historias/HU39.md) | O cadastro central identifica responsáveis e existe implementação documentada no PR #77. | Relacionar a decisão de prontidão prévia ao trabalho com a autorização de contato e o fluxo de autenticação posteriormente refinados. |
| [HU44](historias/HU44.md) | A matriz vigente atribui **ES = 4**, enquanto o acordo de DoR pede divisão de histórias com esse esforço. | A equipe confirma autorização prévia para desenvolvimento e conferência do checklist. Recuperar o registro específico que identifique se houve divisão da história ou exceção ao ES = 4, com data e responsável. |

Sem esses registros, a conclusão técnica posterior pode ser demonstrada pelos PRs, mas a aderência histórica ao **gate de entrada do DoR** permanece não comprovada. Mudanças de escopo, esforço ou responsável devem ocorrer na [fonte única de HUs](../organizacao_atualizacao/atualizacao.md#fonte-unica-de-metadados-e-atualizacao-automatica), após decisão documentada.

---

## 8.2 Definition of Done (DoD)

O DoD é um acordo que demonstra a qualidade da HU produzida, indicando que *"Done"* comprova que o trabalho realizado está em conformidade com o que foi especificado. Assim como o DoR, trata-se de um critério de verificação, aplicado nas iterações da fase de Construção. Se uma HU não atende ao *"Done"*, ela não deve ser liberada nem apresentada ao cliente na demonstração do incremento. Os itens verificados para determinar se uma HU está *"Done"* são:

* **Entrega um incremento do produto?** 

A funcionalidade desenvolvida deve estar integrada à branch principal, com o *build* aprovado no pipeline de CI, e disponível em ambiente de homologação, resultando em um incremento utilizável.

* **Contempla os critérios de aceite estabelecidos?** 

Todos os critérios de aceitação definidos no DoR devem ser cumpridos, garantindo que o comportamento esperado da HU foi atingido.

* **O desenvolvimento foi concluído integralmente?** 

A funcionalidade deve estar implementada de acordo com os requisitos estabelecidos e em conformidade com o protótipo navegável.

* **Os testes foram executados e aprovados?** 

Os testes unitários e de integração devem ter sido executados com sucesso.

* **Está aderente aos padrões de codificação?** 

O código deve seguir os padrões de codificação estabelecidos pela equipe, garantindo qualidade, consistência e facilidade de manutenção.

* **A funcionalidade foi revisada pela equipe?** 

O código deve ter sido submetido via *Pull Request* e revisado e aprovado por ao menos um integrante que não participou da implementação, incluindo a revisão visual da interface.

* **Mantém os índices de performance do produto?** 

A funcionalidade não deve degradar o desempenho do sistema, mantendo o carregamento do conteúdo principal das páginas em até 5 segundos em conexão limitada (RNF06).

* **Atende aos requisitos de acessibilidade e responsividade?** 

Os fluxos da HU devem atender às recomendações aplicáveis da WCAG 2.1 AA (RNF04) e permanecer utilizáveis entre 360 px e 1920 px de largura, sem rolagem horizontal (RNF05).

* **Preserva a segurança e a privacidade dos dados?** 

O controle de acesso por perfil deve estar aplicado inclusive às rotas e *endpoints* (RNF08), e nenhum dado pessoal deve ser exposto fora do fluxo previsto, como o CPF do produtor (RNF11 e RNF15).

* **Trata os erros do usuário?** 

Entradas inválidas devem exibir mensagens de validação ou orientação (RNF03), e os dados de formulários não devem ser perdidos em caso de falha de conexão (RNF07), quando aplicável.

* **Está livre de defeitos críticos?** 

Não deve haver defeitos conhecidos de severidade alta ou crítica associados à HU.

* **Está documentado?** 

O status da HU no backlog, a matriz de rastreabilidade e as evidências da iteração no GitPages devem estar atualizados.

### Checklist do DoD

| Check | Pergunta |
| :---: | :--- |
| ☐ | Entrega um incremento do produto? |
| ☐ | Contempla os critérios de aceite estabelecidos? |
| ☐ | O desenvolvimento foi concluído integralmente? |
| ☐ | Os testes foram executados e aprovados? |
| ☐ | Está aderente aos padrões de codificação? |
| ☐ | A funcionalidade foi revisada pela equipe? |
| ☐ | Mantém os índices de performance do produto? |
| ☐ | Atende aos requisitos de acessibilidade e responsividade? |
| ☐ | Preserva a segurança e a privacidade dos dados? |
| ☐ | Trata os erros do usuário? |
| ☐ | Está livre de defeitos críticos? |
| ☐ | Está documentado? |

### Auditoria da conclusão e limites de evidência — Issue #96

A equipe informou retrospectivamente que os checklists foram conferidos e as atividades tiveram autorização prévia. O campo **Situação** do backlog e o checklist **DoD** devem ser lidos juntamente com as evidências datadas; a confirmação retrospectiva não substitui a identificação de testes e de responsáveis por cada critério. Os registros abaixo não alteram automaticamente um estado definido pela equipe.

| História | O que está documentado | Verificação ainda necessária |
|---|---|---|
| [HU01](historias/HU1.md) | PRs #51 e #57 e contribuições posteriores documentam implementação e revisão. | Associar, por RNF aplicável, os testes de recuperação de formulário (RNF07) e de navegadores (RNF12), quando disponíveis. |
| [HU24](historias/HU24.md) | PR #78 e checklist DoD marcado; testes por CA, axe e Lighthouse registrados. | Distinguir os indicadores medidos da conformidade integral ao RNF06 e da homologação pelo cliente. |
| [HU39](historias/HU39.md) | PR #77 e checklist DoD marcado; autorização de contato e login cobertos por testes. | RNF12 foi verificado no PR em Chrome/Chromium; outros navegadores dependem de execução específica. O protótipo ainda requer conferência frente ao fluxo vigente. |
| [HU44](historias/HU44.md) | PR #80 documenta teste do rascunho do formulário após falha no envio. | A evidência de um fluxo não comprova automaticamente a cobertura do RNF07 em todos os formulários do MVP. |

**Se a equipe concluir que um critério do DoD não foi integralmente atendido**, deve avaliar o impacto, documentar exceção com responsável e acompanhamento, ou atualizar o estado da HU conforme a [fonte única](../organizacao_atualizacao/atualizacao.md#fonte-unica-de-metadados-e-atualizacao-automatica). Não alterar checklists marcados apenas com base na ausência de evidência nesta revisão documental.
