# Evidências da Iteração 4

[Voltar para o Cronograma](../cronograma.md)

## Descrição das Atividades Realizadas

Durante a Iteração 4, ainda na fase de Elaboração do processo AUP, as atividades de Engenharia de Requisitos foram direcionadas à consolidação do escopo do produto, à representação das funcionalidades priorizadas e à verificação e validação das soluções propostas, preparando os artefatos necessários para o início da fase de Construção.

Inicialmente, foi realizada a consolidação do Produto Mínimo Viável (MVP), incorporando as decisões de priorização e negociação estabelecidas na iteração anterior. Os requisitos selecionados foram organizados e estruturados, estabelecendo um conjunto definido de funcionalidades que representam as entregas essenciais da plataforma Rede Cafuringa. Essa atividade permitiu formalizar os limites do escopo inicial e estabelecer uma referência para orientar o desenvolvimento.

Em paralelo, a equipe avançou na representação visual dos requisitos por meio da construção de um protótipo interativo e navegável no Figma. Foram elaboradas telas e fluxos de navegação que simulam as principais interações dos diferentes perfis de usuários da plataforma, contemplando produtores, visitantes e administradores. A prototipagem teve como finalidade transformar as especificações textuais em representações visuais, facilitando a compreensão das funcionalidades, a identificação de possíveis inconsistências e a avaliação da experiência de navegação antes da implementação.

Também foram realizadas reuniões internas para revisar o cronograma, alinhar os processos de desenvolvimento e discutir estratégias de validação dos requisitos. Nessas reuniões, foram definidos os critérios de Definition of Ready (DoR) e Definition of Done (DoD), estabelecendo condições mínimas para que uma atividade esteja apta a ser iniciada e critérios objetivos para considerar uma entrega concluída. A equipe também revisou a estrutura da documentação, buscando simplificar os registros e adotar checklists mais objetivos e alinhados ao modelo de acompanhamento definido para o projeto.

Por fim, foi realizada a apresentação do protótipo do MVP, permitindo demonstrar a organização das telas, os fluxos previstos e a relação entre as funcionalidades especificadas e sua representação visual. Essa atividade contribuiu para tornar as decisões de projeto mais compreensíveis e apoiar as próximas etapas de verificação e validação.

Ao final da iteração, o projeto passou a contar com um MVP formalmente estruturado, um protótipo navegável representando suas principais funcionalidades e critérios definidos para orientar o fluxo de trabalho e a conclusão das entregas. Dessa maneira, a Iteração 4 consolidou os resultados da fase de Elaboração, estabelecendo uma base de requisitos, representação visual e organização do processo para dar continuidade ao desenvolvimento da plataforma na fase de Construção.

---

<!-- ISSUE10_AUP_INICIO -->
**Marco da fase de Elaboração:** a documentação e a apresentação do protótipo registram uma versão de trabalho, não o aceite formal de uma baseline arquitetural. Consulte o [registro de passagem de fase, riscos e aprovações pendentes](marcos_aup.md); os critérios divergentes e as decisões ainda abertas não podem ser tratados como automaticamente aprovados.
<!-- ISSUE10_AUP_FIM -->

## Evidências

### Representação de Requisitos

??? info "MVP estruturado para validação"
    <div class="hu-button-container">
        <a href="/visao/mvp/" class="hu-button">
            <span>Consultar MVP</span>
            <span class="hu-button-icon">→</span>
        </a>
    </div>

### Verificação e Validação

??? info "Prototipagem Interativa Navegável"
    Construção de telas e fluxos interativos no Figma para simular visualmente a navegação do produtor, visitante e administrador.

    <iframe style="border: 1px solid rgba(0, 0, 0, 0.1);" width="800" height="450" src="https://embed.figma.com/design/oBDkQHMsaFJiU97kxFL58w/Rede-Cafuringa-%E2%80%A2-MVP-mobile?node-id=0-1&m=dev&t=92FuBPjtkTss9O9e-1&embed-host=share" allowfullscreen></iframe>     

---

<!-- ISSUE11_ER_INICIO -->
A [síntese dos vídeos e das decisões de ER](registro_er.md) separa apresentação do protótipo, decisão de escopo e validação de comportamento. Testes de usabilidade com participantes e aceite específico dependem de evidência verificável.
<!-- ISSUE11_ER_FIM -->

### Correspondência entre representações e histórias

A Iteração 4 registra a construção e a apresentação de um protótipo navegável, abrangendo jornadas de visitantes, produtores e administradores. As fichas das HUs oferecem as seguintes referências visuais:

| Jornada | HUs com representação disponível | Limite da evidência da apresentação |
|---|---|---|
| Cadastro e acesso | [HU01](../historias/HU1.md), [HU02](../historias/HU2.md), [HU09](../historias/HU9.md) | Existem protótipos nas fichas, mas o registro da apresentação não individualiza as telas exibidas e o resultado da avaliação de cada fluxo. |
| Perfil do produtor | [HU12](../historias/HU12.md), [HU14](../historias/HU14.md) | Há representações associadas às histórias; não se deve presumir validação específica de cada critério. |
| Experiências e contato | [HU24](../historias/HU24.md), [HU39](../historias/HU39.md) | Existem protótipos de referência. O fluxo de autenticação da HU39 precisa ser comparado à decisão técnica do PR #77. |
| Administração | [HU03](../historias/HU3.md), [HU04](../historias/HU4.md) | Há representações das funcionalidades administrativas, sem comprovação individual de aceite na sessão. |


---

### Papel da apresentação do protótipo no marco de Elaboração

O [vídeo de apresentação do protótipo do MVP](https://www.youtube.com/watch?v=DCNR_vjC-uk), incorporado nesta página, registra a apresentação do trabalho de representação. A revisão com o cliente ocorreu em uma reunião intitulada **16/10/2026**, cujo vídeo foi posteriormente incorporado à [página da Iteração 6](iteracao6.md). A reunião tratou do protótipo, do cronograma e de decisões sobre o escopo de pagamentos. Essas são duas evidências distintas: **apresentação das representações** e **validação/discussão com o cliente**.

A equipe informa que o conjunto das telas do MVP foi apresentado ao cliente e que observações foram incorporadas. Para comprovar cada modificação no protótipo, ainda é necessário vincular apontamento, HU, versão e commit; o vídeo da Iteração 4, isoladamente, não prova aceite formal de cada tela.

---

## Vídeos Comprobatórios

A equipe ByteLab reuniu-se a 1 de outubro de 2026 para debater atualizações no cronograma, processos de desenvolvimento e validação de requisitos.

<iframe width="800" height="450" src="https://www.youtube.com/embed/yy58nDU2hmQ" title="Vídeo do YouTube" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

---

A equipe ByteLab reuniu-se a 8 de outubro de 2026 para definir os critérios de Definition of Ready (DoR) e Definition of Done (DoD) do projeto. Decidiram simplificar a documentação, removendo descrições extensas e adotando um formato de checklist baseado num modelo fornecido pelo professor.

<iframe width="800" height="450" src="https://www.youtube.com/embed/31ZtccoYXtQ" title="Vídeo do YouTube" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

---

O vídeo abaixo explica o nosso Protótipo do MVP da Rede Cafuringa.

<iframe width="800" height="450" src="https://www.youtube.com/embed/DCNR_vjC-uk" title="Vídeo de apresentação do Protótipo do MVP" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


