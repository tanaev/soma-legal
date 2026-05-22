// Soma — legal pages renderer
// Reads window.LEGAL_CONTENT[docType][lang] and builds the document DOM.
// Locale is stored in localStorage and reflected in the URL hash (#lang=uk).

(function () {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));

  function applyUI(lang) {
    const ui = window.LEGAL_UI[lang] || window.LEGAL_UI.en;
    const docType = window.__DOC_TYPE__;
    $$("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      // map crumb based on doc
      if (k === "crumb") {
        el.textContent = (docType === "privacy") ? ui["crumb-privacy"] : ui["crumb-terms"];
        return;
      }
      if (ui[k] != null) el.textContent = ui[k];
    });
    // page language attr — affects browser hyphenation / fonts
    document.documentElement.setAttribute("lang", lang);
    // direction (all our 12 are LTR for now)
    document.documentElement.setAttribute("dir", "ltr");
  }

  function setLang(lang) {
    if (!window.LEGAL_LOCALES.some(l => l.code === lang)) lang = "en";
    try { localStorage.setItem("legal:lang", lang); } catch (_) {}
    // reflect in URL hash without scrolling
    const newHash = "#lang=" + lang;
    if (location.hash !== newHash) {
      history.replaceState(null, "", location.pathname + location.search + newHash);
    }
    renderActive(lang);
  }

  function readLangFromHash() {
    const m = (location.hash || "").match(/lang=([a-zA-Z-]+)/);
    if (!m) return null;
    const code = m[1];
    return window.LEGAL_LOCALES.some(l => l.code === code) ? code : null;
  }

  function buildLangMenu(activeLang) {
    const menu = $("#langMenu");
    menu.innerHTML = "";
    window.LEGAL_LOCALES.forEach((loc) => {
      const b = document.createElement("button");
      b.setAttribute("role", "option");
      b.dataset.lang = loc.code;
      if (loc.code === activeLang) b.classList.add("active");
      b.innerHTML = `<span class="flag">${loc.flag}</span><span class="name">${loc.name}</span><span class="code">${loc.code}</span>`;
      b.addEventListener("click", () => {
        setLang(loc.code);
        $("#langWrap").classList.remove("open");
        $("#langBtn").setAttribute("aria-expanded", "false");
      });
      menu.appendChild(b);
    });
    const loc = window.LEGAL_LOCALES.find(l => l.code === activeLang) || window.LEGAL_LOCALES[0];
    $("#langCurFlag").textContent = loc.flag;
    $("#langCurName").textContent = loc.name;
  }

  function renderActive(lang) {
    const docType = window.__DOC_TYPE__;
    const root = window.LEGAL_CONTENT[docType];
    const data = root[lang] || root.en;

    const ui = window.LEGAL_UI[lang] || window.LEGAL_UI.en;
    const doc = $("#doc");

    const sectionsHTML = data.sections.map((s) => {
      const idAttr = s.id ? ` id="s-${s.id}"` : "";
      return `<section${idAttr}>
        <h2><span class="n">§ ${s.n}</span><span class="t">${s.h}</span></h2>
        ${s.body}
      </section>`;
    }).join("\n");

    const tldrHTML = (data.tldr && data.tldr.length)
      ? `<div class="tldr">
          <h3>${ui["tldr-h"]}</h3>
          <ul>${data.tldr.map(li => `<li>${li}</li>`).join("")}</ul>
        </div>`
      : "";

    const metaHTML = `<div class="meta">
        <span><b>${ui["effective"]}:</b> ${data.effective}</span>
        <span><b>${ui["updated"]}:</b> ${data.updated}</span>
        <span><b>${ui["version"]}:</b> ${data.version || "1.0"}</span>
      </div>`;

    const contactHTML = data.contact ? `
      <div class="contact-card">
        <h3>${ui["contact-h"]}</h3>
        ${Object.entries(data.contact).map(([k, v]) => `
          <div class="row"><div class="k">${k}</div><div class="v">${v}</div></div>
        `).join("")}
      </div>` : "";

    doc.innerHTML = `
      <div class="eyebrow">${data.eyebrow}</div>
      <h1 class="title">${data.title}</h1>
      <p class="lede">${data.lede}</p>
      ${metaHTML}
      ${tldrHTML}
      <div class="body">
        ${sectionsHTML}
        ${contactHTML}
      </div>
    `;

    applyUI(lang);
    buildLangMenu(lang);

    // Update <title> & description with translated title
    document.title = `${data.title} · Soma`;
  }

  window.renderDoc = function (docType) {
    window.__DOC_TYPE__ = docType;

    // Lang menu open/close
    const wrap = $("#langWrap"), btn = $("#langBtn");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = wrap.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target)) {
        wrap.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });

    // React to hash changes (back/forward)
    window.addEventListener("hashchange", () => {
      const l = readLangFromHash();
      if (l) renderActive(l);
    });

    const startLang = readLangFromHash() || window.detectLegalLocale();
    // Reflect in URL even if hash was missing
    if (!readLangFromHash()) {
      history.replaceState(null, "", location.pathname + location.search + "#lang=" + startLang);
    }
    renderActive(startLang);
  };
})();
