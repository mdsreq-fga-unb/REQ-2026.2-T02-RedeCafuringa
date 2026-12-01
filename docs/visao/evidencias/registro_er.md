# Evidências e Decisões de Engenharia de Requisitos

<span class="version-badge">Unidade 03 · Issue #11</span>

## 1. Eventos e Resultados Identificáveis

| Data / atividade | Participantes identificáveis | Informação registrada | Decisão ou resultado verificável | Limite da evidência |
|---|---|---|---|---|
| 14/09/2026 — alinhamento interno | Equipe | Feedback do professor; organização de Lições Aprendidas e prazos | Direcionamento para revisar os artefatos | Não há nesta síntese o diff de cada requisito. [Fonte](iteracao3.md) |
| 17/09/2026 — retorno do cliente | Cliente e equipe | Recomendação de basear requisitos em dados governamentais e científicos; planejamento da visita | Orientação para aprimorar as fontes do projeto | Não comprova aprovação individual das HUs. [Fonte](iteracao3.md) |
| 21/09/2026 — visita à Cafuringa | Jefferson Sooma e equipe; **demais participantes não individualizados** | Contato com o território e conversa sobre as necessidades locais | Informações para a síntese posterior | Não há lista verificável de produtores, consumidores ou anfitriões e suas demandas individuais. [Registro e vídeo](iteracao3.md) |
| 22/09/2026 — síntese após visita | Equipe | Síntese e lista inicial de requisitos | Material de entrada para refinamento | A vinculação de cada observação a RF/HU ainda exige registro específico. [Fonte](iteracao3.md) |
| 26/09/2026 — revisão externa | Equipe e feedback do grupo Gollhorse | Revisão de RFs/RNFs | Necessidade de correções e ajustes | Listar IDs alterados, versões e justificativas para auditoria. [Fonte](iteracao3.md) |
| 27/09/2026 — avaliação e priorização | Equipe | Discussão e classificação de requisitos | Base da matriz de priorização | O histórico de ajustes posteriores precisa prevalecer sobre tabelas antigas. [Fonte](iteracao3.md) |
| 28/09/2026 — discussão do MVP | Equipe e cliente citados no registro | Avaliação do valor de negócio e definição inicial de escopo | Recorte proposto do MVP | A descrição não substitui aceite de cada comportamento ou baseline. [Fonte](iteracao3.md) |
| 01/10/2026 — planejamento interno | Equipe ByteLab | Cronograma, processos e validação | Alinhamentos de planejamento | Não comprova teste de usabilidade. [Vídeo](https://www.youtube.com/watch?v=yy58nDU2hmQ) |
| 08/10/2026 — DoR e DoD | Equipe ByteLab | Simplificação dos acordos e checklists | Acordo de processo discutido | A revisão de aplicação por HU fica para as Issues #15 e #16. [Vídeo](https://www.youtube.com/watch?v=31ZtccoYXtQ) |
| Apresentação do protótipo da Iteração 4 | Equipe; validação individual do cliente a comprovar | Demonstração visual dos fluxos | Protótipo apresentado | Não é relatório de testes com usuários nem aceite formal. [Vídeo](https://www.youtube.com/watch?v=DCNR_vjC-uk) |



### Situação das Técnicas e Limites de Comprovação

O quadro distingue a prática planejada da execução demonstrada pelas fontes disponíveis. A existência de uma apresentação, vídeo ou PR não implica automaticamente validação por usuários ou aceite do cliente.

| Técnica ou atividade | Situação documentada | Evidência e limite |
|---|---|---|
| Visita técnica e elicitação presencial | **Realizada** em 21/09/2026 | [Iteração 3](iteracao3.md). A visita e a conversa com Jefferson Sooma estão registradas, mas não há vínculo individual comprovado entre cada necessidade observada e um RF/HU específico. |
| Síntese e refinamento após a visita | **Registrados** em 22/09/2026 | [Iteração 3](iteracao3.md). Houve revisão de OEs, CPs, RFs e RNFs; a identificação precisa dos requisitos modificados ainda exige comparação de versões. |
| Revisão externa de requisitos | **Registrada** em 26/09/2026 | [Iteração 3](iteracao3.md). O feedback do grupo Gollhorse foi discutido; permanecem pendentes os IDs, as versões e as justificativas individuais das alterações. |
| Protótipo navegável | **Produzido e apresentado** na Iteração 4 | [Iteração 4](iteracao4.md). A apresentação dos fluxos não demonstra, isoladamente, a execução de testes de usabilidade ou aceite formal. |
| Sessão audiovisual sobre o protótipo | **Reunião identificada como 16/10/2026**, com o cliente Jefferson Sooma; vídeo incorporado na Iteração 6 | [Vídeo da validação](https://www.youtube.com/watch?v=Upym_cfxbUQ). A equipe relata que todas as telas foram apresentadas; faltam identificar individualmente as observações, versões e resultados por HU. |
| Grupo focal e testes formais de usabilidade | **Execução não comprovada individualmente** | Não há neste registro relatório com participantes, roteiro, resultados e decisões. Não devem ser classificados como concluídos sem evidência adicional. |
| Refinamento e verificação dos incrementos | **Há entregas técnicas verificáveis** | [PR #78](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/78) para HU24 e [PR #77](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/77) para HU39. Integração e testes técnicos não equivalem, por si só, ao aceite pelo cliente. |

---

### Reuniões Com o Cliente — Fontes e Decisões Localizadas

| Sessão | Fonte e participantes | Resultado observável / relato | Limite de rastreabilidade |
|---|---|---|---|
| Apresentação do protótipo — Iteração 4 | [Vídeo de apresentação](https://www.youtube.com/watch?v=DCNR_vjC-uk) | O protótipo navegável foi apresentado pela equipe; o cliente avaliou o MVP na reunião seguinte | O vídeo de apresentação, isoladamente, não constitui aprovação individual das HUs |
| **16/10/2026** — validação do MVP (vídeo arquivado na Iteração 6) | [Reunião com Jefferson Sooma](https://www.youtube.com/watch?v=Upym_cfxbUQ) — avaliação do material em 00:04, concordância em seguir cronograma em 05:25 e discussão do protótipo a partir de 09:44 | A equipe relata apresentação de todas as telas e apontamentos posteriormente corrigidos; houve discussão do escopo de pagamento e proposta de testes futuros com usuários finais | O título indica 16/10, durante a janela da Iteração 5; faltam IDs/commits dos ajustes e registro de aprovação formal de baseline no marco da Iteração 4 |
| **26/11/2026** — Validação da Aplicação (Iteração 10) | [Reunião com Jefferson Sooma](https://www.youtube.com/watch?v=AXdi9LYqt8Y) — demonstração de cadastro, experiência, contato, pré-reserva e Pix | Avaliação positiva da interface e observações sobre linguagem, termos, login, horários e pagamento; demonstração local | A gravação inicia com menção à hospedagem instável; não demonstra deploy de produção. Melhorias e aceite por HU exigem comprovação própria |

**Natureza das fontes:** títulos, descrições e transcrições dos vídeos permitem identificar tópicos, participantes e trechos, mas não substituem ata assinada de homologação. O relato da equipe é mantido como confirmação retrospectiva até ser vinculado aos commits e versões correspondentes.

---

## 2. Modelo de Consolidação dos Feedbacks

Preencher cada linha a partir de reunião, vídeo, mensagem ou PR comprovável, sem presumir decisões:

| Origem (data + link) | Participante / perfil | Apontamento | Decisão e justificativa | RF/HU atingidos | Alteração (PR/commit) | Revisão/aceite |
|---|---|---|---|---|---|---|
| 18/11/2026 — [PR #78](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/78) | Equipe técnica | Verificação do catálogo de experiências e de seus critérios | Integração técnica da HU24, com testes documentados; não comprova aceite do cliente | RF24 / HU24 | [PR #78](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/78) | PR integrado; aceite do cliente não demonstrado por esta fonte |
| 19/11/2026 — [PR #77](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/77) | Equipe técnica | Divergência entre acesso público ao contato e exigência de login | Comportamento implementado exige autenticação; revisão documental registrada posteriormente | RF39 / RN17 / HU39 | [PR #77](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/77) e [histórico de decisão](../../organizacao_atualizacao/atualizacao.md#registro-de-decisao-da-hu39) | Revisão técnica comprovada; aceite formal do cliente não demonstrado |

Ao registrar a decisão, atualizar a fonte aplicável de requisitos e relacioná-la ao [histórico de alterações](../../organizacao_atualizacao/atualizacao.md). **Não basta repetir que a equipe recebeu feedback; é preciso apontar o que mudou e por quê.**

## 3. Verificação e Validação por História — Issue #93

As verificações automatizadas, resultados e limitações estão registrados no [Relatório de testes dos RNFs](evidencias_testes_nao_funcionais.md).

Esta seção diferencia **verificação técnica**, **revisão dos requisitos** e **validação com os envolvidos**. Os resultados abaixo são aqueles documentados nos PRs indicados; não representam nova execução de testes nesta revisão documental.

### Revisão Externa de 26/09/2026

A [Iteração 3](iteracao3.md) registra a revisão de RFs e RNFs com base no feedback do grupo Gollhorse. O evento e a intenção de corrigir inconsistências estão documentados, mas não foi recuperada nesta síntese uma correspondência verificável entre cada observação, o ID do requisito modificado, a versão anterior e a versão posterior.

**Pendência:** identificar esses IDs e commits a partir do histórico real, sem atribuir alterações específicas à revisão externa por suposição.

### HU24 — Catálogo de Experiências

**Referência técnica:** [PR #78](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/78), integrado em 18/11/2026.

| Critério | Verificação registrada no PR |
|---|---|
| CA01 e CA02 — Catálogo e informações resumidas | Testes E2E do backend, componentes do catálogo e integração com API real. |
| CA03 — Apenas experiências disponíveis | Testes de disponibilidade e retirada de experiências do catálogo. |
| CA04 — Catálogo vazio | Testes E2E e de componentes para a mensagem de ausência de experiências. |
| CA05 — Acesso aos detalhes | Teste de integração da navegação por "Conhecer" e retorno ao catálogo. |
| CA06 — Atualização | Verificação de `Cache-Control: no-cache`, ETag/304 e atualização após retirada. |
| CA07 — Identificação do responsável | Testes de componentes e integração para exibir ou omitir o responsável. |
| CA08 — Navegação | Testes da paginação de 12 itens, foco, anúncio de resultados e navegação. |

Os testes citados no PR incluem `experiences-hu24.e2e-spec.ts`, `ExperienceCatalogPage.test.tsx` e `hu24-experience-catalog-api.test.tsx`.

**Acessibilidade e desempenho:** o PR registra verificações com axe e medições Lighthouse em condições 3G simuladas no Chromium. O TTI ficou até 5 segundos nas 10 medições relatadas, mas o LCP ultrapassou 5 segundos em 2 delas. As medições não substituem testes em aparelhos reais ou a avaliação de todos os RNFs em todos os ambientes.

**Conclusão documental:** há evidências de verificação técnica dos critérios. A integração do PR e os testes apresentados não demonstram, isoladamente, aceite formal do cliente nem cumprimento irrestrito de todos os RNFs.

### HU39 — Contato Direto Pelo WhatsApp

**Referência técnica:** [PR #77](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/77), integrado em 19/11/2026.

| Objeto | Verificação registrada no PR |
|---|---|
| CA01 e CA05 | Opção de contato visível ao visitante, com autenticação exigida para iniciar a conversa. |
| CA02 | Formação do link do WhatsApp e abertura após autenticação. |
| CA03 e CA04 | Respeito à autorização de divulgação e proteção do número privado. |
| CA06 | Ausência da opção de contato quando não há número válido ou autorizado. |
| Fluxo pós-login | Retorno à oferta ou ao perfil de origem após autenticação. |

Entre as evidências estão `contact-hu39.e2e-spec.ts`, `hu39-contact.test.tsx`, `contact-flow.test.ts` e `postLoginRoute.test.ts`, além de capturas de tela e testes de navegação documentados no PR.

**Limites:** a compatibilidade entre navegadores (RNF12) foi verificada somente no Chrome/Chromium naquele PR. O resultado não comprova, por si só, compatibilidade com Firefox e Edge.

A divergência original entre RF39, RN17 e CA05 foi tratada na [decisão documentada sobre a HU39](../../organizacao_atualizacao/atualizacao.md#registro-de-decisao-da-hu39). Os critérios vigentes devem ser usados como referência nas verificações futuras.

### Validação Com os Envolvidos

Revisão de código, execução de testes e demonstração interna são evidências técnicas, mas não equivalem automaticamente à homologação pelo cliente.

Para declarar uma HU formalmente validada pelos envolvidos, o registro deve identificar a versão apresentada, os participantes, os cenários percorridos, os achados e a decisão tomada. Na ausência desses elementos, o aceite permanece **não comprovado nesta documentação**, mesmo quando o DoD técnico estiver marcado como concluído.

## 4. Pendências de Comprovação e Encaminhamento

O quadro resume informações que precisam ser recuperadas da fonte primária **antes** de afirmar que uma técnica ou validação foi concluída.

| Evento ou objeto | Evidência existente | Informação ainda necessária |
|---|---|---|
| Visita à Cafuringa em 21/09/2026 | [Registro da Iteração 3](iteracao3.md) e vídeo da visita | Observação identificável, requisito RF/HU afetado, versão anterior e posterior, justificativa da alteração. |
| Revisão externa em 26/09/2026 | [Registro da Iteração 3](iteracao3.md) | IDs revisados, decisão registrada, PR/commit e resultado da conferência. |
| Protótipo apresentado na Iteração 4 | [Iteração 4](iteracao4.md); equipe confirma apresentação do protótipo | Identificar trechos e telas apresentados, momento do vídeo, participantes e decisão por fluxo. A validação com cliente é atribuída à reunião posterior da Iteração 6. |
| Sessão de protótipo referenciada na Iteração 6 | [Iteração 6](iteracao6.md); a equipe informa que o cliente participou, viu todas as telas e fez apontamentos posteriormente corrigidos | Identificar os trechos, a lista de apontamentos e os commits de correção, além dos resultados específicos por HU. |
| HU24 e HU39 | [PR #78](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/78) e [PR #77](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pull/77) | Registrar, se existir, avaliação separada pelo cliente da versão demonstrada e da decisão de aceite, mantendo os resultados técnicos distintos. |

As lacunas representam **evidência não localizada neste acervo**, e não prova de que a atividade não ocorreu. A equipe confirmou retrospectivamente que os checklists foram conferidos, houve autorização prévia das atividades e a validação da aplicação foi apresentada na [Iteração 10](iteracao10.md). Tais confirmações serão mantidas como relatos da equipe até que sua versão, responsáveis, alterações e resultados sejam individualizados nas fontes primárias. Não registrar nomes, datas de aceite ou resultados de teste por inferência.
