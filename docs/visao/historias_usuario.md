
<span class="version-badge">Unidade 02</span>


<section class="hu-filters" id="hu-filters" aria-label="Pesquisar e filtrar histórias de usuário">
  <div class="hu-filters__grid">
    <div class="hu-filters__field hu-filters__field--search">
      <label for="hu-search">Buscar história</label>
      <input id="hu-search" type="search" placeholder="Ex.: HU09, cadastro, produtor" autocomplete="off">
    </div>
    <div class="hu-filters__field">
      <label for="hu-status-filter">Situação</label>
      <select id="hu-status-filter">
        <option value="">Todas</option>
        <option value="execucao">Em execução</option>
        <option value="concluida">Concluído</option>
        <option value="planejada">Planejado</option>
      </select>
    </div>
    <div class="hu-filters__field">
      <label for="hu-priority-filter">Prioridade</label>
      <select id="hu-priority-filter">
        <option value="">Todas</option>
        <option value="alta">Alta</option>
        <option value="media">Média</option>
        <option value="baixa">Baixa</option>
      </select>
    </div>
    <div class="hu-filters__field">
      <label for="hu-mvp-filter">Escopo</label>
      <select id="hu-mvp-filter">
        <option value="">Todas</option>
        <option value="sim">MVP</option>
        <option value="nao">Fora do MVP</option>
      </select>
    </div>
    <div class="hu-filters__field">
      <label for="hu-iteration-filter">Iteração</label>
      <select id="hu-iteration-filter">
        <option value="">Todas as iterações</option>
        <option value="6">Iteração 6</option>
        <option value="7">Iteração 7</option>
        <option value="8">Iteração 8</option>
        <option value="9">Iteração 9</option>
      </select>
    </div>
    <div class="hu-filters__field">
      <label for="hu-sort-filter">Priorização</label>
      <select id="hu-sort-filter">
        <option value="">Priorização atual (1º → 21º)</option>
        <option value="numero">Sem priorização (número das HUs)</option>
        <option value="desc">Priorização inversa (21º → 1º)</option>
      </select>
    </div>
  </div>
  <div class="hu-filters__footer">
    <p id="hu-results-count" role="status" aria-live="polite" aria-atomic="true">49 histórias disponíveis</p>
    <button id="hu-reset" type="button">Limpar filtros</button>
  </div>
</section>


<div class="section-cards hu-catalog">
<!-- REQUISITOS_CARDS_AUTO_INICIO -->
<div class="hu-card" data-priority-order="1" data-iteration="6" data-rf="RF01" data-rnfs="RNF03 RNF04 RNF05 RNF07 RNF08 RNF10 RNF11 RNF12 RNF15" data-regras="RN01 RN02 RN05 RN08" data-cps="CP1" data-oes="OE2" data-dependencias="" data-dependencias-status="nenhuma" data-responsavel="Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 6">1º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao6/" title="Ver evidências da Iteração 6">Iteração 6</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU1/">HU01 — Cadastrar perfil de consumidor</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> Nenhuma identificada</span>
      <span><strong>Responsável:</strong> Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="2" data-iteration="6" data-rf="RF02" data-rnfs="RNF03 RNF04 RNF07 RNF08 RNF11 RNF15" data-regras="RN01 RN02 RN05 RN07 RN08 RN09" data-cps="CP1" data-oes="OE2" data-dependencias="" data-dependencias-status="nenhuma" data-responsavel="Luccas Rodrigues, Pedro Augusto, Lucas Gabriel e Ítalo Alves" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 6">2º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao6/" title="Ver evidências da Iteração 6">Iteração 6</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU2/">HU02 — Cadastrar perfil de produtor</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> Nenhuma identificada</span>
      <span><strong>Responsável:</strong> Luccas Rodrigues, Pedro Augusto, Lucas Gabriel e Ítalo Alves</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="3" data-iteration="6" data-rf="RF09" data-rnfs="RNF03 RNF08 RNF10 RNF11" data-regras="RN01 RN05" data-cps="CP1" data-oes="OE1" data-dependencias="HU01 HU02" data-dependencias-status="proposta" data-responsavel="Pedro Luiz, Ítalo Alves e Pedro Augusto" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 6">3º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao6/" title="Ver evidências da Iteração 6">Iteração 6</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU9/">HU09 — Autenticar usuário</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU1/">HU01</a>, <a href="../historias/HU2/">HU02</a></span>
      <span><strong>Responsável:</strong> Pedro Luiz, Ítalo Alves e Pedro Augusto</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="4" data-iteration="6" data-rf="RF12" data-rnfs="RNF03 RNF04 RNF05 RNF07 RNF08 RNF10 RNF11" data-regras="RN01 RN02 RN07 RN09" data-cps="CP1" data-oes="OE2" data-dependencias="HU02 HU09" data-dependencias-status="proposta" data-responsavel="Ítalo Alves e Lucas Gabriel" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Média</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 6">4º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao6/" title="Ver evidências da Iteração 6">Iteração 6</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU12/">HU12 — Registrar trajetória do produtor</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU2/">HU02</a>, <a href="../historias/HU9/">HU09</a></span>
      <span><strong>Responsável:</strong> Ítalo Alves e Lucas Gabriel</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="5" data-iteration="6" data-rf="RF03" data-rnfs="RNF03 RNF04 RNF07 RNF08 RNF10 RNF11 RNF12" data-regras="RN01 RN03 RN05" data-cps="CP1" data-oes="OE2" data-dependencias="HU09" data-dependencias-status="proposta" data-responsavel="Ítalo Alves, Lucas Gabriel e Pedro Luiz" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Média</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 6">5º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao6/" title="Ver evidências da Iteração 6">Iteração 6</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU3/">HU03 — Cadastrar usuário administrador</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU9/">HU09</a></span>
      <span><strong>Responsável:</strong> Ítalo Alves, Lucas Gabriel e Pedro Luiz</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="6" data-iteration="6" data-rf="RF04" data-rnfs="RNF03 RNF04 RNF05 RNF08 RNF11 RNF12" data-regras="RN01 RN03" data-cps="CP1" data-oes="OE2" data-dependencias="HU01 HU02 HU03 HU09" data-dependencias-status="proposta" data-responsavel="Pedro Luiz e Lucas Gabriel" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Média</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 6">6º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao6/" title="Ver evidências da Iteração 6">Iteração 6</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU4/">HU04 — Consultar usuários cadastrados</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU1/">HU01</a>, <a href="../historias/HU2/">HU02</a>, <a href="../historias/HU3/">HU03</a>, <a href="../historias/HU9/">HU09</a></span>
      <span><strong>Responsável:</strong> Pedro Luiz e Lucas Gabriel</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="7" data-iteration="6" data-rf="RF10" data-rnfs="RNF03 RNF08 RNF10 RNF11" data-regras="RN05" data-cps="CP1" data-oes="OE1" data-dependencias="HU09" data-dependencias-status="proposta" data-responsavel="Ítalo Alves e Pedro Augusto" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Média</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 6">7º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao6/" title="Ver evidências da Iteração 6">Iteração 6</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU10/">HU10 — Recuperar acesso à conta</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU9/">HU09</a></span>
      <span><strong>Responsável:</strong> Ítalo Alves e Pedro Augusto</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="8" data-iteration="7" data-rf="RF15" data-rnfs="RNF03 RNF04 RNF07 RNF08 RNF15" data-regras="RN01 RN02 RN09 RN11" data-cps="CP2" data-oes="OE2" data-dependencias="HU02 HU09" data-dependencias-status="proposta" data-responsavel="Lucas Gabriel e Ítalo Alves" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 7">8º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao7/" title="Ver evidências da Iteração 7">Iteração 7</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU15/">HU15 — Cadastrar produto</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU2/">HU02</a>, <a href="../historias/HU9/">HU09</a></span>
      <span><strong>Responsável:</strong> Lucas Gabriel e Ítalo Alves</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="9" data-iteration="7" data-rf="RF19" data-rnfs="RNF01 RNF02 RNF04 RNF05 RNF06 RNF10" data-regras="RN10 RN15" data-cps="CP2" data-oes="OE2" data-dependencias="HU15" data-dependencias-status="proposta" data-responsavel="Pedro Luiz, Pedro Augusto, Lucas Gabriel e Ítalo Alves" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 7">9º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao7/" title="Ver evidências da Iteração 7">Iteração 7</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU19/">HU19 — Consultar catálogo de produtos</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU15/">HU15</a></span>
      <span><strong>Responsável:</strong> Pedro Luiz, Pedro Augusto, Lucas Gabriel e Ítalo Alves</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="10" data-iteration="7" data-rf="RF20" data-rnfs="RNF01 RNF02 RNF04 RNF05 RNF06 RNF10 RNF11" data-regras="RN09 RN11" data-cps="CP2" data-oes="OE2" data-dependencias="HU15 HU19" data-dependencias-status="proposta" data-responsavel="Pedro Luiz, Pedro Augusto, Lucas Gabriel e Ítalo Alves" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 7">10º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao7/" title="Ver evidências da Iteração 7">Iteração 7</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU20/">HU20 — Consultar detalhes do produto</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU15/">HU15</a>, <a href="../historias/HU19/">HU19</a></span>
      <span><strong>Responsável:</strong> Pedro Luiz, Pedro Augusto, Lucas Gabriel e Ítalo Alves</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="11" data-iteration="7" data-rf="RF21" data-rnfs="RNF03 RNF04 RNF07 RNF08 RNF15" data-regras="RN01 RN02 RN09 RN11" data-cps="CP3" data-oes="OE2" data-dependencias="HU02 HU09" data-dependencias-status="proposta" data-responsavel="Lucas Gabriel, Ítalo Alves e Pedro Augusto" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 7">11º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao7/" title="Ver evidências da Iteração 7">Iteração 7</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU21/">HU21 — Cadastrar experiência</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU2/">HU02</a>, <a href="../historias/HU9/">HU09</a></span>
      <span><strong>Responsável:</strong> Lucas Gabriel, Ítalo Alves e Pedro Augusto</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="12" data-iteration="8" data-rf="RF24" data-rnfs="RNF01 RNF02 RNF03 RNF04 RNF06 RNF15" data-regras="RN10 RN15" data-cps="CP3" data-oes="OE2" data-dependencias="HU21" data-dependencias-status="proposta" data-responsavel="Pedro Augusto e Lucas Gabriel" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 8">12º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao8/" title="Ver evidências da Iteração 8">Iteração 8</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU24/">HU24 — Consultar catálogo de experiências</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU21/">HU21</a></span>
      <span><strong>Responsável:</strong> Pedro Augusto e Lucas Gabriel</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="13" data-iteration="9" data-rf="RF36" data-rnfs="RNF01 RNF02 RNF03 RNF04 RNF05 RNF06 RNF12" data-regras="RN15" data-cps="CP4" data-oes="OE2" data-dependencias="HU02 HU15 HU19 HU21 HU24" data-dependencias-status="proposta" data-responsavel="Pedro Augusto e Lucas Gabriel" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 9">13º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao9/" title="Ver evidências da Iteração 9">Iteração 9</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU36/">HU36 — Buscar ofertas</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU2/">HU02</a>, <a href="../historias/HU15/">HU15</a>, <a href="../historias/HU19/">HU19</a>, <a href="../historias/HU21/">HU21</a>, <a href="../historias/HU24/">HU24</a></span>
      <span><strong>Responsável:</strong> Pedro Augusto e Lucas Gabriel</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="14" data-iteration="8" data-rf="RF14" data-rnfs="RNF01 RNF02 RNF03 RNF04 RNF06 RNF11" data-regras="RN07 RN09 RN11 RN16" data-cps="CP1" data-oes="OE2" data-dependencias="HU02 HU12" data-dependencias-status="proposta" data-responsavel="Luccas Rodrigues, Lucas Gabriel e Ítalo Alves" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Média</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 8">14º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao8/" title="Ver evidências da Iteração 8">Iteração 8</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU14/">HU14 — Consultar perfil de produtor</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU2/">HU02</a>, <a href="../historias/HU12/">HU12</a></span>
      <span><strong>Responsável:</strong> Luccas Rodrigues, Lucas Gabriel e Ítalo Alves</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="15" data-iteration="8" data-rf="RF39" data-rnfs="RNF04 RNF05 RNF08 RNF10 RNF11 RNF12" data-regras="RN17" data-cps="CP5" data-oes="OE3" data-dependencias="HU02 HU14" data-dependencias-status="proposta" data-responsavel="Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 8">15º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao8/" title="Ver evidências da Iteração 8">Iteração 8</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU39/">HU39 — Disponibilizar contato direto</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU2/">HU02</a>, <a href="../historias/HU14/">HU14</a></span>
      <span><strong>Responsável:</strong> Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="16" data-iteration="9" data-rf="RF44" data-rnfs="RNF03 RNF04 RNF05 RNF07 RNF08 RNF10 RNF11" data-regras="RN19" data-cps="CP6" data-oes="OE3" data-dependencias="HU09 HU21 HU24" data-dependencias-status="proposta" data-responsavel="Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Média</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 9">16º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao9/" title="Ver evidências da Iteração 9">Iteração 9</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU44/">HU44 — Solicitar pré-reserva de experiência</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU9/">HU09</a>, <a href="../historias/HU21/">HU21</a>, <a href="../historias/HU24/">HU24</a></span>
      <span><strong>Responsável:</strong> Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="17" data-iteration="9" data-rf="RF45" data-rnfs="RNF04 RNF05 RNF08 RNF10 RNF11" data-regras="RN20" data-cps="CP6" data-oes="OE3" data-dependencias="HU44" data-dependencias-status="proposta" data-responsavel="Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 9">17º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao9/" title="Ver evidências da Iteração 9">Iteração 9</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU45/">HU45 — Consultar pré-reserva</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU44/">HU44</a></span>
      <span><strong>Responsável:</strong> Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="18" data-iteration="9" data-rf="RF46" data-rnfs="RNF03 RNF04 RNF05 RNF08 RNF10 RNF11" data-regras="RN21 RN23" data-cps="CP6" data-oes="OE3" data-dependencias="HU44 HU45" data-dependencias-status="proposta" data-responsavel="Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 9">18º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao9/" title="Ver evidências da Iteração 9">Iteração 9</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU46/">HU46 — Cancelar pré-reserva</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU44/">HU44</a>, <a href="../historias/HU45/">HU45</a></span>
      <span><strong>Responsável:</strong> Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="19" data-iteration="9" data-rf="RF47" data-rnfs="RNF03 RNF04 RNF05 RNF08 RNF10 RNF11" data-regras="RN22 RN23" data-cps="CP6" data-oes="OE3" data-dependencias="HU02 HU44" data-dependencias-status="proposta" data-responsavel="Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Média</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 9">19º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao9/" title="Ver evidências da Iteração 9">Iteração 9</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU47/">HU47 — Responder pré-reserva de experiência</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU2/">HU02</a>, <a href="../historias/HU44/">HU44</a></span>
      <span><strong>Responsável:</strong> Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="20" data-iteration="9" data-rf="RF48" data-rnfs="RNF03 RNF05 RNF10 RNF11 RNF12" data-regras="RN22" data-cps="CP6" data-oes="OE3" data-dependencias="HU44 HU47" data-dependencias-status="proposta" data-responsavel="Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Média</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 9">20º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao9/" title="Ver evidências da Iteração 9">Iteração 9</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU48/">HU48 — Notificar alteração de pré-reserva</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU44/">HU44</a>, <a href="../historias/HU47/">HU47</a></span>
      <span><strong>Responsável:</strong> Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-priority-order="21" data-iteration="9" data-rf="RF49" data-rnfs="RNF03 RNF04 RNF05 RNF08 RNF10 RNF11 RNF13" data-regras="RN17 RN20 RN23" data-cps="CP6" data-oes="OE3" data-dependencias="HU12 HU21 HU47" data-dependencias-status="proposta" data-responsavel="Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-concluida">Concluído</span>
      <span class="hu-status hu-status-mvp">MVP</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
      <span class="hu-status hu-status-ordem" title="Ordem de implementação — Iteração 9">21º</span>
      <a class="hu-status hu-status-iteracao" href="../evidencias/iteracao9/" title="Ver evidências da Iteração 9">Iteração 9</a>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU49/">HU49 — Pagar sinal da pré-reserva por Pix</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> <a href="../historias/HU12/">HU12</a>, <a href="../historias/HU21/">HU21</a>, <a href="../historias/HU47/">HU47</a></span>
      <span><strong>Responsável:</strong> Pedro Luiz, Lucas Gabriel, Pedro Augusto e Ítalo Alves</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF05" data-rnfs="RNF03 RNF08 RNF11" data-regras="RN01 RN03 RN04" data-cps="CP1" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU5/">HU05 — Excluir usuário</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF06" data-rnfs="RNF01 RNF02 RNF03 RNF04 RNF05 RNF06 RNF10 RNF11 RNF12 RNF14" data-regras="RN01 RN07 RN09 RN10 RN11 RN15 RN16" data-cps="CP2 CP3" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU6/">HU06 — Consultar conteúdos cadastrados</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF07" data-rnfs="RNF03 RNF08 RNF10 RNF11" data-regras="RN01 RN03 RN04 RN10" data-cps="CP2 CP3" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU7/">HU07 — Remover conteúdo inadequado</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF08" data-rnfs="RNF03 RNF07 RNF08" data-regras="RN03 RN13" data-cps="CP3" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU8/">HU08 — Atualizar informações institucionais</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF11" data-rnfs="RNF03 RNF08 RNF10 RNF11" data-regras="RN01 RN06" data-cps="CP1" data-oes="OE1" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU11/">HU11 — Excluir conta</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF13" data-rnfs="RNF03 RNF04 RNF07 RNF08 RNF11" data-regras="RN01 RN02 RN07" data-cps="CP1" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Média</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU13/">HU13 — Atualizar perfil de produtor</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF16" data-rnfs="RNF03 RNF04 RNF07 RNF08 RNF11" data-regras="RN01 RN09 RN10 RN11" data-cps="CP2" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Média</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU16/">HU16 — Atualizar produto</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF17" data-rnfs="RNF03 RNF04 RNF08 RNF11" data-regras="RN01 RN09 RN10" data-cps="CP2" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU17/">HU17 — Excluir produto</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF18" data-rnfs="RNF03 RNF04 RNF07 RNF08" data-regras="RN09 RN10" data-cps="CP2" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Média</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU18/">HU18 — Informar disponibilidade de produto</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF22" data-rnfs="RNF03 RNF04 RNF07 RNF08 RNF15" data-regras="RN01 RN09 RN10 RN11" data-cps="CP3" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Média</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU22/">HU22 — Atualizar experiência</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF23" data-rnfs="RNF03 RNF08" data-regras="RN01 RN06 RN09 RN10" data-cps="CP3" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU23/">HU23 — Excluir experiência</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF25" data-rnfs="RNF01 RNF02 RNF03 RNF04 RNF06 RNF11 RNF15" data-regras="RN09 RN10 RN11" data-cps="CP3" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU25/">HU25 — Consultar detalhes da experiência</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF26" data-rnfs="RNF03 RNF07 RNF08 RNF15" data-regras="RN01 RN02 RN09 RN11 RN13" data-cps="CP3" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Média</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU26/">HU26 — Cadastrar evento</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF27" data-rnfs="RNF03 RNF07 RNF08 RNF15" data-regras="RN01 RN09 RN10 RN11 RN13" data-cps="CP3" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU27/">HU27 — Atualizar evento</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF28" data-rnfs="RNF03 RNF08" data-regras="RN01 RN06 RN09 RN10 RN13" data-cps="CP3" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU28/">HU28 — Excluir evento</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF29" data-rnfs="RNF01 RNF02 RNF03 RNF04 RNF06 RNF15" data-regras="RN09 RN10 RN11 RN13 RN15 RN16" data-cps="CP3" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Média</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU29/">HU29 — Consultar catálogo de eventos</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF30" data-rnfs="RNF01 RNF02 RNF03 RNF04 RNF06 RNF11 RNF15" data-regras="RN09 RN10 RN11 RN13 RN16" data-cps="CP3" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Média</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU30/">HU30 — Consultar detalhes do evento</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF31" data-rnfs="RNF02 RNF03 RNF08 RNF11" data-regras="RN01 RN02 RN09 RN11" data-cps="CP2 CP3" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU31/">HU31 — Auxiliar cadastro de ofertas</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF32" data-rnfs="RNF04 RNF05 RNF06 RNF12" data-regras="RN13" data-cps="CP3" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU32/">HU32 — Apresentar informações da Cafuringa</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF33" data-rnfs="RNF04 RNF05 RNF12" data-regras="RN14" data-cps="CP3" data-oes="OE1" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU33/">HU33 — Consultar guia de boas práticas</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF34" data-rnfs="RNF03 RNF10 RNF11 RNF12" data-regras="RN15" data-cps="CP4" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU34/">HU34 — Notificar novos eventos</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF35" data-rnfs="RNF04 RNF05 RNF06 RNF10 RNF12" data-regras="RN16" data-cps="CP4" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Alta</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU35/">HU35 — Visualizar ofertas no mapa</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF37" data-rnfs="RNF01 RNF02 RNF03 RNF04 RNF05 RNF06 RNF12" data-regras="RN15" data-cps="CP4" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Média</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU37/">HU37 — Filtrar ofertas</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF38" data-rnfs="RNF01 RNF02 RNF03 RNF04 RNF06 RNF15" data-regras="RN09 RN15 RN16" data-cps="CP1 CP2 CP3" data-oes="OE2" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Média</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU38/">HU38 — Buscar ofertas por localização</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF40" data-rnfs="RNF03 RNF04 RNF05 RNF08 RNF09 RNF10 RNF11" data-regras="RN18" data-cps="CP5" data-oes="OE3" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU40/">HU40 — Enviar feedback</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF41" data-rnfs="RNF04 RNF05 RNF08 RNF09 RNF11 RNF12" data-regras="RN18" data-cps="CP5" data-oes="OE3" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU41/">HU41 — Visualizar feedback</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF42" data-rnfs="RNF03 RNF04 RNF05 RNF08 RNF09 RNF11" data-regras="RN18" data-cps="CP5" data-oes="OE3" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU42/">HU42 — Editar feedback</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>

<div class="hu-card" data-rf="RF43" data-rnfs="RNF03 RNF04 RNF05 RNF08 RNF09 RNF11" data-regras="RN18" data-cps="CP5" data-oes="OE3" data-dependencias="" data-dependencias-status="pendente" data-responsavel="A definir" data-revisor="Equipe ByteLab">
  <div class="hu-card-header">
    <div class="hu-card-status">
      <span class="hu-status hu-status-planejada">Planejado</span>
      <span class="hu-status hu-status-prioridade">Baixa</span>
    </div>
    <h3><a class="hu-card-title-link" href="../historias/HU43/">HU43 — Excluir feedback</a></h3>
    <div class="hu-card-planning">
      <span><strong>Dependências:</strong> A mapear</span>
      <span><strong>Responsável:</strong> A definir</span>
      <span><strong>Revisor:</strong> Equipe ByteLab</span>
    </div>
  </div>
</div>
<!-- REQUISITOS_CARDS_AUTO_FIM -->
</div>

<p id="hu-empty" class="hu-empty" hidden>Nenhuma história corresponde à busca. Experimente outros termos ou limpe os filtros.</p>
