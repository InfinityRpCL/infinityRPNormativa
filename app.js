(function () {
  const data = window.INFINITY_DATA;
  const sections = data.sections;
  const categories = data.categories;

  const ORIGINAL_DATA = JSON.parse(JSON.stringify({ categories, sections }));

  // Huella de la normativa publicada en data/*.js. Si cambia, las copias
  // locales hechas sobre una versión anterior quedan obsoletas.
  const BASE_VERSION = (function (str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 16777619) >>> 0;
    }
    return h.toString(16);
  })(JSON.stringify(ORIGINAL_DATA));

  function applyCustomData(custom) {
    if (!custom || !Array.isArray(custom.sections)) return false;
    if (Array.isArray(custom.categories)) {
      categories.length = 0;
      custom.categories.forEach((c) => categories.push(c));
    }
    sections.length = 0;
    custom.sections.forEach((s) => sections.push(s));
    if (totalBadge) totalBadge.textContent = `${sections.length} secciones`;
    return true;
  }

  const sidebarNav = document.getElementById('sidebar-nav');
  const contentContainer = document.getElementById('content-container');
  const tocNav = document.getElementById('toc-nav');
  const tocSidebar = document.getElementById('toc-sidebar');
  const totalBadge = document.getElementById('total-sections-badge');
  const readingProgress = document.getElementById('reading-progress');

  const menuToggle = document.getElementById('menu-toggle');
  const sidebar = document.getElementById('sidebar');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  const viewAllBtn = document.getElementById('view-all-btn');
  const compactToggle = document.getElementById('compact-toggle');
  const tocTopBtn = document.getElementById('toc-top-btn');
  const printBtn = document.getElementById('print-btn');
  const backToTopBtn = document.getElementById('back-to-top');
  const toastEl = document.getElementById('toast');

  const searchTrigger = document.getElementById('search-trigger');
  const searchModal = document.getElementById('search-modal');
  const searchBackdrop = document.getElementById('search-modal-backdrop');
  const searchInput = document.getElementById('search-input');
  const searchQuickTags = document.getElementById('search-quick-tags');
  const searchResultsEl = document.getElementById('search-results');
  const searchClose = document.getElementById('search-close');

  let currentSectionId = 'bienvenida';
  let searchResults = [];
  let selectedSearchIndex = 0;
  let toastTimer = null;
  let tocObserver = null;
  const collapsedGroups = new Set();

  totalBadge.textContent = `${sections.length} secciones`;

  /* ---------------- Compact Mode Persistence ---------------- */
  if (localStorage.getItem('infinity_compact') === '1') {
    document.body.classList.add('compact-mode');
    compactToggle.classList.add('active');
    compactToggle.setAttribute('aria-pressed', 'true');
  }

  compactToggle.addEventListener('click', () => {
    const active = document.body.classList.toggle('compact-mode');
    compactToggle.classList.toggle('active', active);
    compactToggle.setAttribute('aria-pressed', active ? 'true' : 'false');
    localStorage.setItem('infinity_compact', active ? '1' : '0');
    showToast(active ? 'Vista compacta activada' : 'Vista estándar activada');
  });

  if (tocTopBtn) {
    tocTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  /* ---------------- Utilities ---------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function copyText(text, label) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => showToast(label || 'Copiado al portapapeles'));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(label || 'Copiado al portapapeles');
      } catch (_) {}
      document.body.removeChild(ta);
    }
  }

  function getCategoryTitle(catId) {
    const cat = categories.find((c) => c.id === catId);
    return cat ? cat.title : '';
  }

  /* ---------------- Sidebar ---------------- */
  function renderSidebar() {
    const activeSec = sections.find((s) => s.id === currentSectionId);
    if (activeSec) {
      collapsedGroups.delete(activeSec.category);
    }

    sidebarNav.innerHTML = categories
      .map((cat) => {
        const catSections = sections.filter((s) => s.category === cat.id);
        const isCollapsed = collapsedGroups.has(cat.id);
        return `
          <div class="nav-group ${isCollapsed ? 'collapsed' : ''}" data-cat="${escapeHtml(cat.id)}">
            <button type="button" class="nav-group-toggle" aria-expanded="${!isCollapsed}">
              <span>${escapeHtml(cat.title)}</span>
              <svg class="nav-group-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </button>
            <div class="nav-group-list">
              ${catSections
                .map(
                  (sec) => `
                <button
                  type="button"
                  class="nav-item ${sec.id === currentSectionId ? 'active' : ''}"
                  data-section="${escapeHtml(sec.id)}"
                >
                  <span class="nav-emoji">${sec.emoji}</span>
                  <span class="nav-title">${escapeHtml(sec.title)}</span>
                </button>`
                )
                .join('')}
            </div>
          </div>
        `;
      })
      .join('');

    sidebarNav.querySelectorAll('.nav-group-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.nav-group');
        const catId = group.dataset.cat;
        if (collapsedGroups.has(catId)) {
          collapsedGroups.delete(catId);
          group.classList.remove('collapsed');
          btn.setAttribute('aria-expanded', 'true');
        } else {
          collapsedGroups.add(catId);
          group.classList.add('collapsed');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    sidebarNav.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigateTo(btn.dataset.section);
        closeMobileSidebar();
      });
    });
  }

  function openMobileSidebar() {
    sidebar.classList.add('open');
    sidebarBackdrop.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
  }

  function closeMobileSidebar() {
    sidebar.classList.remove('open');
    sidebarBackdrop.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  menuToggle.addEventListener('click', () => {
    if (sidebar.classList.contains('open')) closeMobileSidebar();
    else openMobileSidebar();
  });
  sidebarBackdrop.addEventListener('click', closeMobileSidebar);

  /* ---------------- Rendering Helpers ---------------- */
  function renderCallout(c) {
    const type = c.type || 'important';
    const iconMap = {
      important: '⚠️',
      danger: '🚨',
      example: '💡',
      info: 'ℹ️'
    };
    return `
      <div class="callout ${escapeHtml(type)}">
        <div class="callout-title">${iconMap[type] || '📌'} ${escapeHtml(c.title || 'Importante')}</div>
        ${(c.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        ${c.bullets ? `<ul>${c.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
      </div>
    `;
  }

  function renderItem(sectionId, item) {
    const searchText = [
      item.num,
      item.tag,
      item.title,
      ...(item.paragraphs || []),
      ...(item.bullets || []),
      ...(item.commands || []),
      ...((item.subsections || []).flatMap((s) => [s.title, ...(s.paragraphs || []), ...(s.bullets || [])])),
      ...((item.callouts || []).flatMap((c) => [c.title, ...(c.paragraphs || []), ...(c.bullets || [])]))
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return `
      <article
        class="rule-card"
        id="${escapeHtml(item.id)}"
        data-search="${escapeHtml(searchText)}"
        data-has-tag="${item.tag ? '1' : '0'}"
      >
        <div class="rule-card-header">
          <div class="rule-card-title-wrap">
            ${item.num ? `<span class="rule-num">${escapeHtml(item.num)}</span>` : ''}
            <h3>${escapeHtml(item.title)}</h3>
            ${item.tag ? `<span class="rule-tag">${escapeHtml(item.tag)}</span>` : ''}
          </div>
          <div class="rule-card-actions">
            <div class="staff-item-actions">
              <button type="button" class="staff-mini-btn" data-staff-edit-item="${escapeHtml(sectionId)}/${escapeHtml(item.id)}" title="Editar esta regla">✏️</button>
              <button type="button" class="staff-mini-btn" data-staff-move-item="${escapeHtml(sectionId)}/${escapeHtml(item.id)}/up" title="Subir regla">↑</button>
              <button type="button" class="staff-mini-btn" data-staff-move-item="${escapeHtml(sectionId)}/${escapeHtml(item.id)}/down" title="Bajar regla">↓</button>
              <button type="button" class="staff-mini-btn danger" data-staff-del-item="${escapeHtml(sectionId)}/${escapeHtml(item.id)}" title="Eliminar regla">🗑️</button>
            </div>
            <button
              type="button"
              class="anchor-btn"
              title="Copiar enlace directo a esta regla"
              data-copy-anchor="${escapeHtml(sectionId + '/' + item.id)}"
            >#</button>
          </div>
        </div>

        <div class="rule-body">
          ${(item.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}

          ${item.bullets ? `<ul>${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}

          ${(item.commands || [])
            .map(
              (cmd) => `
            <div class="cmd-block">
              <code>${escapeHtml(cmd)}</code>
              <button type="button" class="cmd-copy" data-copy-cmd="${escapeHtml(cmd)}">Copiar</button>
            </div>`
            )
            .join('')}

          ${(item.subsections || [])
            .map(
              (sub) => `
            <div class="sub-block">
              <h4>${escapeHtml(sub.title)}</h4>
              ${(sub.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
              ${sub.bullets ? `<ul>${sub.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
            </div>`
            )
            .join('')}

          ${(item.callouts || []).map(renderCallout).join('')}
        </div>
      </article>
    `;
  }

  function renderPortalFooter() {
    return `
      <footer class="portal-footer">
        <span>INFINITY ROLE PLAY · Normativa Oficial</span>
        <div class="portal-footer-links">
          <a href="#indice" data-nav="indice">Índice General</a>
          <a href="#comandos" data-nav="comandos">Comandos</a>
          <a href="#staff-reportes" data-nav="staff-reportes">Staff y Reportes</a>
        </div>
      </footer>
    `;
  }

  /* ---------------- Overview / Índice General ---------------- */
  function renderIndexPage() {
    currentSectionId = 'indice';
    renderSidebar();
    tocSidebar.style.visibility = 'hidden';

    contentContainer.innerHTML = `
      <div class="section-header">
        <div class="breadcrumb">∞ Infinity Role Play · Mapa Completo</div>
        <div class="section-title-row">
          <h1 class="section-title">Índice General de Normativas</h1>
        </div>
        <p class="section-lead">Explora las ${sections.length} secciones oficiales de Infinity Role Play organizadas por categoría o utiliza <kbd>Ctrl + K</kbd> para buscar cualquier término al instante.</p>
      </div>

      ${categories
        .map((cat) => {
          const catSections = sections.filter((s) => s.category === cat.id);
          return `
            <section style="margin-bottom: 30px;">
              <h2 style="font-family: var(--font-display); font-size: 1.1rem; margin: 0 0 12px; color: var(--accent-primary); letter-spacing: 0.02em;">${escapeHtml(cat.title)}</h2>
              <div class="grid-cards">
                ${catSections
                  .map(
                    (sec) => `
                  <a href="#${escapeHtml(sec.id)}" class="mini-card clickable" data-nav="${escapeHtml(sec.id)}">
                    <div class="mini-card-icon">${sec.emoji}</div>
                    <h4>${escapeHtml(sec.title)}</h4>
                    <p>${escapeHtml(sec.lead)}</p>
                  </a>
                `
                  )
                  .join('')}
              </div>
            </section>
          `;
        })
        .join('')}

      ${renderPortalFooter()}
    `;

    bindContentInteractions();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ---------------- Section View ---------------- */
  function renderSection(sectionId, itemId) {
    const idx = sections.findIndex((s) => s.id === sectionId);
    if (idx === -1) {
      renderIndexPage();
      return;
    }

    const sec = sections[idx];
    currentSectionId = sec.id;
    renderSidebar();
    tocSidebar.style.visibility = 'visible';

    const prevSec = idx > 0 ? sections[idx - 1] : null;
    const nextSec = idx < sections.length - 1 ? sections[idx + 1] : null;

    let html = `
      <div class="section-header">
        <div class="breadcrumb">${sec.emoji} ${escapeHtml(getCategoryTitle(sec.category))}</div>
        <div class="section-title-row">
          <h1 class="section-title">${escapeHtml(sec.title)}</h1>
          <div class="section-title-actions">
            <div class="staff-section-actions">
              <button type="button" class="staff-inline-btn" data-staff-edit-section="${escapeHtml(sec.id)}">✏️ Editar sección</button>
              <button type="button" class="staff-inline-btn primary" data-staff-add-item="${escapeHtml(sec.id)}">+ Agregar regla</button>
            </div>
            <button type="button" class="copy-link-btn" data-copy-anchor="${escapeHtml(sec.id)}">
              🔗 Copiar enlace
            </button>
          </div>
        </div>
        ${sec.lead ? `<p class="section-lead">${escapeHtml(sec.lead)}</p>` : ''}
      </div>
    `;

    if (sec.hero) {
      html += `
        <div class="hero-banner">
          <div class="hero-banner-media">
            <img src="assets/banner.jpg" alt="Banner oficial de Infinity Role Play" loading="eager" />
          </div>
          <div class="hero-banner-body">
            <div class="hero-top-strip">
              <span class="hero-tag">${escapeHtml(sec.hero.tag)}</span>
              <div class="hero-stats">
                <span class="hero-stat-pill">${sections.length} Secciones</span>
                <span class="hero-stat-pill">41 Conceptos</span>
                <span class="hero-stat-pill">Ctrl+K Buscador</span>
              </div>
            </div>
            <h2>${escapeHtml(sec.hero.heading)}</h2>
            ${sec.hero.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
            <div class="hero-actions">
              <button type="button" class="btn-primary" data-nav="${escapeHtml(sec.hero.ctaPrimary.target)}">
                ${escapeHtml(sec.hero.ctaPrimary.label)} →
              </button>
              <button type="button" class="btn-secondary" data-nav="${escapeHtml(sec.hero.ctaSecondary.target)}">
                ${escapeHtml(sec.hero.ctaSecondary.label)}
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (sec.highlights && sec.highlights.length) {
      html += `
        <h2 style="font-family: var(--font-display); font-size: 1.25rem; margin: 0 0 12px;">${escapeHtml(sec.highlightsTitle || 'Puntos clave')}</h2>
        <div class="grid-cards">
          ${sec.highlights
            .map(
              (h) => `
            <div class="mini-card">
              <div class="mini-card-icon">${h.icon}</div>
              <h4>${escapeHtml(h.title)}</h4>
              <p>${escapeHtml(h.text)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    }

    if (sec.topCallout) {
      html += `<div style="margin-bottom: 18px;">${renderCallout(sec.topCallout)}</div>`;
    }

    if (sec.table) {
      html += `
        <div class="robbery-selector" id="robbery-selector">
          <div class="robbery-selector-head">
            <h3>⚡ Verificador Rápido de Requisitos</h3>
            <span style="font-size: 12px; color: var(--text-muted);">Selecciona un robo</span>
          </div>
          <div class="robbery-pills">
            ${sec.table.rows
              .map(
                (row, rIdx) => `
              <button type="button" class="robbery-pill ${rIdx === 0 ? 'active' : ''}" data-robbery-idx="${rIdx}">
                ${escapeHtml(row[0])}
              </button>
            `
              )
              .join('')}
          </div>
          <div class="robbery-result-grid" id="robbery-result-grid"></div>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${sec.table.rows
                .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    if (sec.filterable) {
      html += `
        <div class="filter-toolbar">
          <div class="inline-filter">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input id="inline-filter-input" type="search" placeholder="${escapeHtml(sec.filterPlaceholder || 'Filtrar reglas...')}" autocomplete="off" />
            <span id="inline-filter-count" class="filter-count">${sec.items.length} / ${sec.items.length}</span>
          </div>
          <div class="filter-chips">
            <button type="button" class="filter-chip active" data-chip="all">Todos</button>
            <button type="button" class="filter-chip" data-chip="tags">Solo con Siglas (PG, MG, PK, CK...)</button>
            <button type="button" class="filter-chip" data-chip="kill">Muerte / Memoria (PK, PKT, CK, RK)</button>
            <button type="button" class="filter-chip" data-chip="drive">Conducción / Combate</button>
          </div>
        </div>
      `;
    }

    html += `<div class="rules-stack" id="rules-stack">`;
    html += (sec.items || []).map((item) => renderItem(sec.id, item)).join('');
    html += `</div>`;

    html += `
      <nav class="section-pagination" aria-label="Navegación entre secciones">
        ${
          prevSec
            ? `<a href="#${escapeHtml(prevSec.id)}" class="page-link prev" data-nav="${escapeHtml(prevSec.id)}">
                <span class="dir">← Anterior</span>
                <span class="name">${prevSec.emoji} ${escapeHtml(prevSec.title)}</span>
              </a>`
            : '<div></div>'
        }
        ${
          nextSec
            ? `<a href="#${escapeHtml(nextSec.id)}" class="page-link next" data-nav="${escapeHtml(nextSec.id)}">
                <span class="dir">Siguiente →</span>
                <span class="name">${nextSec.emoji} ${escapeHtml(nextSec.title)}</span>
              </a>`
            : ''
        }
      </nav>

      ${renderPortalFooter()}
    `;

    contentContainer.innerHTML = html;
    renderToc(sec.items || []);
    bindContentInteractions();

    /* Interactive Robbery Quick Selector */
    if (sec.table) {
      const resultGrid = document.getElementById('robbery-result-grid');
      const pills = document.querySelectorAll('.robbery-pill');

      function showRobbery(rIdx) {
        const row = sec.table.rows[rIdx];
        if (!row) return;
        resultGrid.innerHTML = sec.table.headers
          .map(
            (hdr, hIdx) => `
          <div class="robbery-stat-box">
            <span class="label">${escapeHtml(hdr)}</span>
            <span class="value">${escapeHtml(row[hIdx] || '—')}</span>
          </div>
        `
          )
          .join('');
      }

      showRobbery(0);
      pills.forEach((p) => {
        p.addEventListener('click', () => {
          pills.forEach((x) => x.classList.remove('active'));
          p.classList.add('active');
          showRobbery(Number(p.dataset.robberyIdx));
        });
      });
    }

    /* Inline Filter + Chips */
    if (sec.filterable) {
      const filterInput = document.getElementById('inline-filter-input');
      const filterCount = document.getElementById('inline-filter-count');
      const cards = Array.from(document.querySelectorAll('#rules-stack .rule-card'));
      const chips = Array.from(document.querySelectorAll('.filter-chip'));
      let activeChip = 'all';

      function applyFilter() {
        const q = filterInput.value.trim().toLowerCase();
        let visible = 0;
        cards.forEach((card) => {
          const text = card.dataset.search;
          const matchText = !q || text.includes(q);
          let matchChip = true;
          if (activeChip === 'tags') {
            matchChip = card.dataset.hasTag === '1';
          } else if (activeChip === 'kill') {
            matchChip = /\b(pk|pkt|ck|rk|mk|hk|dm|vdm)\b/.test(text);
          } else if (activeChip === 'drive') {
            matchChip = /(vehículo|conduc|dispar|arma|herida|drive|zigzag|bunny)/.test(text);
          }

          const show = matchText && matchChip;
          card.style.display = show ? '' : 'none';
          if (show) visible++;
        });
        filterCount.textContent = `${visible} / ${cards.length}`;
      }

      filterInput.addEventListener('input', applyFilter);
      chips.forEach((chip) => {
        chip.addEventListener('click', () => {
          chips.forEach((c) => c.classList.remove('active'));
          chip.classList.add('active');
          activeChip = chip.dataset.chip;
          applyFilter();
        });
      });
    }

    if (itemId) {
      const target = document.getElementById(itemId);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          target.classList.add('highlight-target');
          setTimeout(() => target.classList.remove('highlight-target'), 2200);
        }, 40);
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ---------------- Right TOC & Scrollspy ---------------- */
  function renderToc(items) {
    if (tocObserver) {
      tocObserver.disconnect();
      tocObserver = null;
    }

    if (!items.length) {
      tocNav.innerHTML = '';
      return;
    }

    tocNav.innerHTML = items
      .map(
        (item) => `
      <a href="#${escapeHtml(currentSectionId)}/${escapeHtml(item.id)}" class="toc-link" data-toc-id="${escapeHtml(item.id)}">
        ${item.num ? escapeHtml(item.num) + '. ' : ''}${escapeHtml(item.title)}
      </a>
    `
      )
      .join('');

    tocNav.querySelectorAll('.toc-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById(link.dataset.tocId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    const cards = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    if ('IntersectionObserver' in window && cards.length) {
      tocObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries.find((e) => e.isIntersecting);
          if (visible) {
            const id = visible.target.id;
            tocNav.querySelectorAll('.toc-link').forEach((l) => {
              l.classList.toggle('active', l.dataset.tocId === id);
            });
          }
        },
        { rootMargin: '-80px 0px -65% 0px', threshold: 0.01 }
      );
      cards.forEach((c) => tocObserver.observe(c));
    }
  }

  function bindContentInteractions() {
    contentContainer.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo(el.dataset.nav);
      });
    });

    contentContainer.querySelectorAll('[data-copy-anchor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const hash = '#' + btn.dataset.copyAnchor;
        const url = window.location.href.split('#')[0] + hash;
        history.replaceState(null, '', hash);
        copyText(url, 'Enlace copiado al portapapeles');
      });
    });

    contentContainer.querySelectorAll('[data-copy-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        copyText(btn.dataset.copyCmd, 'Comando copiado');
      });
    });
  }

  /* ---------------- Navigation & Hash Routing ---------------- */
  function navigateTo(sectionId, itemId) {
    const hash = itemId ? `#${sectionId}/${itemId}` : `#${sectionId}`;
    if (window.location.hash !== hash) {
      history.pushState(null, '', hash);
    }
    handleHash();
  }

  function handleHash() {
    const raw = (window.location.hash || '#bienvenida').replace(/^#/, '');
    const [secId, itemId] = raw.split('/');
    if (secId === 'indice') {
      renderIndexPage();
    } else {
      renderSection(secId || 'bienvenida', itemId || null);
    }
  }

  window.addEventListener('hashchange', handleHash);
  viewAllBtn.addEventListener('click', () => navigateTo('indice'));
  document.querySelector('.brand').addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('bienvenida');
  });

  /* ---------------- Global Search ---------------- */
  function buildSearchIndex() {
    const entries = [];
    sections.forEach((sec) => {
      (sec.items || []).forEach((item) => {
        const chunks = [
          ...(item.paragraphs || []),
          ...(item.bullets || []),
          ...(item.commands || []),
          ...((item.subsections || []).flatMap((s) => [s.title, ...(s.paragraphs || []), ...(s.bullets || [])])),
          ...((item.callouts || []).flatMap((c) => [c.title, ...(c.paragraphs || []), ...(c.bullets || [])]))
        ].filter(Boolean);

        entries.push({
          sectionId: sec.id,
          sectionTitle: sec.title,
          sectionEmoji: sec.emoji,
          itemId: item.id,
          itemTitle: `${item.num ? item.num + '. ' : ''}${item.title}`,
          tag: item.tag || '',
          body: chunks.join(' ')
        });
      });
    });
    return entries;
  }

  let searchIndex = buildSearchIndex();
  const quickSearchTerms = ['Metagaming', 'Zona Roja', 'Fleeca', '/entorno', 'CK', 'F8 Quit', 'LSPD'];

  if (searchQuickTags) {
    searchQuickTags.innerHTML =
      '<span>Sugerencias:</span>' +
      quickSearchTerms
        .map((t) => `<button type="button" class="quick-tag-btn" data-q="${escapeHtml(t)}">${escapeHtml(t)}</button>`)
        .join('');

    searchQuickTags.querySelectorAll('.quick-tag-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        searchInput.value = btn.dataset.q;
        runSearch(btn.dataset.q);
        searchInput.focus();
      });
    });
  }

  function openSearch() {
    searchModal.hidden = false;
    searchInput.value = '';
    selectedSearchIndex = 0;
    searchResultsEl.innerHTML =
      '<div class="search-empty">Escribe al menos 2 caracteres o elige una sugerencia rápida arriba.</div>';
    setTimeout(() => searchInput.focus(), 20);
  }

  function closeSearch() {
    searchModal.hidden = true;
  }

  function highlightMatch(text, query) {
    const safe = escapeHtml(text);
    const qSafe = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return safe.replace(new RegExp(`(${qSafe})`, 'gi'), '<mark>$1</mark>');
  }

  function buildSnippet(text, query) {
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return escapeHtml(text.slice(0, 140)) + (text.length > 140 ? '…' : '');
    const start = Math.max(0, idx - 45);
    const end = Math.min(text.length, idx + query.length + 85);
    const slice = (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
    return highlightMatch(slice, query);
  }

  function runSearch(rawQuery) {
    const q = rawQuery.trim();
    if (q.length < 2) {
      searchResults = [];
      searchResultsEl.innerHTML =
        '<div class="search-empty">Escribe al menos 2 caracteres para buscar en toda la normativa de Infinity Role Play.</div>';
      return;
    }

    const qLower = q.toLowerCase();
    searchResults = searchIndex
      .filter(
        (e) =>
          e.itemTitle.toLowerCase().includes(qLower) ||
          e.sectionTitle.toLowerCase().includes(qLower) ||
          e.tag.toLowerCase().includes(qLower) ||
          e.body.toLowerCase().includes(qLower)
      )
      .slice(0, 25);

    selectedSearchIndex = 0;

    if (!searchResults.length) {
      searchResultsEl.innerHTML = `<div class="search-empty">No se encontraron reglas para "<strong>${escapeHtml(q)}</strong>".</div>`;
      return;
    }

    searchResultsEl.innerHTML = searchResults
      .map(
        (res, idx) => `
      <button type="button" class="search-result-item ${idx === 0 ? 'selected' : ''}" data-idx="${idx}">
        <span class="search-result-meta">${res.sectionEmoji} ${escapeHtml(res.sectionTitle)}</span>
        <span class="search-result-title">${highlightMatch(res.itemTitle, q)}</span>
        <span class="search-result-snippet">${buildSnippet(res.body, q)}</span>
      </button>
    `
      )
      .join('');

    searchResultsEl.querySelectorAll('.search-result-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = searchResults[Number(btn.dataset.idx)];
        closeSearch();
        navigateTo(res.sectionId, res.itemId);
      });
    });
  }

  function updateSearchSelection() {
    const items = searchResultsEl.querySelectorAll('.search-result-item');
    items.forEach((el, idx) => {
      el.classList.toggle('selected', idx === selectedSearchIndex);
      if (idx === selectedSearchIndex) el.scrollIntoView({ block: 'nearest' });
    });
  }

  searchTrigger.addEventListener('click', openSearch);
  searchBackdrop.addEventListener('click', closeSearch);
  searchClose.addEventListener('click', closeSearch);

  searchInput.addEventListener('input', () => runSearch(searchInput.value));

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' && searchResults.length) {
      e.preventDefault();
      selectedSearchIndex = (selectedSearchIndex + 1) % searchResults.length;
      updateSearchSelection();
    } else if (e.key === 'ArrowUp' && searchResults.length) {
      e.preventDefault();
      selectedSearchIndex = (selectedSearchIndex - 1 + searchResults.length) % searchResults.length;
      updateSearchSelection();
    } else if (e.key === 'Enter' && searchResults.length) {
      e.preventDefault();
      const res = searchResults[selectedSearchIndex];
      closeSearch();
      navigateTo(res.sectionId, res.itemId);
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchModal.hidden) openSearch();
      else closeSearch();
    } else if (e.key === 'Escape' && !searchModal.hidden) {
      closeSearch();
    }
  });

  /* ---------------- Reading Progress & Back to Top ---------------- */
  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    if (readingProgress) readingProgress.style.width = `${pct}%`;
    backToTopBtn.classList.toggle('visible', window.scrollY > 380);
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------- Staff & Refresh API ---------------- */
  function refresh() {
    totalBadge.textContent = `${sections.length} secciones`;
    searchIndex = buildSearchIndex();
    handleHash();
  }

  window.INFINITY_APP = {
    refresh,
    navigateTo,
    showToast,
    applyCustomData,
    getCurrentSectionId: () => currentSectionId,
    getOriginalData: () => JSON.parse(JSON.stringify(ORIGINAL_DATA)),
    getData: () => data,
    getBaseVersion: () => BASE_VERSION
  };

  /* ---------------- Boot ---------------- */
  // La copia local solo se usa si tiene cambios sin publicar; si no, se
  // descarta para mostrar siempre la normativa publicada más reciente.
  try {
    const savedCustom = localStorage.getItem('infinity_normativa_custom');
    const isPending = localStorage.getItem('infinity_normativa_pending') === '1';
    const sameBase = localStorage.getItem('infinity_normativa_base') === BASE_VERSION;
    if (savedCustom && isPending && sameBase) {
      applyCustomData(JSON.parse(savedCustom));
    } else if (savedCustom) {
      localStorage.removeItem('infinity_normativa_custom');
      localStorage.removeItem('infinity_normativa_pending');
    }
  } catch (_) {}

  handleHash();

  // Carga la normativa publicada. Si este navegador no tiene cambios sin subir
  // (pendientes), la versión publicada reemplaza la copia local para no pisar
  // lo que haya subido otro miembro del staff.
  if (localStorage.getItem('infinity_normativa_pending') !== '1') {
    fetch('data/normativa-custom.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((remote) => {
        if (remote && applyCustomData(remote)) {
          localStorage.removeItem('infinity_normativa_custom');
          refresh();
        }
      })
      .catch(() => {});
  }
})();
