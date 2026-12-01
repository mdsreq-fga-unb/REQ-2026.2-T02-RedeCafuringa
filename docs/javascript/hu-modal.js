/* Visualização em pop-up das HUs do backlog (Cards e Tabela).
 * Mantém os links originais como alternativa caso o JavaScript falhe.
 * Lê sempre a página compilada da HU: não duplica dados nem critérios.
 */
(function () {
  "use strict";

  const HU_PATH = /(?:^|\/)historias\/HU\d+\/?(?:index\.html)?$/i;
  let dialog;
  let body;
  let fullLink;
  let closeButton;
  let lastFocus;
  let pendingRequest;
  let currentRequest = 0;

  function isHu(url) {
    try {
      const parsed = new URL(url, location.href);
      return parsed.origin === location.origin && HU_PATH.test(parsed.pathname);
    } catch (_) {
      return false;
    }
  }

  function ensureDialog() {
    if (dialog && dialog.isConnected) return dialog;

    dialog = document.createElement("dialog");
    dialog.className = "hu-dialog";
    dialog.setAttribute("aria-label", "Detalhes da história de usuário");

    const header = document.createElement("div");
    header.className = "hu-dialog__header";

    const label = document.createElement("strong");
    label.className = "hu-dialog__label";
    label.textContent = "História de usuário";
    header.appendChild(label);

    const actions = document.createElement("div");
    actions.className = "hu-dialog__actions";

    fullLink = document.createElement("a");
    fullLink.className = "hu-dialog__full";
    fullLink.textContent = "Página completa";
    fullLink.title = "Abrir a história em sua página original";
    actions.appendChild(fullLink);

    closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "hu-dialog__close";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", "Fechar detalhes da história");
    closeButton.addEventListener("click", () => dialog.close());
    actions.appendChild(closeButton);
    header.appendChild(actions);

    body = document.createElement("div");
    body.className = "hu-dialog__body md-typeset";
    body.setAttribute("aria-live", "polite");
    body.setAttribute("aria-busy", "false");

    dialog.appendChild(header);
    dialog.appendChild(body);
    document.body.appendChild(dialog);

    dialog.addEventListener("close", () => {
      if (pendingRequest) pendingRequest.abort();
      currentRequest += 1;
      body.replaceChildren();
      if (lastFocus && lastFocus.isConnected && typeof lastFocus.focus === "function") {
        lastFocus.focus();
      }
      lastFocus = null;
    });

    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) {
        dialog.close();
      }
    });
    return dialog;
  }

  function rebaseUrls(content, baseUrl) {
    for (const element of content.querySelectorAll("[href], [src], [poster], [srcset]")) {
      for (const attr of ["href", "src", "poster"]) {
        const raw = element.getAttribute(attr);
        if (!raw || /^(?:data:|javascript:|mailto:|tel:)/i.test(raw)) continue;
        // Navegação local no documento deve rolar dentro do pop-up.
        if (attr === "href" && raw.startsWith("#")) {
          element.dataset.huAnchor = decodeURIComponent(raw.slice(1));
          continue;
        }
        element.setAttribute(attr, new URL(raw, baseUrl).href);
      }
      // Cobre imagens responsivas produzidas por plugins ou Markdown estendido.
      const srcset = element.getAttribute("srcset");
      if (srcset && !srcset.startsWith("data:")) {
        element.setAttribute("srcset", srcset.split(",").map((part) => {
          const trimmed = part.trim();
          const match = /^(\S+)(\s+.*)?$/.exec(trimmed);
          return match ? new URL(match[1], baseUrl).href + (match[2] || "") : trimmed;
        }).join(", "));
      }
    }
    return content;
  }

  function showMessage(message) {
    const note = document.createElement("p");
    note.className = "hu-dialog__message";
    note.textContent = message;
    body.replaceChildren(note);
  }

  // Guarda qual HU está aberta no pop-up: links de requisito levam a outra
  // página, e o breadcrumb (hu-breadcrumb.js) precisa saber de onde vieram.
  function rememberContext(target) {
    const match = /(HU\d+)\/?(?:index\.html)?$/i.exec(target.pathname);
    if (!match) return;
    try {
      sessionStorage.setItem("hu-breadcrumb-context", JSON.stringify({
        label: match[1].toUpperCase(),
        url: target.pathname.replace(/index\.html$/i, "").replace(/\/?$/, "/")
      }));
    } catch (_) {
      /* sem armazenamento: o breadcrumb apenas não inclui a HU */
    }
  }

  async function openHu(url) {
    ensureDialog();
    if (pendingRequest) pendingRequest.abort();
    const requestId = ++currentRequest;
    pendingRequest = new AbortController();
    const target = new URL(url, location.href);
    rememberContext(target);
    fullLink.href = target.href;
    fullLink.setAttribute("aria-label", "Abrir página completa da história de usuário");
    body.setAttribute("aria-busy", "true");
    showMessage("Carregando a história de usuário…");
    body.scrollTop = 0;
    if (!dialog.open) {
      lastFocus = document.activeElement;
      dialog.showModal();
      closeButton.focus();
    }

    try {
      const response = await fetch(target.href, {
        signal: pendingRequest.signal,
        headers: { "Accept": "text/html" }
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const markup = await response.text();
      if (requestId !== currentRequest || !dialog.open) return;
      const parsed = new DOMParser().parseFromString(markup, "text/html");
      const source = parsed.querySelector(".md-content__inner");
      if (!source) throw new Error("Conteúdo da HU não encontrado");
      const imported = document.importNode(source, true);
      rebaseUrls(imported, response.url || target.href);
      body.replaceChildren(imported);
      body.scrollTop = 0;
    } catch (error) {
      if (error.name !== "AbortError" && requestId === currentRequest) {
        showMessage("Não foi possível carregar esta HU. Use 'Página completa' para acessá-la normalmente.");
      }
    } finally {
      if (requestId === currentRequest) body.setAttribute("aria-busy", "false");
    }
  }

  // Delegação de eventos: cobre cards gerados, tabela criada em JS e links
  // de outras histórias presentes dentro do próprio pop-up.
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey) return;
    const anchor = event.target.closest("a[href]");
    if (anchor && anchor.closest(".hu-dialog__body") && anchor.dataset.huAnchor !== undefined) {
      event.preventDefault();
      const id = anchor.dataset.huAnchor;
      const target = Array.from(body.querySelectorAll("[id]")).find((el) => el.id === id);
      if (target) target.scrollIntoView({ block: "start" });
      return;
    }
    if (anchor && (anchor.closest(".hu-catalog") || anchor.closest(".hu-dialog__body"))) {
      if (!anchor.hasAttribute("download") && anchor.target !== "_blank" && isHu(anchor.href)) {
        event.preventDefault();
        openHu(anchor.href);
      }
      return;
    }
    // Também abre ao clicar na área vazia de um card, sem alterar outros links.
    if (!anchor && event.target.closest(".hu-catalog > .hu-card")) {
      const card = event.target.closest(".hu-catalog > .hu-card");
      if (event.target.closest("button, input, select, textarea, summary, details")) return;
      const detail = card.querySelector("a.hu-card-title-link[href]");
      if (detail && isHu(detail.href)) {
        event.preventDefault();
        openHu(detail.href);
      }
    }
  });
})();
