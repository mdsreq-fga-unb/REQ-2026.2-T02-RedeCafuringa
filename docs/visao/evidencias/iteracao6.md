# Evidências da Iteração 6

[Voltar para o Cronograma](../cronograma.md)

## Descrição das Atividades Realizadas

A Iteração 6 integrou a fase de Construção do AUP e teve como foco o desenvolvimento dos recursos de gerenciamento de usuários e controle de acesso à plataforma Rede Cafuringa.

Nesta etapa, foram trabalhadas funcionalidades essenciais para permitir que diferentes perfis utilizem a plataforma de acordo com suas necessidades. O desenvolvimento contemplou o cadastro de consumidores e produtores, a criação e consulta de usuários administradores, a autenticação de usuários, a recuperação de acesso às contas e o registro da trajetória dos produtores.

As atividades foram organizadas em torno dos seguintes fluxos:

- **Cadastro de consumidores:** desenvolvimento do fluxo de registro de novos consumidores, permitindo sua identificação como usuários da plataforma e o acesso às funcionalidades destinadas a esse perfil.

- **Cadastro de produtores:** implementação do cadastro de produtores, contemplando a criação de perfis que representam os responsáveis pela oferta de produtos e experiências na Rede Cafuringa.

- **Autenticação de usuários:** desenvolvimento do mecanismo de acesso à plataforma, permitindo que os usuários identificados realizem login em suas contas.

- **Registro da trajetória do produtor:** desenvolvimento do recurso destinado ao registro das informações sobre a trajetória do produtor, contribuindo para apresentar sua história e fortalecer a identificação de sua atuação na rede.

- **Gerenciamento de administradores:** implementação de funcionalidades para cadastrar usuários administradores e consultar os usuários registrados, apoiando a gestão e a organização dos acessos à plataforma.

- **Recuperação de acesso:** desenvolvimento do fluxo para recuperação de acesso à conta, oferecendo uma alternativa ao usuário que não consegue entrar na plataforma.

Essas funcionalidades representam uma etapa importante na construção da Rede Cafuringa, pois estabelecem os mecanismos necessários para identificação dos usuários, diferenciação dos perfis e gerenciamento dos acessos. Também preparam a plataforma para as demais funcionalidades que dependem da existência de contas e de informações cadastradas.

---

## Evidências

### Verificação e Validação

??? info "Relação Entre Planejamento e Evidência"  
    A lista a seguir é extraída das atribuições da fonte única de HUs; não é uma relação de itens aprovados no DoD.

    | HU | Funcionalidade planejada | Situação da comprovação neste registro |
    |---|---|---|
    | [HU01](../historias/HU1.md) | Cadastrar perfil de consumidor | Planejada nesta iteração; comprovação individual de entrega a vincular ao PR, teste e revisão. |
    | [HU02](../historias/HU2.md) | Cadastrar perfil de produtor | Planejada nesta iteração; comprovação individual de entrega a vincular ao PR, teste e revisão. |
    | [HU09](../historias/HU9.md) | Autenticar usuário | Planejada nesta iteração; comprovação individual de entrega a vincular ao PR, teste e revisão. |
    | [HU12](../historias/HU12.md) | Registrar trajetória do produtor | Planejada nesta iteração; comprovação individual de entrega a vincular ao PR, teste e revisão. |
    | [HU03](../historias/HU3.md) | Cadastrar usuário administrador | Planejada nesta iteração; comprovação individual de entrega a vincular ao PR, teste e revisão. |
    | [HU04](../historias/HU4.md) | Consultar usuários cadastrados | Planejada nesta iteração; comprovação individual de entrega a vincular ao PR, teste e revisão. |
    | [HU10](../historias/HU10.md) | Recuperar acesso à conta | Planejada nesta iteração; comprovação individual de entrega a vincular ao PR, teste e revisão. |

    Há [código, testes e implementação técnica](../arquitetura/backend/guia-estrutura-e-tdd.md) e [esteiras automatizadas](../arquitetura/engenharia/visao-geral.md) no repositório. Para afirmar a conclusão de cada HU, consulte os [PRs do projeto](https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-RedeCafuringa/pulls?q=is%3Apr) e registre o link específico e o resultado do check correspondente.

### Organização e Atualização

??? info "Refinamento Iterativo de Requisitos"  
    Não foi preciso refinar os requisitos nessa etapa, pois permaneceram os mesmos.

---

### Mapeamento dos protótipos da Iteração 6

As HUs planejadas para esta iteração possuem referências visuais em suas fichas. A tabela permite consultar os protótipos sem confundir sua existência com a validação formal de cada história.

| HU | Fluxo representado | Protótipo |
|---|---|---|
| [HU01](../historias/HU1.md) | Cadastro de consumidor | [Ver imagem](../../img/prototipo/HU1.png) |
| [HU02](../historias/HU2.md) | Cadastro de produtor | [Ver imagem](../../img/prototipo/HU2.png) |
| [HU09](../historias/HU9.md) | Autenticação | [Ver imagem](../../img/prototipo/HU09.png) |
| [HU12](../historias/HU12.md) | Trajetória do produtor | [Ver imagem](../../img/prototipo/HU12.png) |
| [HU03](../historias/HU3.md) | Cadastro de administrador | [Ver imagem](../../img/prototipo/HU3.png) |
| [HU04](../historias/HU4.md) | Consulta administrativa | [Ver imagem](../../img/prototipo/HU4.png) |
| [HU10](../historias/HU10.md) | Recuperação de acesso | [Ver imagem](../../img/prototipo/HU10.png) |

---

### Relato da equipe sobre a validação com o cliente

A reunião intitulada **“Reunião Requisitos 16/10 Grupo ByteLab Validação do MVP”**, incorporada abaixo apesar de estar datada **16/10/2026**, contou com o cliente **Jefferson Sooma**. A equipe informa que **todas as telas do MVP foram apresentadas** e que o cliente fez **apontamentos posteriormente corrigidos**. Na gravação, Jefferson avalia positivamente o material (00:04), concorda em seguir o cronograma (05:25) e discute a validação do protótipo navegável (09:44 em diante). [Abrir vídeo com as referências](https://www.youtube.com/watch?v=Upym_cfxbUQ).

**Decisões identificáveis:** alinhamento para avançar com o trabalho, discussão sobre integração à Cafuringa Store/PagSeguro e preferência por evitar uma plataforma interna completa de pagamentos na primeira versão (discussão a partir de 11:49). Testes de usabilidade com produtores locais foram tratados como atividade futura, não como já executada nessa sessão.

**Limite da comprovação:** apesar do relato de correções, os apontamentos ainda precisam de associação individual a HUs, trechos e commits. Não se deve presumir que a decisão posterior da [HU39 sobre autenticação](../historias/HU39.md) tenha sido revalidada em 16/10. A reunião ocorreu na janela planejada da Iteração 5, embora seu registro esteja arquivado nesta página. Consulte [marcos do AUP](marcos_aup.md) e [registro de ER](registro_er.md).

---

## Vídeos Comprobatórios

O vídeo abaixo está identificado como registro de validação do protótipo do MVP. A presença do cliente Jefferson Sooma está identificada na reunião de 16/10/2026, arquivada nesta iteração. Para comprovar homologação individual por HU, ainda é necessário identificar as versões, os critérios avaliados, as observações, os resultados e as decisões. O título do vídeo, isoladamente, não comprova aceite de todas as HUs.

<iframe width="800" height="450" src="https://www.youtube.com/embed/Upym_cfxbUQ" title="Vídeo de Validação do Protótipo do MVP" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
