# Evidências da Iteração 9

[Voltar para o Cronograma](../cronograma.md)

## Descrição das Atividades Realizadas

A **Iteração 9** integrou a fase de Construção do AUP e teve como foco o desenvolvimento dos recursos de comunicação entre consumidores e produtores, além do gerenciamento do processo de pré-reserva das experiências disponibilizadas na Rede Cafuringa.

Nesta etapa, foram trabalhadas funcionalidades que permitem aos usuários estabelecer contato diretamente com os produtores e demonstrar interesse em participar das experiências oferecidas. Também foram desenvolvidos os fluxos necessários para acompanhar, cancelar e responder às solicitações de pré-reserva, bem como comunicar alterações relacionadas a essas solicitações.

As atividades foram organizadas em torno dos seguintes fluxos:

- **Solicitação de pré-reserva de experiências:** implementação do fluxo para que os usuários possam manifestar interesse em participar de uma experiência, enviando uma solicitação de pré-reserva ao responsável pela oferta.
- **Consulta de pré-reservas:** desenvolvimento da funcionalidade de visualização das solicitações realizadas, permitindo acompanhar as pré-reservas registradas na plataforma.
- **Cancelamento de pré-reservas:** implementação do fluxo de cancelamento de uma solicitação, possibilitando que o usuário desista de uma pré-reserva anteriormente realizada.
- **Resposta às solicitações de pré-reserva:** desenvolvimento do recurso que permite ao produtor responder às solicitações recebidas, participando do processo de confirmação ou recusa do interesse manifestado pelo usuário.
- **Notificação de alterações nas pré-reservas:** desenvolvimento do mecanismo de comunicação de mudanças relacionadas às solicitações, mantendo os usuários informados sobre as atualizações do processo.

Essas funcionalidades representam um avanço importante na construção da Rede Cafuringa, pois ampliam a plataforma para além da divulgação e consulta de produtos e experiências. Com os recursos de contato e pré-reserva, os usuários passam a contar com meios para interagir com os produtores e demonstrar interesse nas atividades oferecidas.

Dessa forma, a Iteração 9 contribui para aproximar consumidores e produtores, fortalecer a autonomia dos participantes e estruturar o processo de interação necessário para a organização das experiências disponibilizadas na rede.

---

## Evidências

### Verificação e Validação

??? info "Funcionalidades Desenvolvidas na Iteração"

    A tabela relaciona as funcionalidades trabalhadas nesta etapa às respectivas histórias de usuário.

    | HU | Funcionalidade | Descrição |
    |---|---|---|
    | [HU36](../historias/HU36.md) | Buscar ofertas | Busca por produtos, produtores e experiências no escopo do MVP. |
    | [HU44](../historias/HU44.md) | Solicitar pré-reserva de experiência | Envio de solicitações de pré-reserva para experiências disponíveis. |
    | [HU45](../historias/HU45.md) | Consultar pré-reserva | Visualização das solicitações de pré-reserva realizadas. |
    | [HU46](../historias/HU46.md) | Cancelar pré-reserva | Cancelamento de solicitações de pré-reserva registradas. |
    | [HU47](../historias/HU47.md) | Responder pré-reserva de experiência | Resposta dos produtores às solicitações recebidas. |
    | [HU48](../historias/HU48.md) | Notificar alteração de pré-reserva | Comunicação de alterações relacionadas às solicitações de pré-reserva. |
    | [HU49](../historias/HU49.md) | Pagar sinal da pré-reserva por Pix | Sinal de 50% pago por Pix diretamente ao produtor, com aviso do comprovante, confirmação e devolução no cancelamento. |

    O desenvolvimento dessas funcionalidades também contou com a estrutura técnica e as orientações descritas no [Guia do Backend — Estrutura de pastas e TDD](../arquitetura/backend/guia-estrutura-e-tdd.md). As práticas de integração e validação do projeto estão documentadas na [Visão Geral de Engenharia](../arquitetura/engenharia/visao-geral.md).

### Situação documental e dependências da jornada

Conforme confirmação retrospectiva da equipe, o trabalho foi acompanhado pelo cronograma atualizado e os responsáveis conferidos. A tabela anterior relaciona HUs trabalhadas na Iteração 9. O estado vigente de cada uma é mantido no [backlog](../historias_usuario.md) e a comprovação de conclusão depende dos PRs, testes, revisão e eventuais exceções do DoD registrados nas fichas individuais. A existência da funcionalidade, o marcador "Concluído" ou o vídeo disponibilizado nesta página **não substituem**, isoladamente, homologação com o cliente.

A jornada de pré-reserva depende de experiência cadastrada/consultável (HU21/HU24), autenticação (HU09), solicitação (HU44), consulta (HU45) e resposta (HU47); cancelamento (HU46), notificação (HU48) e sinal por Pix (HU49) possuem verificações próprias. Consulte a [jornada do MVP e os RNFs](../mvp.md#104-jornada-do-mvp-e-alcance-das-evidencias) e os respectivos PRs antes de declarar o fluxo ponta a ponta integralmente aceito.

---

### Organização e Atualização

??? info "Revisão e Refinamento dos Requisitos"

    Durante a Iteração 9, não foram identificadas necessidades de alteração nos requisitos definidos para as funcionalidades planejadas. Assim, as histórias de usuário e seus critérios foram mantidos, concentrando-se o trabalho no desenvolvimento dos fluxos previstos.

---

## Vídeos Comprobatórios

O registro audiovisual a seguir foi disponibilizado como evidência da Iteração 9. A gravação complementa a documentação da etapa; a aprovação individual de cada história de usuário depende das evidências de revisão, testes e aceite correspondentes.

<iframe width="800" height="450" src="https://www.youtube.com/embed/y3h7H6YIyj8" title="Registro audiovisual — Iteração 9" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
