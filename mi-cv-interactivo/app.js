/**
 * ============================================================================
 * FASE 1 — HIDRATACIÓN DE ESTRUCTURA Y DATOS (CV INTERACTIVO)
 * - Iconos lineales SVG (estilo Lucide, sin emojis)
 * - Renderizado completo de todas las secciones a partir de window.CV_DATA
 * Nota: La interactividad avanzada (Fase 3) y el Chat IA (Fase 4) se añadirán
 * en las siguientes fases tras validar la estructura y el diseño.
 * ============================================================================
 */

(function () {
  "use strict";

  const DATA = window.CV_DATA;
  if (!DATA) {
    console.error("No se encontró window.CV_DATA. Revisa la carga de data.js.");
    return;
  }

  // Estado global de la aplicación
  const state = {
    lang: DATA.meta.defaultLang || "es",
    storyIndex: 0,
    workflowIndex: 0,
    expFilter: "all",
    expSelectedId: null,
    skillCategory: "all",
    activeSkillId: null
  };

  // Iconos SVG lineales estilo Lucide (stroke-width: 1.75)
  const ICONS = {
    command: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    messageSquare: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
    volume2: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    arrowDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>',
    arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M9 2v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2"/></svg>',
    barChart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
    externalLink: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
    fileText: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || "";
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll(".icon-slot[data-icon]").forEach((el) => {
      const name = el.getAttribute("data-icon");
      el.innerHTML = icon(name);
    });
  }

  function t() {
    return DATA.translations[state.lang] || DATA.translations.es;
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  // Renderizado completo de la estructura con datos reales
  function renderAll() {
    const tr = t();
    document.documentElement.lang = tr.langCode;
    document.title = tr.pageTitle;

    // 1. Header y navegación
    setText("brandName", DATA.contact.name);
    setText("brandSubtitle", tr.nav.subtitle);
    setText("headerChatLabel", tr.nav.askBtn);
    setText("langToggleLabel", state.lang === "es" ? "EN" : "ES");

    const navMap = {
      "sobre-mi": tr.nav.about,
      "como-trabajo": tr.nav.workflow,
      "experiencia": tr.nav.experience,
      "habilidades": tr.nav.skills,
      "proyectos": tr.nav.projects,
      "educacion": tr.nav.education,
      "contacto": tr.nav.contact
    };
    document.querySelectorAll("[data-nav]").forEach((link) => {
      const key = link.getAttribute("data-nav");
      if (navMap[key]) link.textContent = navMap[key];
    });
    const mobileNav = document.getElementById("mobileNavList");
    if (mobileNav) {
      mobileNav.innerHTML = Object.entries(navMap)
        .map(([hash, label]) => `<li><a href="#${hash}">${label}</a></li>`)
        .join("");
    }

    // 2. Hero y Stories
    const profilePhoto = document.getElementById("heroProfilePhoto");
    if (profilePhoto && DATA.meta.profilePhoto) {
      profilePhoto.setAttribute("src", DATA.meta.profilePhoto);
      profilePhoto.setAttribute("alt", DATA.contact.fullName);
    }
    setText("heroEyebrow", tr.hero.eyebrow);
    setText("heroHeadline", tr.hero.headline);
    setText("heroSummary", tr.hero.summary);
    setText("heroChatLabel", tr.hero.ctaChat);
    setText("heroCvLabel", tr.hero.ctaCv);
    setText("heroVideoLabel", tr.hero.videoLabel);
    setText("heroScrollFullLabel", tr.hero.scrollFull);

    const cvLink = document.getElementById("heroCvLink");
    if (cvLink) {
      const isPlaceholder = DATA.meta.cvPdfUrl.startsWith("[COMPLETAR");
      cvLink.setAttribute("href", isPlaceholder ? "#contacto" : DATA.meta.cvPdfUrl);
      if (!isPlaceholder) cvLink.setAttribute("download", "");
      if (isPlaceholder) cvLink.title = DATA.meta.cvPdfUrl;
    }

    const pitchVideo = document.getElementById("heroPitchVideo");
    if (pitchVideo && !pitchVideo.getAttribute("src")) {
      pitchVideo.setAttribute("src", DATA.videos.pitch.src);
      if (!DATA.videos.pitch.poster.startsWith("[COMPLETAR")) {
        pitchVideo.setAttribute("poster", DATA.videos.pitch.poster);
      }
    }

    renderStories();

    // 3. Sobre mí + vídeo Soft Skills
    setText("aboutEyebrow", tr.about.eyebrow);
    setText("aboutTitle", tr.about.title);
    setText("aboutLead", tr.about.lead);
    setText("aboutP1", tr.about.p1);
    setText("aboutP2", tr.about.p2);
    setText("aboutPillarsTitle", tr.about.pillarsTitle);
    setText("aboutPitchEyebrow", tr.about.pitchVideoEyebrow);
    setText("aboutPitchTitle", tr.about.pitchVideoTitle);
    setText("aboutPitchDesc", tr.about.pitchVideoDesc);
    setText("aboutVideoTitle", tr.about.videoTitle);
    setText("aboutVideoDesc", tr.about.videoDesc);

    const metricsGrid = document.getElementById("aboutMetricsGrid");
    if (metricsGrid) {
      metricsGrid.innerHTML = tr.about.metrics
        .map(
          (m) => `
          <article class="card metric-card">
            <strong class="metric-value">${m.value}</strong>
            <div class="metric-label">${m.label}</div>
            <p class="metric-sub">${m.sub}</p>
          </article>`
        )
        .join("");
    }

    const pillarsGrid = document.getElementById("aboutPillarsGrid");
    if (pillarsGrid) {
      pillarsGrid.innerHTML = tr.about.pillars
        .map(
          (p) => `
          <article class="card pillar-card">
            <span class="pillar-icon">${icon(p.icon)}</span>
            <h4>${p.title}</h4>
            <p>${p.desc}</p>
          </article>`
        )
        .join("");
    }

    const skillsVideo = document.getElementById("skillsVideo");
    if (skillsVideo && !skillsVideo.getAttribute("src")) {
      skillsVideo.setAttribute("src", DATA.videos.skills.src);
    }

    // 4. Cómo trabajo
    setText("workflowEyebrow", tr.workflow.eyebrow);
    setText("workflowTitle", tr.workflow.title);
    setText("workflowSubtitle", tr.workflow.subtitle);
    setText("workflowDetailEyebrow", tr.workflow.detailLabel);
    renderWorkflow();

    // 5. Experiencia
    setText("expEyebrow", tr.experience.eyebrow);
    setText("expTitle", tr.experience.title);
    setText("expSubtitle", tr.experience.subtitle);
    setText("timelineTodayLabel", tr.experience.todayLabel);
    setText("expRespTitle", tr.experience.responsibilitiesTitle);
    setText("expCopyHashLabel", tr.experience.copyLinkBtn);
    if (!state.expSelectedId && tr.experience.items.length) {
      state.expSelectedId = tr.experience.items[0].id;
    }
    renderExperience();

    // 6. Mapa Europa
    setText("mapEyebrow", tr.europeMap.eyebrow);
    setText("mapTitle", tr.europeMap.title);
    setText("mapSubtitle", tr.europeMap.subtitle);
    renderEuropeCities();

    // 7. Habilidades
    setText("skillsEyebrow", tr.skills.eyebrow);
    setText("skillsTitle", tr.skills.title);
    setText("skillsSubtitle", tr.skills.subtitle);
    renderSkills();

    // 8. Proyectos
    setText("projectsEyebrow", tr.projects.eyebrow);
    setText("projectsTitle", tr.projects.title);
    setText("projectsSubtitle", tr.projects.subtitle);
    renderProjects();

    // 9. Educación
    setText("eduEyebrow", tr.education.eyebrow);
    setText("eduTitle", tr.education.title);
    setText("eduSubtitle", tr.education.subtitle);
    setText("eduDegreesTitle", tr.education.degreesTitle);
    setText("otherCertsTitle", tr.education.otherCertsTitle);
    renderEducation();

    // 11. Contacto
    setText("contactEyebrow", tr.contactSection.eyebrow);
    setText("contactTitle", tr.contactSection.title);
    setText("contactSubtitle", tr.contactSection.subtitle);
    setText("finalCtaTitle", tr.contactSection.finalCtaTitle);
    setText("finalCtaDesc", tr.contactSection.finalCtaDesc);
    setText("finalCtaBtnLabel", tr.contactSection.finalCtaBtn);
    renderContact();

    // 12 & 13. Footer y textos del chat
    setText("footerCopyright", tr.footer.copyright);
    setText("footerTopLink", tr.footer.backToTop);
    setText("chatFabLabel", tr.nav.askBtn);
    setText("chatDrawerTitle", tr.chat.title);
    setText("chatDrawerSubtitle", tr.chat.subtitleOnline);
    setText("chatSendLabel", tr.chat.sendBtn);

    hydrateIcons(document);
  }

  function renderStories() {
    const tr = t();
    const stories = tr.stories;
    const current = stories[state.storyIndex] || stories[0];

    const segs = document.getElementById("storiesSegments");
    if (segs) {
      segs.innerHTML = stories
        .map(
          (s, idx) =>
            `<button type="button" class="story-seg ${idx === state.storyIndex ? "active" : ""}" role="tab" aria-selected="${idx === state.storyIndex}" aria-label="${s.title}" data-story-idx="${idx}"></button>`
        )
        .join("");
    }
    setText("storyEyebrow", current.eyebrow);
    setText("storyTitle", current.title);
    setText("storyText", current.text);
    setText("storyCounter", `${state.storyIndex + 1} / ${stories.length}`);
  }

  function renderWorkflow() {
    const tr = t();
    const phases = tr.workflow.phases;
    const active = phases[state.workflowIndex] || phases[0];

    const diagram = document.getElementById("workflowDiagram");
    if (diagram) {
      diagram.innerHTML = phases
        .map(
          (ph, idx) => `
          <button type="button" class="card workflow-step ${idx === state.workflowIndex ? "active" : ""}" role="tab" aria-selected="${idx === state.workflowIndex}" data-phase-idx="${idx}">
            <span class="eyebrow">${tr.workflow.phaseCounterLabel} ${ph.num}</span>
            <strong>${ph.title}</strong>
            <small>${ph.short}</small>
          </button>`
        )
        .join("");
    }

    setText("workflowDetailTitle", `${active.num}. ${active.title}`);
    setText(
      "workflowCounter",
      `${tr.workflow.phaseCounterLabel} ${active.num} ${tr.workflow.ofLabel} 0${phases.length}`
    );
    setText("workflowDetailDesc", active.description);

    const tagsEl = document.getElementById("workflowDetailTags");
    if (tagsEl) {
      tagsEl.innerHTML = active.tags.map((tg) => `<span class="tag-chip">${tg}</span>`).join("");
    }
    const specsEl = document.getElementById("workflowDetailSpecs");
    if (specsEl) {
      specsEl.innerHTML = active.specs
        .map((sp) => `<li><span class="check-icon">${icon("check")}</span><span>${sp}</span></li>`)
        .join("");
    }
  }

  function renderExperience() {
    const tr = t();
    const allItems = tr.experience.items;
    const filtered = allItems.filter((item) =>
      state.expFilter === "all" ? true : item.type === state.expFilter
    );
    if (!filtered.length) return;

    let selectedIndex = filtered.findIndex((it) => it.id === state.expSelectedId);
    if (selectedIndex === -1) {
      selectedIndex = 0;
      state.expSelectedId = filtered[0].id;
    }
    const current = filtered[selectedIndex];

    const barsEl = document.getElementById("timelineBars");
    if (barsEl) {
      barsEl.innerHTML = filtered
        .map(
          (it) => `
          <button type="button" class="timeline-bar-btn ${it.id === current.id ? "active" : ""}" data-exp-id="${it.id}" role="tab" aria-selected="${it.id === current.id}">
            <span><strong>${it.org}</strong> — ${it.role}</span>
            <small>${it.periodDisplay}</small>
          </button>`
        )
        .join("");
    }

    setText("expDetailOrg", current.org);
    const badge = document.getElementById("expDetailCurrentBadge");
    if (badge) {
      badge.textContent = tr.experience.currentBadge;
      badge.hidden = !current.isCurrent;
    }
    setText("expDetailRole", current.role);
    setText("expDetailPeriod", current.periodDisplay);
    setText("expDetailDuration", current.durationDisplay);
    setText("expDetailLocation", current.location);
    setText("expDetailDesc", current.description);
    setText("expCounter", `${selectedIndex + 1} / ${filtered.length}`);

    const checksEl = document.getElementById("expDetailChecks");
    if (checksEl) {
      checksEl.innerHTML = current.checks
        .map((ch) => `<li><span class="check-icon">${icon("check")}</span><span>${ch}</span></li>`)
        .join("");
    }

    const tagsEl = document.getElementById("expDetailTags");
    if (tagsEl) {
      tagsEl.innerHTML = current.tags.map((tg) => `<span class="tag-chip">${tg}</span>`).join("");
    }
  }

  function renderEuropeCities() {
    const tr = t();
    const list = document.getElementById("europeCitiesList");
    if (!list) return;

    list.innerHTML = tr.europeMap.cities
      .map(
        (city) => `
        <article class="card city-card" data-city-card="${city.id}">
          <div class="city-card-head">
            <div>
              <span class="eyebrow">${city.badge}</span>
              <h3>${city.name}</h3>
            </div>
            <button type="button" class="btn-secondary btn-sm city-ask-ai" data-ai-prompt="${encodeURIComponent(city.aiPrompt)}">
              ${icon("sparkles")}
              <span>${tr.europeMap.askAiBtn}</span>
            </button>
          </div>
          <p>${city.summary}</p>
          <ul class="check-list">
            ${city.milestones.map((m) => `<li><span class="check-icon">${icon("check")}</span><span>${m}</span></li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  function renderSkills() {
    const tr = t();
    const skills = tr.skills.items;

    const filterGroup = document.getElementById("skillsFilterGroup");
    if (filterGroup) {
      filterGroup.innerHTML = tr.skills.categories
        .map((cat) => {
          const count =
            cat.id === "all"
              ? skills.length
              : skills.filter((s) => s.category === cat.id).length;
          return `<button type="button" class="filter-btn ${state.skillCategory === cat.id ? "active" : ""}" data-skill-cat="${cat.id}">${cat.label} (${count})</button>`;
        })
        .join("");
    }

    const grid = document.getElementById("skillsGrid");
    if (grid) {
      const visible =
        state.skillCategory === "all"
          ? skills
          : skills.filter((s) => s.category === state.skillCategory);

      grid.innerHTML = visible
        .map((sk) => {
          const catObj = tr.skills.categories.find((c) => c.id === sk.category);
          const count = sk.expIds.length;
          const posWord = count === 1 ? tr.skills.positionsSingular : tr.skills.positionsPlural;
          return `
          <button type="button" class="card skill-card ${state.activeSkillId === sk.id ? "active" : ""}" data-skill-id="${sk.id}">
            <div class="skill-card-top">
              <span class="skill-level">${sk.level}</span>
              <span class="skill-count">${count} ${posWord}</span>
            </div>
            <strong class="skill-name">${sk.name}</strong>
            <small class="skill-cat">${catObj ? catObj.label : sk.category}</small>
          </button>`;
        })
        .join("");
    }
  }

  function renderProjects() {
    const tr = t();
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    grid.innerHTML = tr.projects.items
      .map((proj) => {
        const videoBlock = proj.hasVideo
          ? `<div class="video-frame project-video-frame">
               <video class="lazy-video" controls preload="none" playsinline src="${DATA.videos[proj.videoKey].src}" aria-label="${proj.title}"></video>
             </div>`
          : "";
        const linkBlock = proj.linkUrl
          ? `<p class="project-link-note"><strong>${tr.projects.linkLabel}:</strong> ${proj.linkUrl}</p>`
          : "";
        return `
        <article class="card project-card" id="${proj.id}">
          <span class="eyebrow">${proj.badge}</span>
          <h3>${proj.title}</h3>
          ${videoBlock}
          <dl class="project-psr">
            <div><dt>${tr.projects.problemLabel}</dt><dd>${proj.problem}</dd></div>
            <div><dt>${tr.projects.solutionLabel}</dt><dd>${proj.solution}</dd></div>
            <div><dt>${tr.projects.resultLabel}</dt><dd>${proj.result}</dd></div>
          </dl>
          <div class="tag-list">
            ${proj.tools.map((tl) => `<span class="tag-chip">${tl}</span>`).join("")}
          </div>
          ${linkBlock}
        </article>`;
      })
      .join("");
  }

  function renderEducation() {
    const tr = t();
    const degreesList = document.getElementById("degreesList");
    if (degreesList) {
      degreesList.innerHTML = tr.education.degrees
        .map(
          (deg) => `
          <article class="card degree-card">
            <span class="eyebrow">${deg.dates}</span>
            <h4>${deg.title}</h4>
            <p class="degree-inst">${deg.institution}</p>
            <p>${deg.description}</p>
            <ul class="check-list">
              ${deg.achievements.map((a) => `<li><span class="check-icon">${icon("trophy")}</span><span>${a}</span></li>`).join("")}
            </ul>
            <div class="tag-list">
              ${deg.certChips.map((ch) => `<span class="tag-chip">${ch}</span>`).join("")}
            </div>
          </article>`
        )
        .join("");
    }

    const featuredCard = document.getElementById("featuredCertCard");
    if (featuredCard) {
      const fc = tr.education.featuredCert;
      featuredCard.innerHTML = `
        <span class="cert-badge">${icon("award")} ${tr.education.featuredCertBadge}</span>
        <h4>${fc.title}</h4>
        <p class="cert-meta">${fc.issuer} · ${fc.date}</p>
        <p>${fc.description}</p>
        <a href="${fc.syllabusUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">
          <span>${tr.education.featuredCertLinkText}</span>
          ${icon("externalLink")}
        </a>
        <p class="cert-placeholder-note"><small>${fc.credentialUrl}</small></p>
      `;
    }

    const otherList = document.getElementById("otherCertsList");
    if (otherList) {
      otherList.innerHTML = tr.education.otherCerts
        .map(
          (c) => `
          <li class="card other-cert-item">
            <div>
              <strong>${c.title}</strong>
              <p><small>${c.issuer} · ${c.meta}</small></p>
            </div>
            ${
              c.url
                ? `<a href="${c.url}" target="_blank" rel="noopener noreferrer" aria-label="${c.title}">${icon("externalLink")}</a>`
                : ""
            }
          </li>`
        )
        .join("");
    }
  }

  function renderContact() {
    const tr = t();
    const grid = document.getElementById("contactCardsGrid");
    if (!grid) return;

    const c = DATA.contact;
    const isPdfPlaceholder = DATA.meta.cvPdfUrl.startsWith("[COMPLETAR");
    grid.innerHTML = `
      <article class="card contact-card">
        <span class="contact-icon">${icon("mail")}</span>
        <h3>Email</h3>
        <p>${c.email}</p>
        <button type="button" class="btn-secondary btn-sm" id="copyEmailBtn">
          ${icon("copy")}
          <span>${tr.contactSection.copyEmailBtn}</span>
        </button>
      </article>

      <article class="card contact-card">
        <span class="contact-icon">${icon("phone")}</span>
        <h3>Teléfono</h3>
        <p>${c.phoneDisplay}</p>
        <a href="tel:${c.phoneHref}" class="btn-secondary btn-sm">
          ${icon("phone")}
          <span>${tr.contactSection.callBtn}</span>
        </a>
      </article>

      <article class="card contact-card">
        <span class="contact-icon">${icon("linkedin")}</span>
        <h3>LinkedIn</h3>
        <p>Martín Buerba Murias</p>
        <a href="${c.linkedin}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-sm">
          ${icon("externalLink")}
          <span>${tr.contactSection.linkedinBtn}</span>
        </a>
      </article>

      <article class="card contact-card">
        <span class="contact-icon">${icon("fileText")}</span>
        <h3>CV PDF</h3>
        <p>${isPdfPlaceholder ? DATA.meta.cvPdfUrl : "Curriculum Vitae"}</p>
        <a href="${isPdfPlaceholder ? "#contacto" : DATA.meta.cvPdfUrl}" class="btn-secondary btn-sm">
          ${icon("download")}
          <span>${tr.contactSection.cvBtn}</span>
        </a>
      </article>
    `;
  }

  // Inicialización Fase 1
  document.addEventListener("DOMContentLoaded", renderAll);
})();
