/* Breadcrumb de navegação a partir do Backlog.
 * Quem abre uma HU e segue links (requisitos, regras, iterações...) vê o
 * caminho percorrido (Backlog › HU › página atual) e volta a qualquer etapa
 * sem passar pelo menu. O caminho vive só na aba (sessionStorage) e some
 * quando a pessoa sai desse fluxo. Sem JavaScript, nada muda na página.
 */
(function () {
  "use strict";

  const TRAIL_KEY = "hu-breadcrumb-trail";
  const CONTEXT_KEY = "hu-breadcrumb-context";
  const BACKLOG = /\/visao\/historias_usuario\/?(?:index\.html)?$/i;
  const HU = /\/visao\/historias\/(HU\d+)\/?(?:index\.html)?$/i;

  function read(key) {
    try {
      return JSON.parse(sessionStorage.getItem(key) || "null");
    } catch (_) {
      return null;
    }
  }

  function write(key, value) {
    try {
      if (value === null) sessionStorage.removeItem(key);
      else sessionStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      /* armazenamento indisponível: segue sem breadcrumb persistente */
    }
  }

  function normalize(path) {
    return path.replace(/index\.html$/i, "").replace(/\/?$/, "/");
  }

  function referrerPath() {
    try {
      const ref = new URL(document.referrer);
      return ref.origin === location.origin ? normalize(ref.pathname) : null;
    } catch (_) {
      return null;
    }
  }

  function pageLabel() {
    const heading = document.querySelector(".md-content__inner h1");
    const text = heading ? heading.textContent.replace(/¶/g, "").trim() : "";
    return text || document.title.split(" - ")[0];
  }

  function backlogUrl(path) {
    const index = path.toLowerCase().indexOf("/visao/");
    return path.slice(0, index + "/visao/".length) + "historias_usuario/";
  }

  function buildTrail() {
    const path = normalize(location.pathname);
    const huMatch = HU.exec(path);

    if (BACKLOG.test(path)) {
      write(CONTEXT_KEY, null);
      return [{ label: "Backlog", url: path }];
    }
    if (huMatch) {
      return [
        { label: "Backlog", url: backlogUrl(path) },
        { label: huMatch[1].toUpperCase(), url: path },
      ];
    }

    const trail = read(TRAIL_KEY) || [];
    // Voltar pelo navegador ou revisitar uma etapa: corta o caminho nela.
    const known = trail.findIndex((step) => step.url === path);
    if (known >= 0) return trail.slice(0, known + 1);

    const here = { label: pageLabel(), url: path };
    const from = referrerPath();

    // Link aberto pelo pop-up de HU no Backlog: a HU ainda não estava no caminho.
    const context = read(CONTEXT_KEY);
    if (from && BACKLOG.test(from) && context) {
      return [
        { label: "Backlog", url: from },
        { label: context.label, url: context.url },
        here,
      ];
    }

    const parent = from ? trail.findIndex((step) => step.url === from) : -1;
    if (parent >= 0) return trail.slice(0, parent + 1).concat(here);
    return [];
  }

  function render(trail) {
    const container = document.querySelector(".md-content__inner");
    if (!container || trail.length < 2) return;

    const nav = document.createElement("nav");
    nav.className = "hu-breadcrumb";
    nav.setAttribute("aria-label", "Caminho percorrido a partir do Backlog");
    const list = document.createElement("ol");

    trail.forEach((step, index) => {
      const item = document.createElement("li");
      if (index === trail.length - 1) {
        const current = document.createElement("span");
        current.textContent = step.label;
        current.setAttribute("aria-current", "page");
        item.appendChild(current);
      } else {
        const link = document.createElement("a");
        link.href = step.url;
        link.textContent = step.label;
        item.appendChild(link);
      }
      list.appendChild(item);
    });

    nav.appendChild(list);
    container.insertBefore(nav, container.firstChild);
  }

  const trail = buildTrail();
  write(TRAIL_KEY, trail.length ? trail : null);
  render(trail);
})();
