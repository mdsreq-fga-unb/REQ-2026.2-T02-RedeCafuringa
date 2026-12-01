# Protocolo do teste de usabilidade (RNF01 e RNF02)

O [RNF01](../requisitos_software.md#72-requisitos-nao-funcionais) e o [RNF02](../requisitos_software.md#72-requisitos-nao-funcionais) só podem ser verificados com pessoas usando a plataforma. Este protocolo define como o grupo aplica o teste e registra o resultado. A parte automática (cada tarefa possível em poucos passos a partir da página inicial) fica em `app/e2e/usabilidade.spec.ts`.

## 1. Critérios a verificar

| Requisito | Critério |
|---|---|
| RNF01 | Pelo menos **80% dos participantes de cada perfil** (produtor, consumidor e visitante) concluem **cada tarefa** em até **60 segundos**. |
| RNF02 | Uma pessoa em **primeiro acesso** busca um produto ou uma experiência específica e abre a página de detalhes em até **60 segundos** de navegação contínua. |

## 2. Participantes

- **Quantidade:** pelo menos 5 por perfil (15 no total). Com 5, o critério de 80% significa que no máximo 1 pessoa de cada perfil pode falhar em cada tarefa.
- **Perfis:**
    - **produtor:** produtoras e produtores da Rede Cafuringa, ou pessoas que vendem produtos ou recebem visitas;
    - **consumidor:** quem compraria produtos da região;
    - **visitante:** quem visitaria a região sem criar conta.
- **Primeiro acesso:** ninguém pode ter usado a plataforma antes (vale para o RNF02 e evita aprendizado prévio).
- **Consentimento:** explique que o teste avalia o site, não a pessoa, e que nenhum dado pessoal é registrado. Anote apenas o perfil e um código (P1, P2…).

## 3. Ambiente

- **Endereço:** o site publicado (`https://cafuringa.com.br`), ou a demonstração local (`./scripts/dev.sh mock on`).
- **Aparelho:** de preferência o celular da própria pessoa. Se for um aparelho do grupo, registre o modelo e o navegador.
- **Ponto de partida:** a página inicial (Explorar), com o navegador recém-aberto e sem sessão.
- **Cronômetro:** inicia quando a tarefa é lida em voz alta e para quando a página de destino aparece.

## 4. Tarefas

Leia cada tarefa sem indicar onde clicar. Não ajude durante a tarefa; se a pessoa pedir ajuda, registre como falha e siga para a próxima.

| Nº | Tarefa (lida para a pessoa) | Concluída quando aparece |
|---|---|---|
| T1 | "Encontre o mel produzido na Cafuringa e veja os detalhes dele." | A página do produto com o título e o preço |
| T2 | "Encontre a visita com degustação de queijos e veja os detalhes." | A página da experiência com o valor por pessoa |
| T3 | "Encontre a produtora Dona Maria e veja o perfil dela." | O perfil com a trajetória da produtora |

Se o teste for feito no site publicado, troque os nomes pelos de ofertas e produtoras reais e registre a troca no resultado.

A T1 e a T2 cobrem também o RNF02, quando feitas por pessoas em primeiro acesso.

## 5. Registro dos resultados

Preencha uma linha por pessoa e por tarefa:

| Participante | Perfil | Tarefa | Tempo (s) | Concluiu em até 60 s? | Observações (dúvidas, cliques errados) |
|---|---|---|---:|---|---|
| P1 | Visitante | T1 | | | |

Depois, calcule por perfil e por tarefa:

| Perfil | T1 (% em até 60 s) | T2 | T3 | Atende ao RNF01? |
|---|---:|---:|---:|---|
| Produtor | | | | |
| Consumidor | | | | |
| Visitante | | | | |

O RNF01 é atendido quando todas as células de porcentagem ficam em 80% ou mais. O RNF02 é atendido quando as pessoas em primeiro acesso concluem a T1 e a T2 em até 60 segundos.

## 6. O que fazer com os problemas encontrados

Cada observação que se repetir em duas ou mais pessoas vira uma issue, com a tarefa, o perfil, o tempo e o que a pessoa tentou fazer. As correções seguem o fluxo normal de TDD, e o teste é refeito com novos participantes.
