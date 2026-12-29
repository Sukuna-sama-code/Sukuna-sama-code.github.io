/**
 * Vikram Kasu — Portfolio Interaction Controller
 * - On-card Screen 1 / Screen 2 real-screenshot quick switchers + modal multi-screen viewer
 * - Chromatic Iris & Dawn Light <-> Midnight Cosmos Dark palettes
 * - Native View Transitions shared-element card-to-modal morphing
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
     2. Chromatic Theme Switching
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
      localStorage.setItem("vk_chromatic_theme", isDark ? "dark" : "light");
    } catch {}
    if (themeSelect) themeSelect.value = isDark ? "dark" : "light";
    if (headerThemeBtn) {
      headerThemeBtn.textContent = isDark ? "☀" : "☾";
      headerThemeBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to Iris & Dawn Light palette" : "Switch to Midnight Cosmos Dark palette"
      );
    }
    if (announce) {
      notify(isDark ? "Midnight Cosmos palette active" : "Iris & Dawn palette active");
    }
  }

  try {
    const saved = localStorage.getItem("vk_chromatic_theme");
    if (saved) applyTheme(saved, false);
  } catch {}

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
     3. Gliding Pill Indicator Rail
     ------------------------------------------------------------------------ */
  function bindGlidePill(container, itemSel, pillSel, xVar = "--gx", wVar = "--gw") {
    if (!container) return () => {};
    const pill = container.querySelector(pillSel);
    if (!pill) return () => {};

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
      { rootMargin: "-24% 0px -58% 0px", threshold: 0.02 }
    );
    observedSections.forEach((s) => navObs.observe(s));
  }

  /* ------------------------------------------------------------------------
     4. Render 4 Flagship Spotlight Cards with Real Multi-Screen Previews
     ------------------------------------------------------------------------ */
  const spotlightGrid = document.getElementById("spotlightGrid");

  if (spotlightGrid) {
    spotlightGrid.innerHTML = DATA.flagship
      .map((item) => {
        const hasMulti = item.screenshots && item.screenshots.length > 1;
        const screenPillsHtml = hasMulti
          ? `<div class="card-screen-pills" data-card-pills="${item.id}">
               ${item.screenshots
                 .map(
                   (_, idx) =>
                     `<button type="button" class="card-screen-btn${idx === 0 ? " active" : ""}" data-card-shot="${idx}" aria-label="Preview screen ${idx + 1} of ${item.title}">${idx + 1}</button>`
                 )
                 .join("")}
             </div>`
          : "";

        return `
        <article class="spotlight-card" data-card-shell="${item.id}">
          <div>
            <div class="screenshot-mat" data-accent="${item.accentTheme}" data-open-project="${item.id}" role="button" tabindex="-1" aria-label="Inspect ${item.title}">
              <div class="mat-top-bar">
                <span class="mat-glass-badge">${item.outcomeBadge}</span>
                ${screenPillsHtml}
              </div>
              <div class="app-window-frame">
                <img
                  class="app-window-img"
                  data-card-img="${item.id}"
                  src="${item.previewImage}"
                  alt="${item.previewAlt || item.title}"
                  loading="lazy"
                />
              </div>
            </div>

            <div class="spotlight-content">
              <div class="spotlight-title-row">
                <h3 class="spotlight-title">${item.title}</h3>
                <span class="domain-color-pill" data-accent="${item.accentTheme}">${item.domain}</span>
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
        </article>`;
      })
      .join("");

    spotlightGrid.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`);
        card.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
      });
    });

    /* Handle On-Card Screen 1 / Screen 2 Quick Toggle */
    spotlightGrid.addEventListener("click", (e) => {
      const pillBtn = e.target.closest("[data-card-shot]");
      if (!pillBtn) return;
      e.stopPropagation();
      const group = pillBtn.closest("[data-card-pills]");
      if (!group) return;
      const projId = group.getAttribute("data-card-pills");
      const proj = DATA.flagship.find((f) => f.id === projId);
      const idx = Number(pillBtn.getAttribute("data-card-shot"));
      if (!proj || !proj.screenshots || !proj.screenshots[idx]) return;

      group.querySelectorAll(".card-screen-btn").forEach((b) => b.classList.toggle("active", b === pillBtn));
      const imgEl = spotlightGrid.querySelector(`[data-card-img="${projId}"]`);
      if (imgEl) {
        imgEl.src = proj.screenshots[idx].src;
        imgEl.alt = proj.screenshots[idx].caption;
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Render Swiss Editorial Archive Rows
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
        <span class="archive-title-wrap">
          <span class="accent-dot" data-accent="${row.accentTheme || "indigo"}" aria-hidden="true"></span>
          <span class="archive-row-title">${row.title}</span>
        </span>
        <span class="archive-row-desc">${row.simpleSummary}</span>
        <span class="archive-row-meta">
          <span class="domain-color-pill" data-accent="${row.accentTheme || "indigo"}">${row.domain}</span>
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
     6. Centered Morphing Case-Study Modal (With Real-Screenshot Switcher)
     ------------------------------------------------------------------------ */
  const modalOverlay = document.getElementById("caseModalOverlay");
  const modalDialog = document.getElementById("caseModalDialog");
  const modalDomainPill = document.getElementById("modalDomainPill");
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
  let currentModalItem = null;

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
    currentModalItem = item;
    modalDomainPill.textContent = item.domain;
    modalDomainPill.setAttribute("data-accent", item.accentTheme || "indigo");
    modalTitle.textContent = item.title;

    let galleryHtml = "";
    if (item.screenshots && item.screenshots.length) {
      const first = item.screenshots[0];
      const togglesHtml =
        item.screenshots.length > 1
          ? `<div class="modal-shot-toggles">
               ${item.screenshots
                 .map(
                   (_, idx) =>
                     `<button type="button" class="shot-toggle-btn${idx === 0 ? " active" : ""}" data-shot-idx="${idx}">Screen ${idx + 1}</button>`
                 )
                 .join("")}
             </div>`
          : "";

      galleryHtml = `
        <div class="modal-shot-showcase" data-accent="${item.accentTheme || "indigo"}">
          <div class="modal-shot-frame">
            <img id="modalActiveShotImg" src="${first.src}" alt="${first.caption}" />
          </div>
          <div class="modal-shot-bar">
            <span class="modal-shot-caption" id="modalActiveShotCap">${first.caption}</span>
            ${togglesHtml}
          </div>
        </div>`;
    }

    paneOverview.innerHTML = `
      ${galleryHtml}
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

  if (paneOverview) {
    paneOverview.addEventListener("click", (e) => {
      const shotBtn = e.target.closest("[data-shot-idx]");
      if (!shotBtn || !currentModalItem || !currentModalItem.screenshots) return;
      const idx = Number(shotBtn.dataset.shotIdx);
      const shot = currentModalItem.screenshots[idx];
      if (!shot) return;
      paneOverview.querySelectorAll("[data-shot-idx]").forEach((b) => b.classList.toggle("active", b === shotBtn));
      const imgEl = document.getElementById("modalActiveShotImg");
      const capEl = document.getElementById("modalActiveShotCap");
      if (imgEl) {
        imgEl.src = shot.src;
        imgEl.alt = shot.caption;
      }
      if (capEl) capEl.textContent = shot.caption;
    });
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
    if (e.target.closest("[data-card-shot]")) return;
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
