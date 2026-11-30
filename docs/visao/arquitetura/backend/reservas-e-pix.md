# Pré-reservas e pagamento por Pix

> **Público:** quem desenvolve ou revisa o módulo `bookings`.  
> **Fonte:** o código em `backend/src/modules/bookings` e `backend/src/common/pix`. Se esta página divergir do código, vale o código.  
> **Rotas, campos e erros:** [Referência da API](../contrato_api/api.md).

A plataforma **não recebe, não guarda e não devolve dinheiro**. O Pix vai direto da consumidora para a produtora; a API só registra valores, prazos e o que cada lado informou.

---

## 1. Ciclo da pré-reserva

| Situação | Como se chega |
|---|---|
| `pendente` | Toda solicitação nasce assim e não confirma a experiência sozinha. |
| `aceita` | A produtora responsável aceita uma pendente cujo horário ainda não começou. |
| `recusada` | A produtora responsável recusa uma pendente. |
| `cancelada` | A consumidora cancela uma pendente ou aceita; a produtora cancela uma aceita. |

Para solicitar, a experiência precisa estar disponível, ser de uma produtora ativa e ter o dia e o horário pedidos na agenda. O horário é o de Brasília e não pode estar no passado. São aceitos de 1 a 50 participantes e mensagem de até 500 caracteres.

---

## 2. Pagamento do sinal

No aceite, a API **congela o preço** da experiência, calcula o total e divide:

- **Sinal:** 50% do total. O centavo que sobrar fica no sinal.
- **Restante:** total menos o sinal.
- **Prazo do sinal:** 24 horas após o aceite.

Se a experiência for gratuita, ou a produtora não exigir sinal, o pagamento nasce `dispensado`. Se a experiência não existir mais no momento do aceite, a pré-reserva fica sem dados de pagamento. A situação do pagamento é separada da situação da pré-reserva.

| Situação do pagamento | Significado |
|---|---|
| `aguardando-sinal` | Dentro do prazo, sem aviso de pagamento. |
| `comprovante-enviado` | A consumidora avisou que pagou. O comprovante vai pelo WhatsApp, fora da plataforma. |
| `sinal-confirmado` | A produtora conferiu o extrato e confirmou. |
| `expirado` | O prazo passou sem aviso. É calculado na leitura e em cada ação, sem tarefa agendada. |
| `dispensado` | Vaga garantida sem sinal. |
| `pagamento-recebido` | A produtora registrou que recebeu o pagamento. |

### 2.1. Ações

| Quem | Ação (rota sob `/api/v1/bookings`) | Quando vale |
|---|---|---|
| Consumidora | Avisar pagamento (`/:id/payment/sent`) | `aguardando-sinal`, dentro do prazo |
| Produtora | Confirmar sinal (`/received/:id/payment/confirm`) | `aguardando-sinal` (mesmo vencido) ou `comprovante-enviado` |
| Produtora | Sinal não encontrado (`/received/:id/payment/not-found`) | `comprovante-enviado`; volta a aguardar, com o prazo original |
| Produtora | Confirmar sem sinal (`/received/:id/payment/waive`) | `aguardando-sinal`, mesmo vencido |
| Produtora | Registrar pagamento (`/received/:id/payment/received`) | `sinal-confirmado` ou `dispensado` |
| Produtora | Registrar devolução (`/received/:id/payment/refunded`) | cancelada com devolução pendente; uma única vez |

Cada ação do pagamento é uma única escrita condicionada à situação atual: em ações simultâneas, só uma vence. Conflito de situação responde `409`. Em pré-reserva de outra conta, a consumidora recebe `404` e a produtora, `403`.

---

## 3. Cancelamento com sinal

Vale quando o sinal já foi pago (`comprovante-enviado`, `sinal-confirmado` ou `pagamento-recebido`). Sem pagamento, não há o que devolver.

| Quem cancela | Antecedência | Sinal |
|---|---|---|
| Produtora | qualquer | devolver |
| Consumidora | 72 horas ou mais | devolver |
| Consumidora | menos de 72 horas | retido pela produtora |

A API apenas registra a decisão e, depois, a devolução informada pela produtora.

---

## 4. Chave Pix da produtora

- Tipos aceitos: CPF, CNPJ, telefone, e-mail e chave aleatória. A chave é validada e normalizada.
- No detalhe da pré-reserva, a consumidora só recebe a chave se **todas** as condições valerem: pré-reserva aceita, pagamento em `aguardando-sinal`, produtora autorizou a exibição (`pixPublico`) e há chave e nome do recebedor.
- A chave não aparece no perfil público.

> **Atenção (LGPD):** a chave é gravada **sem criptografia** no MongoDB, inclusive quando é o CPF ou o CNPJ. Isso difere do CPF e do CNPJ do cadastro, que são cifrados. Veja os [riscos residuais](seguranca.md).

---

## 5. Notificações

Resposta (aceite ou recusa) e cancelamento disparam e-mail para a consumidora e para a produtora, com o código da solicitação e o link de consulta montado a partir de `APP_PUBLIC_URL`. O envio acontece em segundo plano, com reenvio (`MAIL_RETRY_DELAYS_MS`); a falha não desfaz a ação e incrementa a métrica de falhas de e-mail. A rota `GET /api/v1/bookings/notifications` alimenta as notificações dentro do app.
