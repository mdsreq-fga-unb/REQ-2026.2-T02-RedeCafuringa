# Marco de Elaboração e Evidências de Execução do AUP

<span class="version-badge">Unidade 03 · Issue #10 · Rastreabilidade de execução</span>

## 1. Transição da Elaboração para a Construção

| Controle de fase (AUP) | Informação verificável | Situação |
|---|---|---|
| Fim planejado da Elaboração | Iteração 4, de 02/10 a 10/10/2026, conforme o [cronograma](../cronograma.md) | Período registrado |
| Artefatos de requisitos da fase | [Requisitos de software](../requisitos_software.md), [MVP](../mvp.md), [protótipo e evidências da Iteração 4](iteracao4.md) | Artefatos disponíveis; validação individual a verificar |
| Arquitetura candidata | [Prova de conceito do backend](../arquitetura/backend/poc.md) e [visão de infraestrutura](../arquitetura/engenharia/visao-geral.md) | Descrição e componentes disponíveis |
| Identificação da baseline da fase | Commit/tag e versão considerados aprovados **na data do gate**, com registro de decisão | **Pendente de identificação:** sem commit/tag, data e decisão formal verificáveis nesta página. |
| Aprovação técnica do marco | Data, avaliadores e decisão registrada (aprovar, condicionar ou reabrir) | **Pendente de comprovação:** não há aqui ata, registro da decisão, avaliadores e data. |
| Aceite do cliente para a passagem | Registro de aprovação da versão e dos fluxos abrangidos | [Validação de protótipo na Iteração 6](iteracao6.md#videos-comprobatorios). **Posterior** ao encerramento planejado da Elaboração; não equivale a aceite formal do gate da Iteração 4. |


### Interpretação do marco de passagem

O cronograma registra o encerramento **planejado** da Elaboração na Iteração 4 (10/10/2026) e o início da Construção na Iteração 5 (11/10/2026). A [Iteração 5](iteracao5.md) relata impedimentos de comunicação e ausência de aprovação do protótipo durante esse período; a evidência audiovisual de validação disponível é posterior, na [Iteração 6](iteracao6.md#videos-comprobatorios). **Não há evidência documental suficiente para afirmar aprovação formal incondicional do gate na Iteração 4 nem para afirmar replanejamento formal desse marco.** O registro deve ser interpretado como passagem de período no cronograma, com ressalvas de validação ainda pendentes. A data, participantes, versão, decisão e eventuais condições do gate devem ser acrescentados apenas quando houver fonte verificável.

### Evidências recuperáveis por incremento — revisão da Unidade 3

Esta relação identifica entregas que possuem **referências técnicas verificáveis**, sem reclassificar retroativamente a situação dos marcos do AUP nem declarar homologação pelo cliente.

| Referência de planejamento | História/incremento | Evidência técnica recuperável | Limite da conclusão |
|---|---|---|---|
| Iteração 6 | [HU01 — Cadastro de consumidor](../historias/HU1.md) | [PR #51](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/51) e [PR #57](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/57), com contribuições registradas nas fichas em novembro | O trabalho e as revisões posteriores à janela planejada não demonstram, isoladamente, conclusão durante o período original da iteração. |
| Iteração 8 | [HU24 — Catálogo de experiências](../historias/HU24.md) | [PR #78](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/78), integrado em 18/11/2026, com testes e capturas vinculados à HU | A integração posterior ao término planejado da iteração não equivale a aceite do cliente ou à conclusão de toda a HU25. |
| Iteração 8 | [HU39 — Contato por WhatsApp](../historias/HU39.md) | [PR #77](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/77), integrado em 19/11/2026, com critérios, testes e revisão da RN17 | A implementação foi verificada tecnicamente; a aprovação formal dos comportamentos pelo cliente não foi identificada nesta documentação. |

Para as demais histórias das Iterações 6 a 8, as fichas individuais e os [PRs do repositório](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pulls) são as fontes de inspeção. **Somente associar PR, revisão e execução a uma história quando o vínculo estiver demonstrado.**

O [PR #107](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/107) registra a correção documental posterior e sua integração à `dev` em 30/11/2026; **não** deve ser apresentado como a baseline aprovada no gate histórico da Iteração 4.

### Esclarecimento retrospectivo sobre a passagem de fase

A equipe apresentou o protótipo do MVP na [Iteração 4](iteracao4.md#videos-comprobatorios). A reunião de validação vinculada à página da [Iteração 6](iteracao6.md#videos-comprobatorios) tem o título **“Reunião Requisitos 16/10 Grupo ByteLab Validação do MVP”**, com participação do cliente **Jefferson Sooma**. Na gravação, o cliente avalia positivamente o material (00:04), concorda em seguir o cronograma proposto (05:25) e participa da discussão do protótipo e do escopo (09:44 em diante). [Vídeo da reunião de 16/10](https://www.youtube.com/watch?v=Upym_cfxbUQ).

**Interpretação temporal:** embora o vídeo esteja incorporado à página da Iteração 6, seu título identifica a reunião como **16/10/2026**, na janela planejada da **Iteração 5**. O cronograma já classificava a Iteração 5 como Construção, mas o respectivo registro documenta impedimentos e avanço limitado. Conforme relato da equipe, a implementação avançou efetivamente após o diálogo e a concordância do cliente nessa reunião; a Iteração 6 começou posteriormente, em 19/10. Trata-se de evidência de **alinhamento para prosseguir**, não de ata de aprovação de uma baseline técnica ou identificação de tag/commit aprovado no gate original da Iteração 4.

---

## 2. Riscos técnicos da Elaboração e evidências existentes

| Risco/hipótese | Referência consultável | O que é possível concluir | O que falta demonstrar |
|---|---|---|---|
| Conectividade rural / desempenho | [Frontend: operação e PWA](../arquitetura/frontend/operacao.md), [RNF06](../requisitos_software.md#72-requisitos-nao-funcionais) | Estratégia técnica para PWA e cache está documentada. | Relatório datado de medições sob 1,5 Mbps e 300 ms de latência; 5 s em pelo menos 90% dos cenários previstos no RNF06. |
| Persistência dos dados dos formulários em falhas de conexão | [RNF07 e requisitos](../requisitos_software.md#72-requisitos-nao-funcionais), [guia de testes](../arquitetura/backend/guia-estrutura-e-tdd.md) | Há critérios e orientações técnicas. | Evidência de teste do comportamento específico, com reprodução, resultado e versão. |
| API, banco e infraestrutura | [PoC do backend](../arquitetura/backend/poc.md), [infraestrutura](../arquitetura/engenharia/visao-geral.md) | Componentes, arquitetura e testes de integração estão documentados e presentes no repositório. | Registrar a execução/revisão da PoC no marco histórico e distinguir ambiente local de produção implantada. |
| Autenticação, autorização e dados privados | [Guia de backend](../arquitetura/backend/guia-estrutura-e-tdd.md), [segurança](../arquitetura/backend/seguranca.md) | Existem especificações e testes associados a esses controles. | Resultado identificável do pipeline, revisão da implementação e tratamento de pendências por HU. |
| CI, testes automatizados e TDD | [Workflows de CI](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/actions), [guia de estrutura e TDD do backend](../arquitetura/backend/guia-estrutura-e-tdd.md) | Configuração de CI, testes unitários e testes e2e podem ser inspecionados. | Vincular runs efetivas e PRs às histórias; evidenciar ordem teste → implementação para alegação específica de TDD. |

**Interpretação:** código-fonte e arquivos de configuração constituem evidência de existência/implementação. Uma execução bem-sucedida exige logs ou resultados identificáveis; TDD exige ainda o histórico da sequência de desenvolvimento. Não foram inferidos resultados de testes a partir da presença dos arquivos.

## 3. Evidências da Construção por Iteração

| Iteração | Planejamento e evidência | Situação documental e próximo passo |
|---|---|---|
| 5 | [Registro da Iteração 5](iteracao5.md) | Período executado, mas o avanço de implementação foi limitado; aprovação do protótipo pendente na época. |
| 6 | [Registro da Iteração 6](iteracao6.md) | Vídeo de validação do protótipo disponível; PRs, revisões e testes individuais por HU ainda requerem associação explícita. |
| 7 | [Registro da Iteração 7](iteracao7.md) | Vídeo de alinhamento disponível; conclusão de cada incremento depende dos PRs, revisões e testes correspondentes. |
| 8 | [Registro da Iteração 8](iteracao8.md) | [HU39 — PR #77](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/77) e [HU24 — PR #78](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/78), com testes e evidências vinculados nas fichas; demais entregas exigem comprovação individual. |
| 9 | [Registro da Iteração 9](iteracao9.md) | Vídeo comprobatório adicionado; evidências de PR, revisão, testes e aceite devem ser associadas a cada HU sem presumir DoD concluído. |
| 10 | [Registro da Iteração 10](iteracao10.md) | Dois vídeos disponibilizados; pendente identificar aceite final e evidência de deploy quando aplicável. |
