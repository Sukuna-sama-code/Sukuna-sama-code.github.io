/**
 * Vikram Kasu — v3 Atelier Edition Interaction Engine
 * - Native View Transitions Card-to-Modal Shared-Element Morph
 * - Cursor-Tracked Radial Spotlight Borders (21st.dev pattern)
 * - Damped 60fps 3D Hero Deck (auto-sleeping at 0% idle CPU)
 * - Gliding Pill Rails (Header, Archive Filter, and Modal Tabs)
 */
(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const ALL_PROJECTS = [...DATA.flagship, ...DATA.archive];
  const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Toast & Bottom Email Copy
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toastNotice");
  let toastTimer = null;

  function notify(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("visible"), 2200);
  }

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = DATA.profile.email;
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      notify(`Copied ${email}`);
    });
  });

  /* ------------------------------------------------------------------------
     2. Theme Switching (Warm Atelier Silk <-> Velvet Carbon Dark)
     ------------------------------------------------------------------------ */
  const themeSelect = document.getElementById("themeModeSelect");
  const headerThemeBtn = document.getElementById("headerThemeBtn");

  function applyTheme(mode, announce = false) {
    const isDark = mode === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("vk_atelier_theme", isDark ? "dark" : "light");
    } catch { }
    if (themeSelect) themeSelect.value = isDark ? "dark" : "light";
    if (headerThemeBtn) {
      headerThemeBtn.textContent = isDark ? "☀" : "☾";
      headerThemeBtn.setAttribute("aria-label", isDark ? "Switch to Warm Atelier Light theme" : "Switch to Velvet Carbon Dark theme");
    }
    if (announce) {
      notify(isDark ? "Velvet Carbon Dark enabled" : "Warm Atelier Light enabled");
    }
  }

  try {
    const saved = localStorage.getItem("vk_atelier_theme");
    if (saved) applyTheme(saved, false);
  } catch { }

  if (themeSelect) {
    themeSelect.addEventListener("change", (e) => applyTheme(e.target.value, true));
  }
  if (headerThemeBtn) {
    headerThemeBtn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      applyTheme(isDark ? "light" : "dark", true);
    });
  }

  /* ------------------------------------------------------------------------
     3. Reusable Gliding Pill Rail
     ------------------------------------------------------------------------ */
  function bindGlidePill(container, itemSel, pillSel, xVar = "--gx", wVar = "--gw") {
    if (!container) return () => { };
    const pill = container.querySelector(pillSel);
    if (!pill) return () => { };

    function sync() {
      const active = container.querySelector(`${itemSel}.active`);
      if (!active) return;
      pill.style.setProperty(xVar, `${active.offsetLeft}px`);
      pill.style.setProperty(wVar, `${active.offsetWidth}px`);
    }

    requestAnimationFrame(sync);
    window.addEventListener("resize", sync, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(sync);
    }
    return sync;
  }

  const topNavWrap = document.getElementById("topNavWrap");
  const syncTopNav = bindGlidePill(topNavWrap, ".nav-item", ".glide-pill");
  const topNavItems = topNavWrap ? [...topNavWrap.querySelectorAll(".nav-item")] : [];

  topNavItems.forEach((item) => {
    item.addEventListener("click", () => {
      topNavItems.forEach((n) => n.classList.toggle("active", n === item));
      syncTopNav();
    });
  });

  const observedSections = ["overview", "work", "archive", "directory"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (observedSections.length && "IntersectionObserver" in window) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const hash = `#${entry.target.id}`;
          topNavItems.forEach((n) => n.classList.toggle("active", n.getAttribute("href") === hash));
          syncTopNav();
        });
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: 0.02 }
    );
    observedSections.forEach((s) => navObs.observe(s));
  }

  /* ------------------------------------------------------------------------
     4. Hero Interactive 3D Concentric Product Deck
     ------------------------------------------------------------------------ */
  const heroDeckCard = document.getElementById("heroDeckCard");
  const heroDeckPills = document.getElementById("heroDeckPills");
  const heroDeckBody = document.getElementById("heroDeckBody");
  const heroDeckDomain = document.getElementById("heroDeckDomain");
  const heroDeckInspectBtn = document.getElementById("heroDeckInspectBtn");

  function renderHeroSlide(item) {
    if (!heroDeckBody || !item) return;
    heroDeckBody.innerHTML = `
      <span class="deck-outcome-chip">✦ ${item.outcomeBadge}</span>
      <h2>${item.title}</h2>
      <p>${item.simpleSummary}</p>
    `;
    if (heroDeckDomain) heroDeckDomain.textContent = item.domain;
    if (heroDeckInspectBtn) heroDeckInspectBtn.setAttribute("data-open-project", item.id);
  }

  if (heroDeckPills && DATA.flagship.length) {
    heroDeckPills.innerHTML = DATA.flagship
      .map(
        (f, i) =>
          `<button type="button" class="deck-pill-btn${i === 0 ? " active" : ""}" data-hero-id="${f.id}">${f.title.split(" ")[0]}</button>`
      )
      .join("");

    renderHeroSlide(DATA.flagship[0]);

    heroDeckPills.addEventListener("click", (e) => {
      const btn = e.target.closest(".deck-pill-btn");
      if (!btn || btn.classList.contains("active")) return;
      const target = DATA.flagship.find((f) => f.id === btn.dataset.heroId);
      if (!target) return;

      heroDeckPills.querySelectorAll(".deck-pill-btn").forEach((b) => b.classList.toggle("active", b === btn));

      if (prefersReduced()) {
        renderHeroSlide(target);
      } else {
        heroDeckBody.classList.add("swapping");
        setTimeout(() => {
          renderHeroSlide(target);
          requestAnimationFrame(() => heroDeckBody.classList.remove("swapping"));
        }, 140);
      }
    });
  }

  if (heroDeckCard) {
    let tx = 0, ty = 0, cx = 0, cy = 0, inside = false, raf = null;

    function tickDeck() {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      heroDeckCard.style.setProperty("--hrx", `${cx.toFixed(2)}deg`);
      heroDeckCard.style.setProperty("--hry", `${cy.toFixed(2)}deg`);
      if (!inside && Math.abs(tx - cx) < 0.01 && Math.abs(ty - cy) < 0.01) {
        heroDeckCard.style.setProperty("--hrx", "0deg");
        heroDeckCard.style.setProperty("--hry", "0deg");
        raf = null;
      } else {
        raf = requestAnimationFrame(tickDeck);
      }
    }

    heroDeckCard.addEventListener("pointerenter", () => {
      if (prefersReduced()) return;
      inside = true;
      if (!raf) raf = requestAnimationFrame(tickDeck);
    });

    heroDeckCard.addEventListener("pointermove", (e) => {
      if (prefersReduced()) return;
      const r = heroDeckCard.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      ty = nx * 7;
      tx = -ny * 7;
      if (!raf) raf = requestAnimationFrame(tickDeck);
    });

    heroDeckCard.addEventListener("pointerleave", () => {
      inside = false;
      tx = 0;
      ty = 0;
      if (!raf && !prefersReduced()) raf = requestAnimationFrame(tickDeck);
    });
  }

  /* ------------------------------------------------------------------------
     5. Render 4 Flagship Spotlight Cards + Contained Interactive Micro-Scenes
     ------------------------------------------------------------------------ */
  const spotlightGrid = document.getElementById("spotlightGrid");

  function buildMicroScene(type) {
    if (type === "aetheris") {
      return `
        <div class="scene-aetheris" aria-hidden="true">
          <div class="optical-scan-lens"></div>
        </div>`;
    }
    if (type === "marksecure") {
      return `
        <div class="scene-marksecure" aria-hidden="true">
          <div class="foil-sheen-band"></div>
          <div>
            <div style="font-size:0.76rem;font-weight:700;color:#F8FAFC;margin-bottom:4px;">Credential Seal</div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:rgba(248,250,252,0.52);">C2PA · 5-Sector LSB</div>
          </div>
          <span class="wafer-seal">◈</span>
        </div>`;
    }
    if (type === "moematch") {
      return `
        <div class="scene-moematch" aria-hidden="true">
          <div class="fan-card left"></div>
          <div class="fan-card center">98% Match</div>
          <div class="fan-card right"></div>
        </div>`;
    }
    return `
      <div class="scene-aster" aria-hidden="true">
        <div class="scene-aster-line"></div>
        <div class="scene-aster-line short"></div>
        <span class="scene-aster-status">✓ Verified via Web Search</span>
      </div>`;
  }

  if (spotlightGrid) {
    spotlightGrid.innerHTML = DATA.flagship
      .map(
        (item) => `
      <article class="spotlight-card" data-card-shell="${item.id}">
        <div>
          <div class="micro-stage" data-open-project="${item.id}" role="button" tabindex="-1" aria-label="Inspect ${item.title}">
            <span class="stage-badge-top">${item.outcomeBadge}</span>
            ${buildMicroScene(item.sceneType)}
          </div>
          <div class="spotlight-content">
            <div class="spotlight-title-row">
              <h3 class="spotlight-title">${item.title}</h3>
              <span class="spotlight-domain">${item.domain}</span>
            </div>
            <p class="spotlight-summary">${item.simpleSummary}</p>
          </div>
        </div>
        <div class="spotlight-footer">
          <button type="button" class="inspect-btn" data-open-project="${item.id}">
            <span>View Project</span>
            <span aria-hidden="true">→</span>
          </button>
          <a class="live-out-link" href="${item.liveUrl}" target="_blank" rel="noopener noreferrer">
            Live App ↗
          </a>
        </div>
      </article>`
      )
      .join("");

    /* 21st.dev Cursor-Tracked Radial Border Spotlight */
    spotlightGrid.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`);
        card.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Render Swiss Editorial Archive Rows (Remaining 6 Repositories)
     ------------------------------------------------------------------------ */
  const swissArchiveCard = document.getElementById("swissArchiveCard");
  const archiveFilterRail = document.getElementById("archiveFilterRail");
  const syncArchiveFilter = bindGlidePill(archiveFilterRail, ".archive-filter-btn", ".glide-pill");

  function renderArchive(cat = "all") {
    if (!swissArchiveCard) return;
    const rows = cat === "all" ? DATA.archive : DATA.archive.filter((r) => r.category === cat);
    swissArchiveCard.innerHTML = rows
      .map(
        (row) => `
      <button type="button" class="archive-row" data-open-project="${row.id}" data-card-shell="${row.id}">
        <span class="archive-row-title">${row.title}</span>
        <span class="archive-row-desc">${row.simpleSummary}</span>
        <span class="archive-row-meta">
          <span class="archive-domain-chip">${row.domain}</span>
          <span class="archive-arrow" aria-hidden="true">→</span>
        </span>
      </button>`
      )
      .join("");
  }

  renderArchive("all");

  if (archiveFilterRail) {
    archiveFilterRail.addEventListener("click", (e) => {
      const btn = e.target.closest(".archive-filter-btn");
      if (!btn || btn.classList.contains("active")) return;
      archiveFilterRail.querySelectorAll(".archive-filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      syncArchiveFilter();
      renderArchive(btn.dataset.cat);
    });
  }

  /* ------------------------------------------------------------------------
     7. Centered Case-Study Modal with Native View Transitions Shared-Element Morph
     ------------------------------------------------------------------------ */
  const modalOverlay = document.getElementById("caseModalOverlay");
  const modalDialog = document.getElementById("caseModalDialog");
  const modalDomain = document.getElementById("modalDomainLine");
  const modalTitle = document.getElementById("modalTitleHeading");
  const paneOverview = document.getElementById("paneOverview");
  const paneHow = document.getElementById("paneHow");
  const paneTech = document.getElementById("paneTech");
  const modalLinksRow = document.getElementById("modalLinksRow");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalTabsRail = document.getElementById("modalTabsRail");
  const syncModalTabs = bindGlidePill(modalTabsRail, ".modal-tab", ".modal-tab-pill", "--mtx", "--mtw");

  let activeSourceCard = null;
  let lastFocus = null;

  function setModalTab(tabId) {
    if (!modalTabsRail) return;
    modalTabsRail.querySelectorAll(".modal-tab").forEach((t) => {
      const isAct = t.dataset.tab === tabId;
      t.classList.toggle("active", isAct);
      t.setAttribute("aria-selected", String(isAct));
    });
    syncModalTabs();
    document.querySelectorAll(".modal-section-pane").forEach((p) => {
      p.classList.toggle("active", p.dataset.pane === tabId);
    });
  }

  if (modalTabsRail) {
    modalTabsRail.addEventListener("click", (e) => {
      const tab = e.target.closest(".modal-tab");
      if (tab) setModalTab(tab.dataset.tab);
    });
  }

  function populateModal(item) {
    modalDomain.textContent = item.domain;
    modalTitle.textContent = item.title;

    paneOverview.innerHTML = `
      <p class="modal-lead-copy">${item.modalOverview}</p>
      <div class="metrics-row-3">
        ${item.metrics
        .map(
          (m) => `
          <div class="metric-box">
            <strong>${m.value}</strong>
            <span>${m.label}</span>
          </div>`
        )
        .join("")}
      </div>
    `;

    paneHow.innerHTML = `
      <ul class="clean-step-list">
        ${item.howItWorks
        .map(
          (s, i) => `
          <li>
            <span class="step-dot">${i + 1}</span>
            <span>${s}</span>
          </li>`
        )
        .join("")}
      </ul>
    `;

    paneTech.innerHTML = `
      <ul class="clean-step-list">
        ${item.validation
        .map(
          (v) => `
          <li>
            <span class="step-dot">✓</span>
            <span>${v}</span>
          </li>`
        )
        .join("")}
      </ul>
      <div class="stack-pills">
        ${item.stack.map((s) => `<span class="stack-chip">${s}</span>`).join("")}
      </div>
    `;

    const actions = [];
    if (item.liveUrl) {
      actions.push(
        `<a class="primary-pill-btn compact" href="${item.liveUrl}" target="_blank" rel="noopener noreferrer">${item.liveLabel || "Open Live App"} ↗</a>`
      );
    }
    if (item.secondaryLiveUrl) {
      actions.push(
        `<a class="secondary-pill-btn" style="padding-block:8px;font-size:0.81rem;" href="${item.secondaryLiveUrl}" target="_blank" rel="noopener noreferrer">${item.secondaryLiveLabel} ↗</a>`
      );
    }
    if (item.repoUrl && !item.isPrivate) {
      actions.push(
        `<a class="secondary-pill-btn" style="padding-block:8px;font-size:0.81rem;" href="${item.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>`
      );
    }
    if (item.secondaryRepoUrl) {
      actions.push(
        `<a class="secondary-pill-btn" style="padding-block:8px;font-size:0.81rem;" href="${item.secondaryRepoUrl}" target="_blank" rel="noopener noreferrer">${item.secondaryRepoLabel} ↗</a>`
      );
    }
    if (item.isPrivate) {
      actions.push(`<span class="stack-chip">Private R&amp;D Repository</span>`);
    }
    modalLinksRow.innerHTML = actions.join("");
  }

  function openProjectModal(projectId, triggerEl) {
    const item = ALL_PROJECTS.find((p) => p.id === projectId);
    if (!item || !modalOverlay) return;

    lastFocus = document.activeElement;
    activeSourceCard =
      (triggerEl && triggerEl.closest("[data-card-shell]")) ||
      document.querySelector(`[data-card-shell="${projectId}"]`);

    const applyOpenState = () => {
      populateModal(item);
      if (activeSourceCard) activeSourceCard.style.viewTransitionName = "";
      modalDialog.style.viewTransitionName = "active-case-shell";
      modalOverlay.classList.add("open");
      modalOverlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      setModalTab("overview");
      modalCloseBtn.focus();
    };

    if (document.startViewTransition && activeSourceCard && !prefersReduced()) {
      activeSourceCard.style.viewTransitionName = "active-case-shell";
      const vt = document.startViewTransition(applyOpenState);
      vt.finished.finally(() => {
        modalDialog.style.viewTransitionName = "";
      });
    } else {
      applyOpenState();
      modalDialog.style.viewTransitionName = "";
    }
  }

  function closeProjectModal() {
    if (!modalOverlay || !modalOverlay.classList.contains("open")) return;

    const applyCloseState = () => {
      modalOverlay.classList.remove("open");
      modalOverlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      modalDialog.style.viewTransitionName = "";
      if (activeSourceCard) activeSourceCard.style.viewTransitionName = "active-case-shell";
    };

    if (document.startViewTransition && activeSourceCard && !prefersReduced()) {
      modalDialog.style.viewTransitionName = "active-case-shell";
      const vt = document.startViewTransition(applyCloseState);
      vt.finished.finally(() => {
        if (activeSourceCard) activeSourceCard.style.viewTransitionName = "";
        activeSourceCard = null;
        if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
      });
    } else {
      applyCloseState();
      if (activeSourceCard) activeSourceCard.style.viewTransitionName = "";
      activeSourceCard = null;
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-project]");
    if (trigger) {
      openProjectModal(trigger.getAttribute("data-open-project"), trigger);
    }
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeProjectModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });
})();
