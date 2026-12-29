/**
 * Vikram Kasu — High-End Studio Portfolio Controller (v2)
 * - Smooth 60fps damped 3D centerpiece & card hover tilt
 * - Gliding Soft-Mint capsule indicators
 * - Clean centered Case-Study Modal with tabbed sub-views (Overview / How It Works / Results & Stack)
 */
(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const ALL_ITEMS = [...DATA.flagship, ...DATA.moreWorks];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Subtle Toast & Bottom Email Copy
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toastPill");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("visible"), 2400);
  }

  document.querySelectorAll("[data-copy-mail]").forEach((el) => {
    el.addEventListener("click", async () => {
      const mail = DATA.profile.email;
      try {
        await navigator.clipboard.writeText(mail);
      } catch {
        const t = document.createElement("textarea");
        t.value = mail;
        document.body.appendChild(t);
        t.select();
        document.execCommand("copy");
        t.remove();
      }
      showToast(`Copied ${mail}`);
    });
  });

  /* ------------------------------------------------------------------------
     2. Aesthetic Theme Mode Selector (Pearl & Emerald Studio <-> Velvet Noir)
     ------------------------------------------------------------------------ */
  const themeSelect = document.getElementById("aestheticModeSelect");

  function setTheme(mode, notify = false) {
    const next = mode === "noir" ? "noir" : "pearl";
    if (next === "noir") {
      document.documentElement.setAttribute("data-theme", "noir");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("vk_studio_theme", next);
    } catch {}
    if (themeSelect && themeSelect.value !== next) themeSelect.value = next;
    if (notify) {
      showToast(next === "noir" ? "Velvet Noir palette enabled" : "Pearl & Emerald Studio palette enabled");
    }
  }

  try {
    const saved = localStorage.getItem("vk_studio_theme");
    if (saved) setTheme(saved, false);
  } catch {}

  if (themeSelect) {
    themeSelect.addEventListener("change", (e) => setTheme(e.target.value, true));
  }

  /* ------------------------------------------------------------------------
     3. Gliding Soft-Mint Capsule Indicator
     ------------------------------------------------------------------------ */
  function attachGlideCapsule(containerEl, btnSelector) {
    if (!containerEl) return () => {};
    const pill = containerEl.querySelector(".mint-glide-pill");
    if (!pill) return () => {};

    function update() {
      const active = containerEl.querySelector(`${btnSelector}.active`);
      if (!active) return;
      pill.style.setProperty("--pill-x", `${active.offsetLeft}px`);
      pill.style.setProperty("--pill-w", `${active.offsetWidth}px`);
    }

    requestAnimationFrame(update);
    window.addEventListener("resize", update, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(update);
    }
    return update;
  }

  const topCapsuleNav = document.getElementById("topCapsuleNav");
  const syncTopNav = attachGlideCapsule(topCapsuleNav, ".capsule-link");
  const navLinks = topCapsuleNav ? [...topCapsuleNav.querySelectorAll(".capsule-link")] : [];

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.toggle("active", l === link));
      syncTopNav();
    });
  });

  const sections = ["home", "work", "capabilities", "more", "directory"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const secObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const hash = `#${entry.target.id}`;
          navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === hash));
          syncTopNav();
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.02 }
    );
    sections.forEach((s) => secObs.observe(s));
  }

  /* ------------------------------------------------------------------------
     4. Damped 60fps 3D Hero Centerpiece & Card Tilt (Auto-Sleeps at Rest)
     ------------------------------------------------------------------------ */
  const heroSection = document.getElementById("home");
  const heroFigure = document.getElementById("hero3dFigure");

  if (heroSection && heroFigure && !reducedMotion) {
    let tx = 0, ty = 0, cx = 0, cy = 0, active = false, raf = null;

    function tickHero() {
      cx += (tx - cx) * 0.1;
      cy += (ty - cy) * 0.1;
      heroFigure.style.setProperty("--hero-rx", `${cx.toFixed(2)}deg`);
      heroFigure.style.setProperty("--hero-ry", `${cy.toFixed(2)}deg`);
      if (!active && Math.abs(tx - cx) < 0.01 && Math.abs(ty - cy) < 0.01) {
        raf = null;
      } else {
        raf = requestAnimationFrame(tickHero);
      }
    }

    heroSection.addEventListener("pointermove", (e) => {
      const r = heroSection.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      ty = nx * 14;
      tx = -ny * 10;
      active = true;
      if (!raf) raf = requestAnimationFrame(tickHero);
    });

    heroSection.addEventListener("pointerleave", () => {
      active = false;
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(tickHero);
    });
  }

  function bind3DCard(card) {
    if (reducedMotion) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, inside = false, raf = null;

    function loop() {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      card.style.setProperty("--rx", `${cx.toFixed(2)}deg`);
      card.style.setProperty("--ry", `${cy.toFixed(2)}deg`);
      if (!inside && Math.abs(tx - cx) < 0.01 && Math.abs(ty - cy) < 0.01) {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
        raf = null;
      } else {
        raf = requestAnimationFrame(loop);
      }
    }

    card.addEventListener("pointerenter", () => {
      inside = true;
      if (!raf) raf = requestAnimationFrame(loop);
    });

    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      ty = nx * 6;
      tx = -ny * 6;
      if (!raf) raf = requestAnimationFrame(loop);
    });

    card.addEventListener("pointerleave", () => {
      inside = false;
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    });
  }

  /* ------------------------------------------------------------------------
     5. Render 4 Flagship Works (Simple Surface, Rich Visuals)
     ------------------------------------------------------------------------ */
  const flagshipGrid = document.getElementById("flagshipGrid");

  const visualPreviews = {
    aster: {
      icon: "✦",
      mint: true,
      headline: "Web-Verified AI Answer",
      sub: "2-Agent Google Search Audit",
      badge: "Cited ✓"
    },
    aetheris: {
      icon: "◎",
      mint: false,
      headline: "Grad-CAM Tissue Scan",
      sub: "In-Browser ONNX Neural Net",
      badge: "98.8% Acc"
    },
    marksecure: {
      icon: "◈",
      mint: false,
      headline: "5-Sector Hidden Watermark",
      sub: "Forensic ELA & C2PA Seal",
      badge: "IEEE Paper"
    },
    moematch: {
      icon: "⚡",
      mint: true,
      headline: "19,956-Title Taste Engine",
      sub: "4-Channel Hybrid ML Search",
      badge: "< 50 ms"
    }
  };

  if (flagshipGrid) {
    flagshipGrid.innerHTML = DATA.flagship
      .map((item) => {
        const vp = visualPreviews[item.id] || visualPreviews.aster;
        return `
        <article class="flagship-card">
          <div>
            <div class="flagship-visual-stage">
              <div class="stage-top-meta">
                <span class="stage-num-pill">${item.tag}</span>
                <span class="stage-live-dot">Live App</span>
              </div>
              <div class="micro-scene">
                <div class="glass-preview-chip">
                  <div style="display:flex;align-items:center;gap:13px;">
                    <span class="preview-orb${vp.mint ? " mint" : ""}">${vp.icon}</span>
                    <div class="preview-copy">
                      <strong>${vp.headline}</strong>
                      <span>${vp.sub}</span>
                    </div>
                  </div>
                  <span class="preview-metric-pill">${vp.badge}</span>
                </div>
              </div>
              <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.7rem;color:#64748B;">
                <span>Interactive Case Study</span>
                <span>Click below for details</span>
              </div>
            </div>

            <div class="flagship-body">
              <div>
                <div class="work-category-label">${item.tag}</div>
                <h3 class="flagship-title">${item.title}</h3>
              </div>
              <p class="flagship-desc">${item.simpleSummary}</p>
              <div class="simple-tag-row">
                ${item.pills.map((p) => `<span class="simple-tag">${p}</span>`).join("")}
              </div>
            </div>
          </div>

          <div class="card-btn-row">
            <button type="button" class="detail-open-btn" data-open-case="${item.id}">
              <span>View Details</span>
              <span aria-hidden="true">→</span>
            </button>
            <a class="external-text-link" href="${item.liveUrl}" target="_blank" rel="noopener noreferrer">
              Open Live App ↗
            </a>
          </div>
        </article>`;
      })
      .join("");

    flagshipGrid.querySelectorAll(".flagship-card").forEach(bind3DCard);
  }

  /* ------------------------------------------------------------------------
     6. Render More Projects & Research Grid (Clean about.google Bento Style)
     ------------------------------------------------------------------------ */
  const moreWorksGrid = document.getElementById("moreWorksGrid");
  const moreFilterCapsule = document.getElementById("moreFilterCapsule");
  const syncMoreFilter = attachGlideCapsule(moreFilterCapsule, ".filter-btn");

  function renderMoreWorks(cat = "all") {
    if (!moreWorksGrid) return;
    const items = cat === "all" ? DATA.moreWorks : DATA.moreWorks.filter((w) => w.category === cat);

    moreWorksGrid.innerHTML = items
      .map(
        (w, i) => `
      <article class="clean-work-card entering" style="animation-delay:${i * 40}ms">
        <div>
          <div class="clean-card-eyebrow">${w.tag}</div>
          <h3>${w.title}</h3>
          <p>${w.simpleSummary}</p>
          <div class="simple-tag-row" style="margin-top:16px;">
            ${w.pills.map((p) => `<span class="simple-tag">${p}</span>`).join("")}
          </div>
        </div>
        <div class="clean-card-footer">
          <button type="button" class="subtle-detail-btn" data-open-case="${w.id}">
            View Details →
          </button>
          ${
            w.liveUrl
              ? `<a class="external-text-link" href="${w.liveUrl}" target="_blank" rel="noopener noreferrer">${w.liveLabel || "Live Demo"} ↗</a>`
              : w.repoUrl
              ? `<a class="external-text-link" href="${w.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
              : `<span style="font-size:0.76rem;color:var(--ink-muted);font-weight:600;">Private R&amp;D</span>`
          }
        </div>
      </article>`
      )
      .join("");
  }

  renderMoreWorks("all");

  if (moreFilterCapsule) {
    moreFilterCapsule.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn || btn.classList.contains("active")) return;
      moreFilterCapsule.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      syncMoreFilter();
      renderMoreWorks(btn.dataset.cat);
    });
  }

  /* ------------------------------------------------------------------------
     7. Centered Architectural Case-Study Modal (On-Demand Deep Information)
     ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById("caseModalBackdrop");
  const modalEyebrow = document.getElementById("modalEyebrow");
  const modalTitle = document.getElementById("modalTitle");
  const modalPaneOverview = document.getElementById("modalPaneOverview");
  const modalPaneHow = document.getElementById("modalPaneHow");
  const modalPaneTech = document.getElementById("modalPaneTech");
  const modalActions = document.getElementById("modalActionGroup");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalTabBtns = [...document.querySelectorAll("[data-modal-tab]")];
  let prevFocus = null;

  function switchModalTab(tabKey) {
    modalTabBtns.forEach((b) => {
      const act = b.dataset.modalTab === tabKey;
      b.classList.toggle("active", act);
      b.setAttribute("aria-selected", String(act));
    });
    document.querySelectorAll(".modal-pane").forEach((p) => {
      p.classList.toggle("active", p.dataset.pane === tabKey);
    });
  }

  modalTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchModalTab(btn.dataset.modalTab));
  });

  function openCaseModal(id) {
    const item = ALL_ITEMS.find((x) => x.id === id);
    if (!item || !modalBackdrop) return;

    prevFocus = document.activeElement;
    modalEyebrow.textContent = item.tag;
    modalTitle.textContent = item.title;

    modalPaneOverview.innerHTML = `
      <p class="modal-overview-lead">${item.modalOverview}</p>
      <div class="modal-metrics-trio">
        ${item.metrics
          .map(
            (m) => `
          <div class="modal-metric-card">
            <strong>${m.value}</strong>
            <span>${m.label}</span>
          </div>`
          )
          .join("")}
      </div>
    `;

    modalPaneHow.innerHTML = `
      <ul class="modal-step-list">
        ${item.howItWorks
          .map(
            (step, idx) => `
          <li>
            <span class="step-badge">0${idx + 1}</span>
            <span>${step}</span>
          </li>`
          )
          .join("")}
      </ul>
    `;

    modalPaneTech.innerHTML = `
      <ul class="modal-step-list" style="margin-bottom:20px;">
        ${item.validation
          .map(
            (v) => `
          <li>
            <span class="step-badge">✓</span>
            <span>${v}</span>
          </li>`
          )
          .join("")}
      </ul>
      <div style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);margin-bottom:10px;text-transform:uppercase;letter-spacing:0.05em;">
        Technologies Used
      </div>
      <div class="simple-tag-row">
        ${item.stack.map((s) => `<span class="simple-tag">${s}</span>`).join("")}
      </div>
    `;

    const buttons = [];
    if (item.liveUrl) {
      buttons.push(
        `<a class="github-pill-btn" href="${item.liveUrl}" target="_blank" rel="noopener noreferrer">${item.liveLabel || "Open Live App"} ↗</a>`
      );
    }
    if (item.secondaryLiveUrl) {
      buttons.push(
        `<a class="subtle-detail-btn" href="${item.secondaryLiveUrl}" target="_blank" rel="noopener noreferrer">${item.secondaryLiveLabel} ↗</a>`
      );
    }
    if (item.repoUrl && !item.isPrivate) {
      buttons.push(
        `<a class="subtle-detail-btn" href="${item.repoUrl}" target="_blank" rel="noopener noreferrer">View GitHub Repo ↗</a>`
      );
    }
    if (item.secondaryRepoUrl) {
      buttons.push(
        `<a class="subtle-detail-btn" href="${item.secondaryRepoUrl}" target="_blank" rel="noopener noreferrer">${item.secondaryRepoLabel} ↗</a>`
      );
    }
    if (item.isPrivate) {
      buttons.push(`<span class="soft-pill-tag">Private R&amp;D Repository</span>`);
    }
    modalActions.innerHTML = buttons.join("");

    switchModalTab("overview");
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeCaseModal() {
    if (!modalBackdrop || !modalBackdrop.classList.contains("open")) return;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (prevFocus && typeof prevFocus.focus === "function") prevFocus.focus();
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-case]");
    if (trigger) {
      openCaseModal(trigger.dataset.openCase);
    }
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeCaseModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeCaseModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCaseModal();
  });

  /* ------------------------------------------------------------------------
     8. Smooth Scroll Reveal
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const rObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => rObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }
})();
