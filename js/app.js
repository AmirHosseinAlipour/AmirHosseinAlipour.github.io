/**
 * Portfolio runtime:
 * - Project filtering + skill-to-project cross-highlighting
 * - Accessible Case Study modal with deep-link hashes (#games/<id>)
 * - Built-in Unity WebGL iframe launcher with fullscreen toggle
 * - Email copy button and anti-spam contact form (Formspree-ready + mailto fallback)
 */
(function () {
  const DATA = window.SITE_DATA;
  if (!DATA) return;
  const COPY = DATA.copy;

  const ICONS = {
    github:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5Z"/></svg>',
    play:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>',
    external:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M10 14L20 4"/><path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5"/></svg>'
  };

  let state = {
    filter: "all",
    activeSkill: null,
    openProjectId: null,
    lastFocused: null,
    formLoadedAt: Date.now(),
    checkAnswer: 7
  };

  const els = {
    menuToggle: document.getElementById("menuToggle"),
    siteNav: document.getElementById("siteNav"),
    filterBar: document.getElementById("filterBar"),
    gamesShelf: document.getElementById("gamesShelf"),
    gamesEmpty: document.getElementById("gamesEmpty"),
    activeSkillBanner: document.getElementById("activeSkillBanner"),
    activeSkillText: document.getElementById("activeSkillText"),
    clearSkillBtn: document.getElementById("clearSkillBtn"),
    aboutParagraphs: document.getElementById("aboutParagraphs"),
    aboutFacts: document.getElementById("aboutFacts"),
    profilePhoto: document.getElementById("profilePhoto"),
    teachingList: document.getElementById("teachingList"),
    educationList: document.getElementById("educationList"),
    skillsMatrix: document.getElementById("skillsMatrix"),
    contactList: document.getElementById("contactList"),
    contactForm: document.getElementById("contactForm"),
    contactName: document.getElementById("contactName"),
    contactEmail: document.getElementById("contactEmail"),
    contactMessage: document.getElementById("contactMessage"),
    contactCheck: document.getElementById("contactCheck"),
    contactCheckLabel: document.getElementById("contactCheckLabel"),
    contactNote: document.getElementById("contactNote"),
    contactStatus: document.getElementById("contactStatus"),
    websiteField: document.getElementById("websiteField"),
    footerNote: document.getElementById("footerNote"),
    modal: document.getElementById("projectModal"),
    modalStudio: document.getElementById("modalStudio"),
    modalBody: document.getElementById("modalBody"),
    modalCloseBtn: document.getElementById("modalCloseBtn")
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getByPath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  function renderArtHtml(project) {
    if (project.coverImage) {
      return `<img src="${escapeHtml(project.coverImage)}" alt="${escapeHtml(project.title)}" loading="lazy">`;
    }
    const svgFn = window.GAME_ART && window.GAME_ART[project.id];
    return svgFn ? svgFn() : "";
  }

  function renderProjectLinks(project, isModal) {
    const actions = COPY.games.actions;
    const out = [];

    if (project.webglUrl) {
      out.push(
        `<button type="button" class="btn btn-webgl" data-play-webgl="${escapeHtml(project.id)}">${ICONS.play}<span>${escapeHtml(actions.playWebgl)}</span></button>`
      );
    }

    if (project.itchUrl) {
      if (project.webglOnItch && !project.webglUrl) {
        out.push(
          `<a class="btn btn-webgl" href="${escapeHtml(project.itchUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.play}<span>${escapeHtml(actions.playItch)}</span></a>`
        );
      } else {
        out.push(
          `<a class="btn btn-link-subtle" href="${escapeHtml(project.itchUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.external}<span>${escapeHtml(actions.itch)}</span></a>`
        );
      }
    }

    if (project.myketUrl) {
      out.push(
        `<a class="btn btn-link-subtle" href="${escapeHtml(project.myketUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.external}<span>${escapeHtml(actions.myket)}</span></a>`
      );
    }

    if (project.videoUrl) {
      out.push(
        `<a class="btn btn-link-subtle" href="${escapeHtml(project.videoUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.external}<span>${escapeHtml(actions.video)}</span></a>`
      );
    }

    if (project.githubUrl) {
      out.push(
        `<a class="btn btn-link-subtle" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>${escapeHtml(actions.github)}</span></a>`
      );
    }

    if (isModal && !project.webglUrl) {
      if (project.webglOnItch && project.itchUrl) {
        out.push(
          `<p class="webgl-tip" style="width:100%;margin-top:0.25rem;">${escapeHtml(COPY.games.modal.webglOnItchNote)}</p>`
        );
      } else {
        out.push(
          `<p class="webgl-tip" style="width:100%;margin-top:0.25rem;">${escapeHtml(COPY.games.modal.noBuildNote)}</p>`
        );
      }
    }

    return out.join("");
  }

  function applyStaticCopy() {
    document.title = COPY.pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", COPY.metaDescription);

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = getByPath(COPY, node.getAttribute("data-i18n"));
      if (typeof value === "string") node.textContent = value;
    });

    els.filterBar.setAttribute("aria-label", COPY.games.filterLabel);
    els.modalCloseBtn.setAttribute("aria-label", COPY.games.modal.close);

    els.contactName.placeholder = COPY.contact.namePlaceholder;
    els.contactEmail.placeholder = COPY.contact.emailPlaceholder;
    els.contactMessage.placeholder = COPY.contact.messagePlaceholder;
    els.contactCheck.placeholder = COPY.contact.checkPlaceholder;

    if (els.profilePhoto && DATA.profile.photo) {
      els.profilePhoto.src = DATA.profile.photo;
    }

    if (DATA.contactEndpoint) {
      els.contactNote.hidden = true;
    } else {
      els.contactNote.hidden = false;
      els.contactNote.textContent = COPY.contact.submitMailtoNote;
    }

    const year = new Date().getFullYear();
    els.footerNote.textContent = `${COPY.footer.note} (${year})`;

    updateCheckQuestionLabel();
  }

  function renderFilters() {
    const labels = COPY.games.filters;
    const keys = ["all", "unity", "jam", "academic"];
    els.filterBar.innerHTML = keys
      .map(
        (key) => `
        <button type="button" class="filter-btn" data-filter="${key}" aria-pressed="${state.filter === key && !state.activeSkill}">
          ${escapeHtml(labels[key])}
        </button>`
      )
      .join("");
  }

  function getFilteredProjects() {
    if (state.activeSkill) {
      return DATA.projects.filter((p) => state.activeSkill.projects.includes(p.id));
    }
    if (state.filter === "all") return DATA.projects;
    return DATA.projects.filter((p) => p.categories.includes(state.filter));
  }

  function renderProjects() {
    const dict = COPY.games;
    const list = getFilteredProjects();

    if (state.activeSkill) {
      els.activeSkillBanner.hidden = false;
      els.activeSkillText.textContent = `${dict.activeSkillPrefix} ${state.activeSkill.name}`;
    } else {
      els.activeSkillBanner.hidden = true;
    }

    if (list.length === 0) {
      els.gamesShelf.innerHTML = "";
      els.gamesEmpty.hidden = false;
      return;
    }
    els.gamesEmpty.hidden = true;

    const isDefaultAll = state.filter === "all" && !state.activeSkill;

    els.gamesShelf.innerHTML = list
      .map((project, index) => {
        const isWideLead = isDefaultAll && index === 0;
        const isWideTail = isDefaultAll && index === list.length - 1 && list.length === 4;
        const classes = ["game-entry"];
        if (isWideLead || isWideTail) classes.push("is-wide");
        if (isWideTail) classes.push("is-wide-reverse");
        if (state.activeSkill) classes.push("is-highlighted");

        const metaParts = [project.studio, project.platform];
        if (project.year) metaParts.push(project.year);

        const titleHtml = escapeHtml(project.title);

        return `
          <article class="${classes.join(" ")}" data-project-id="${escapeHtml(project.id)}">
            <button type="button" class="game-art-link" data-open-project="${escapeHtml(project.id)}" aria-label="${escapeHtml(dict.openCaseStudy)}: ${titleHtml}">
              ${renderArtHtml(project)}
              ${project.featured ? `<span class="featured-flag">${escapeHtml(dict.featuredBadge)}</span>` : ""}
            </button>
            <div class="game-body">
              <div class="game-meta-line">
                ${metaParts.map((part) => `<span>${escapeHtml(part)}</span>`).join("")}
              </div>
              <h3 class="game-title">
                <button type="button" class="game-title-btn" data-open-project="${escapeHtml(project.id)}">${titleHtml}</button>
              </h3>
              <p class="game-subtitle">${escapeHtml(project.subtitle)}</p>
              <p class="game-summary">${escapeHtml(project.summary)}</p>
              <ul class="tool-list">
                ${project.tools.map((tool) => `<li class="tool-item">${escapeHtml(tool)}</li>`).join("")}
              </ul>
              ${
                project.webglOnItch && project.itchUrl
                  ? `<p class="build-host-note">${escapeHtml(dict.webglOnItchNote)}</p>`
                  : ""
              }
              <div class="game-actions">
                <button type="button" class="btn btn-primary" data-open-project="${escapeHtml(project.id)}">${escapeHtml(dict.openCaseStudy)}</button>
                ${renderProjectLinks(project, false)}
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  function renderAbout() {
    els.aboutParagraphs.innerHTML = COPY.about.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    els.aboutFacts.innerHTML = COPY.about.facts
      .map(
        (fact) => `
        <div>
          <dt>${escapeHtml(fact.label)}</dt>
          <dd class="tabular">${escapeHtml(fact.value)}</dd>
        </div>`
      )
      .join("");
  }

  function renderExperience() {
    els.teachingList.innerHTML = DATA.teaching
      .map(
        (item) => `
        <li class="timeline-item">
          <p class="timeline-period">${escapeHtml(item.period)}</p>
          <h4 class="timeline-role">${escapeHtml(item.role)}</h4>
          <p class="timeline-place">${escapeHtml(item.place)}</p>
          <p class="timeline-detail">${escapeHtml(item.instructor)}</p>
        </li>`
      )
      .join("");

    els.educationList.innerHTML = DATA.education
      .map(
        (item) => `
        <li class="timeline-item">
          <p class="timeline-period">${escapeHtml(item.period)}</p>
          <h4 class="timeline-role">${escapeHtml(item.degree)}</h4>
          <p class="timeline-place">${escapeHtml(item.school)}</p>
          <p class="timeline-detail tabular">${escapeHtml(item.detail)}</p>
        </li>`
      )
      .join("");
  }

  function projectShortTitle(projectId) {
    const found = DATA.projects.find((p) => p.id === projectId);
    if (!found) return projectId;
    return found.title.replace(/\s*\([^)]*\)/, "");
  }

  function renderSkills() {
    const dict = COPY.skills;
    els.skillsMatrix.innerHTML = DATA.skillGroups
      .map(
        (group) => `
        <div class="skill-group">
          <h3 class="skill-group-title">${escapeHtml(group.label)}</h3>
          <ul class="skill-list">
            ${group.skills
              .map((skill) => {
                const hasProjects = skill.projects && skill.projects.length > 0;
                const isSelected = state.activeSkill && state.activeSkill.name === skill.name;

                if (hasProjects) {
                  const refs = skill.projects
                    .map(
                      (pid) =>
                        `<button type="button" class="skill-proj-link" data-open-project="${escapeHtml(pid)}">${escapeHtml(projectShortTitle(pid))}</button>`
                    )
                    .join("");
                  const teachingSuffix = skill.teaching
                    ? ` <a class="skill-proj-link" href="#experience">${escapeHtml(dict.teachingRef)}</a>`
                    : "";
                  return `
                    <li class="skill-row">
                      <button type="button" class="skill-trigger" data-skill-name="${escapeHtml(skill.name)}" aria-pressed="${Boolean(isSelected)}">
                        <span>${escapeHtml(skill.name)}</span>
                      </button>
                      <div class="skill-links">
                        <span>${escapeHtml(dict.usedInPrefix)}</span>
                        ${refs}${teachingSuffix}
                      </div>
                    </li>`;
                }

                const teachingOnly = skill.teaching
                  ? `<div class="skill-links"><a class="skill-proj-link" href="#experience">${escapeHtml(dict.teachingRef)}</a></div>`
                  : "";

                return `
                  <li class="skill-row">
                    <span class="skill-static">${escapeHtml(skill.name)}</span>
                    ${teachingOnly}
                  </li>`;
              })
              .join("")}
          </ul>
        </div>`
      )
      .join("");
  }

  function renderContactList() {
    const p = DATA.profile;
    const dict = COPY.contact;
    const rows = [
      {
        label: "Email",
        valueHtml: `<a href="mailto:${escapeHtml(p.email)}">${escapeHtml(p.email)}</a>
          <button type="button" class="copy-btn" id="copyEmailBtn">${escapeHtml(dict.copyEmail)}</button>`
      },
      {
        label: "Phone",
        valueHtml: `<a class="tabular" href="${escapeHtml(p.phoneHref)}">${escapeHtml(p.phone)}</a>`
      },
      {
        label: "LinkedIn",
        valueHtml: `<a href="${escapeHtml(p.linkedin)}" target="_blank" rel="noopener noreferrer">linkedin.com/in/amir-hossein-alipour</a>`
      },
      {
        label: "GitHub",
        valueHtml: `<a href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer">github.com/AmirHosseinAlipour</a>`
      }
    ];

    if (p.itch) {
      const displayItch = p.itch.replace(/^https?:\/\//, "").replace(/\/$/, "");
      rows.push({
        label: "itch.io",
        valueHtml: `<a href="${escapeHtml(p.itch)}" target="_blank" rel="noopener noreferrer">${escapeHtml(displayItch)}</a>`
      });
    }

    els.contactList.innerHTML = rows
      .map(
        (r) => `
        <li>
          <span class="contact-label">${escapeHtml(r.label)}</span>
          <span class="contact-value">${r.valueHtml}</span>
        </li>`
      )
      .join("");

    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(p.email);
          copyBtn.textContent = dict.copiedEmail;
          window.setTimeout(() => {
            copyBtn.textContent = COPY.contact.copyEmail;
          }, 1800);
        } catch (_) {
          const temp = document.createElement("input");
          temp.value = p.email;
          document.body.appendChild(temp);
          temp.select();
          try {
            document.execCommand("copy");
            copyBtn.textContent = dict.copiedEmail;
          } finally {
            document.body.removeChild(temp);
          }
        }
      });
    }
  }

  function renderModalSummary(project) {
    const m = COPY.games.modal;
    els.modalStudio.textContent = [project.studio, project.platform, project.year]
      .filter(Boolean)
      .join(" / ");

    const highlights = project.highlights || [];

    els.modalBody.innerHTML = `
      <div class="modal-cover">${renderArtHtml(project)}</div>
      <h2 class="modal-title" id="modalTitle">${escapeHtml(project.title)}</h2>
      <p class="modal-subtitle">${escapeHtml(project.subtitle)}</p>
      <div class="modal-actions">${renderProjectLinks(project, true)}</div>

      <div class="modal-grid">
        <div class="modal-block">
          <h3>${escapeHtml(m.role)}</h3>
          <p>${escapeHtml(project.role)}</p>
        </div>
        <div class="modal-block">
          <h3>${escapeHtml(m.tools)}</h3>
          <ul class="tool-list">
            ${project.tools.map((tool) => `<li class="tool-item">${escapeHtml(tool)}</li>`).join("")}
          </ul>
        </div>
        <div class="modal-block">
          <h3>${escapeHtml(m.mechanic)}</h3>
          <p>${escapeHtml(project.mechanic)}</p>
        </div>
        <div class="modal-block">
          <h3>${escapeHtml(m.challenge)}</h3>
          <p>${escapeHtml(project.challenge)}</p>
        </div>
        ${
          highlights.length
            ? `<div class="modal-block is-full">
                <h3>${escapeHtml(m.highlights)}</h3>
                <ul class="modal-highlights">
                  ${highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                </ul>
              </div>`
            : ""
        }
      </div>`;
  }

  function renderModalWebgl(project) {
    const m = COPY.games.modal;
    els.modalStudio.textContent = `${project.title} — ${m.playableTitle}`;
    els.modalBody.innerHTML = `
      <div class="webgl-wrapper">
        <div class="webgl-toolbar">
          <button type="button" class="btn btn-secondary" data-back-summary="${escapeHtml(project.id)}">${escapeHtml(m.exitWebgl)}</button>
          <button type="button" class="btn btn-primary" id="webglFullscreenBtn">${escapeHtml(m.fullscreen)}</button>
        </div>
        <iframe
          id="webglFrame"
          class="webgl-frame"
          src="${escapeHtml(project.webglUrl)}"
          title="${escapeHtml(project.title)} WebGL build"
          allow="fullscreen; autoplay"
          sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-forms"
        ></iframe>
        <p class="webgl-tip">${escapeHtml(m.webglTip)}</p>
      </div>`;

    const fsBtn = document.getElementById("webglFullscreenBtn");
    const frame = document.getElementById("webglFrame");
    if (fsBtn && frame) {
      fsBtn.addEventListener("click", () => {
        if (frame.requestFullscreen) {
          frame.requestFullscreen().catch(() => {});
        }
      });
    }
  }

  function openProjectModal(projectId, startWebgl) {
    const project = DATA.projects.find((p) => p.id === projectId);
    if (!project) return;

    state.lastFocused = document.activeElement;
    state.openProjectId = project.id;

    if (startWebgl && project.webglUrl) {
      renderModalWebgl(project);
    } else {
      renderModalSummary(project);
    }

    els.modal.hidden = false;
    document.body.classList.add("no-scroll");
    els.modalCloseBtn.focus();

    if (window.location.hash !== `#games/${project.id}`) {
      window.history.replaceState(null, "", `#games/${project.id}`);
    }
  }

  function closeProjectModal() {
    if (els.modal.hidden) return;
    // Clearing modalBody unloads any active WebGL iframe cleanly
    els.modalBody.innerHTML = "";
    els.modal.hidden = true;
    state.openProjectId = null;
    document.body.classList.remove("no-scroll");

    if (window.location.hash.startsWith("#games/")) {
      window.history.replaceState(null, "", "#games");
    }
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
    }
  }

  function generateCheckQuestion() {
    const a = 2 + Math.floor(Math.random() * 6);
    const b = 2 + Math.floor(Math.random() * 6);
    state.checkA = a;
    state.checkB = b;
    state.checkAnswer = a + b;
    updateCheckQuestionLabel();
  }

  function updateCheckQuestionLabel() {
    els.contactCheckLabel.textContent = `${COPY.contact.checkLabelPrefix} ${state.checkA} + ${state.checkB} = ?`;
  }

  function showFormStatus(msg, kind) {
    els.contactStatus.textContent = msg;
    els.contactStatus.className = `form-status ${kind === "error" ? "is-error" : "is-success"}`;
    els.contactStatus.hidden = false;
  }

  function renderAll() {
    applyStaticCopy();
    renderFilters();
    renderProjects();
    renderAbout();
    renderExperience();
    renderSkills();
    renderContactList();
  }

  // Event listeners
  els.menuToggle.addEventListener("click", () => {
    const open = els.siteNav.classList.toggle("is-open");
    els.menuToggle.setAttribute("aria-expanded", String(open));
  });

  els.siteNav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      els.siteNav.classList.remove("is-open");
      els.menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  els.filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    state.filter = btn.getAttribute("data-filter");
    state.activeSkill = null;
    renderFilters();
    renderProjects();
    renderSkills();
  });

  els.clearSkillBtn.addEventListener("click", () => {
    state.activeSkill = null;
    renderFilters();
    renderProjects();
    renderSkills();
  });

  document.addEventListener("click", (e) => {
    const skillBtn = e.target.closest("[data-skill-name]");
    if (skillBtn) {
      const name = skillBtn.getAttribute("data-skill-name");
      let matched = null;
      DATA.skillGroups.forEach((g) => {
        const s = g.skills.find((item) => item.name === name);
        if (s) matched = s;
      });
      if (matched) {
        if (state.activeSkill && state.activeSkill.name === matched.name) {
          state.activeSkill = null;
        } else {
          state.activeSkill = matched;
          state.filter = "all";
        }
        renderFilters();
        renderProjects();
        renderSkills();
        if (state.activeSkill) {
          document.getElementById("games").scrollIntoView({ behavior: "smooth" });
        }
      }
      return;
    }

    const playBtn = e.target.closest("[data-play-webgl]");
    if (playBtn) {
      openProjectModal(playBtn.getAttribute("data-play-webgl"), true);
      return;
    }

    const backBtn = e.target.closest("[data-back-summary]");
    if (backBtn) {
      const p = DATA.projects.find((item) => item.id === backBtn.getAttribute("data-back-summary"));
      if (p) renderModalSummary(p);
      return;
    }

    const openBtn = e.target.closest("[data-open-project]");
    if (openBtn) {
      openProjectModal(openBtn.getAttribute("data-open-project"), false);
    }
  });

  els.modalCloseBtn.addEventListener("click", closeProjectModal);
  els.modal.addEventListener("click", (e) => {
    if (e.target === els.modal) closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if (els.modal.hidden) return;
    if (e.key === "Escape") {
      closeProjectModal();
      return;
    }
    if (e.key === "Tab") {
      const focusable = Array.from(
        els.modal.querySelectorAll('a[href], button:not([disabled]), iframe, input, textarea, [tabindex]:not([tabindex="-1"])')
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Contact form with honeypot, dwell-time check, and arithmetic check
  els.contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const errs = COPY.contact.errors;

    if (els.websiteField.value.trim() !== "") {
      showFormStatus(errs.spam, "error");
      return;
    }

    if (Date.now() - state.formLoadedAt < 2500) {
      showFormStatus(errs.tooFast, "error");
      return;
    }

    const name = els.contactName.value.trim();
    const email = els.contactEmail.value.trim();
    const message = els.contactMessage.value.trim();
    const checkVal = Number(els.contactCheck.value.trim());

    if (!name || !email || !message) {
      showFormStatus(errs.required, "error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormStatus(errs.email, "error");
      return;
    }

    if (checkVal !== state.checkAnswer) {
      showFormStatus(errs.captcha, "error");
      generateCheckQuestion();
      els.contactCheck.value = "";
      return;
    }

    if (els.profilePhoto && DATA.profile.photo) {
      els.profilePhoto.src = DATA.profile.photo;
    }

    if (DATA.contactEndpoint) {
      try {
        const res = await fetch(DATA.contactEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message })
        });
        if (!res.ok) throw new Error("request failed");
        els.contactForm.reset();
        generateCheckQuestion();
        state.formLoadedAt = Date.now();
        showFormStatus(COPY.contact.successSent, "success");
      } catch (_) {
        showFormStatus(errs.network, "error");
      }
      return;
    }

    // Zero-backend GitHub Pages fallback: pre-filled mailto draft
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;
    showFormStatus(COPY.contact.successMailto, "success");
    generateCheckQuestion();
    els.contactCheck.value = "";
  });

  // Init
  generateCheckQuestion();
  renderAll();

  // Support deep link directly into a game case study (e.g. #games/hollow-host)
  if (window.location.hash.startsWith("#games/")) {
    const id = window.location.hash.slice("#games/".length);
    if (DATA.projects.some((p) => p.id === id)) {
      openProjectModal(id, false);
    }
  }
})();
