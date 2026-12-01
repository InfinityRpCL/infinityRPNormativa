(function () {
  const data = window.INFINITY_DATA;
  const sections = data.sections;
  const categories = data.categories;

  const sidebarNav = document.getElementById('sidebar-nav');
  const contentContainer = document.getElementById('content-container');
  const tocNav = document.getElementById('toc-nav');
  const tocSidebar = document.getElementById('toc-sidebar');
  const totalBadge = document.getElementById('total-sections-badge');

  const menuToggle = document.getElementById('menu-toggle');
  const sidebar = document.getElementById('sidebar');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  const viewAllBtn = document.getElementById('view-all-btn');
  const backToTopBtn = document.getElementById('back-to-top');
  const toastEl = document.getElementById('toast');

  const searchTrigger = document.getElementById('search-trigger');
  const searchModal = document.getElementById('search-modal');
  const searchBackdrop = document.getElementById('search-modal-backdrop');
  const searchInput = document.getElementById('search-input');
  const searchQuickTags = document.getElementById('search-quick-tags');
  const searchResultsEl = document.getElementById('search-results');
  const searchClose = document.getElementById('search-close');

  const compactToggle = document.getElementById('compact-toggle');
  const readingProgress = document.getElementById('reading-progress');
  const tocTopBtn = document.getElementById('toc-top-btn');
  const printBtn = document.getElementById('print-btn');

  let currentSectionId = 'bienvenida';
  let searchResults = [];
  let selectedSearchIndex = 0;
  let toastTimer = null;
  let tocObserver = null;

  totalBadge.textContent = `${sections.length} secciones`;

  /* ---------------- Compact Mode ---------------- */
  function applyCompactMode(enabled) {
    document.body.classList.toggle('compact-mode', enabled);
    if (compactToggle) {
      compactToggle.setAttribute('aria-pressed', String(enabled));
    }
  }

  let isCompact = false;
  try {
    isCompact = localStorage.getItem('infinity-rp-compact') === '1';
  } catch (_) {}
  applyCompactMode(isCompact);

  if (compactToggle) {
    compactToggle.addEventListener('click', () => {
      isCompact = !isCompact;
      applyCompactMode(isCompact);
      try {
        localStorage.setItem('infinity-rp-compact', isCompact ? '1' : '0');
      } catch (_) {}
      showToast(isCompact ? 'Vista compacta activada' : 'Vista estándar activada');
    });
  }

  if (tocTopBtn) {
    tocTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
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
    sidebarNav.innerHTML = categories
      .map((cat) => {
        const catSections = sections.filter((s) => s.category === cat.id);
        return `
          <div class="nav-group">
            <div class="nav-group-title">${escapeHtml(cat.title)}</div>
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

  function getTagClass(tag) {
    const t = String(tag || '').toLowerCase();
    if (/prohib|grave|ban|peligr|sanci|ilegal|ck/.test(t)) return 'tag-danger';
    if (/oblig|permit|legal|segur/.test(t)) return 'tag-success';
    if (/import|clave|vip|rol|esencial/.test(t)) return 'tag-gold';
    return '';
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
      <article class="rule-card" id="${escapeHtml(item.id)}" data-search="${escapeHtml(searchText)}">
        <div class="rule-card-header">
          <div class="rule-card-title-wrap">
            ${item.num ? `<span class="rule-num">${escapeHtml(item.num)}</span>` : ''}
            <h3>${escapeHtml(item.title)}</h3>
            ${item.tag ? `<span class="rule-tag ${getTagClass(item.tag)}">${escapeHtml(item.tag)}</span>` : ''}
          </div>
          <button
            type="button"
            class="anchor-btn"
            title="Copiar enlace directo a esta regla"
            data-copy-anchor="${escapeHtml(sectionId + '/' + item.id)}"
          >#</button>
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

  /* ---------------- Overview / Índice General ---------------- */
  function renderIndexPage() {
    currentSectionId = 'indice';
    renderSidebar();
    tocSidebar.style.visibility = 'hidden';

    contentContainer.innerHTML = `
      <div class="section-header">
        <div class="breadcrumb">∞ Infinity RP · Mapa Completo</div>
        <div class="section-title-row">
          <h1 class="section-title">Índice General de Normativas</h1>
        </div>
        <p class="section-lead">Explora las ${sections.length} secciones oficiales de Infinity RP organizadas por categoría o utiliza <kbd>Ctrl + K</kbd> para buscar cualquier término al instante.</p>
      </div>

      ${categories
        .map((cat) => {
          const catSections = sections.filter((s) => s.category === cat.id);
          return `
            <section style="margin-bottom: 30px;">
              <h2 style="font-family: var(--font-display); font-size: 1.15rem; margin: 0 0 12px; color: var(--accent-primary);">${escapeHtml(cat.title)}</h2>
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
    const itemCount = (sec.items || []).length;
    const totalWords = (sec.items || [])
      .map((it) => [
        it.title,
        ...(it.paragraphs || []),
        ...(it.bullets || []),
        ...((it.subsections || []).flatMap((s) => [s.title, ...(s.paragraphs || []), ...(s.bullets || [])]))
      ].join(' '))
      .join(' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    const readMinutes = Math.max(1, Math.ceil(totalWords / 190));

    let html = `
      <div class="section-header">
        <div class="breadcrumb">${sec.emoji} ${escapeHtml(getCategoryTitle(sec.category))}</div>
        <div class="section-title-row">
          <h1 class="section-title">${escapeHtml(sec.title)}</h1>
          <button type="button" class="copy-link-btn" data-copy-anchor="${escapeHtml(sec.id)}">
            🔗 Copiar enlace
          </button>
        </div>
        ${sec.lead ? `<p class="section-lead">${escapeHtml(sec.lead)}</p>` : ''}
        ${
          itemCount > 0
            ? `<div class="section-meta-pills">
                <span class="meta-pill"><strong>${itemCount}</strong> ${itemCount === 1 ? 'apartado' : 'apartados'}</span>
                <span class="meta-pill">⏱ ~<strong>${readMinutes} min</strong> de lectura</span>
              </div>`
            : ''
        }
      </div>
    `;

    if (sec.hero) {
      html += `
        <div class="hero-banner">
          <div class="hero-banner-media">
            <img src="assets/banner.jpg" alt="Banner oficial de Infinity Role Play" loading="eager" />
          </div>
          <div class="hero-banner-body">
            <span class="hero-tag">${escapeHtml(sec.hero.tag)}</span>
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
        <div class="inline-filter">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input id="inline-filter-input" type="search" placeholder="${escapeHtml(sec.filterPlaceholder || 'Filtrar reglas...')}" autocomplete="off" />
          <span id="inline-filter-count" class="filter-count">${sec.items.length} / ${sec.items.length}</span>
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
    `;

    contentContainer.innerHTML = html;
    renderToc(sec.items || []);
    bindContentInteractions();

    if (sec.filterable) {
      const filterInput = document.getElementById('inline-filter-input');
      const filterCount = document.getElementById('inline-filter-count');
      const cards = Array.from(document.querySelectorAll('#rules-stack .rule-card'));

      filterInput.addEventListener('input', () => {
        const q = filterInput.value.trim().toLowerCase();
        let visible = 0;
        cards.forEach((card) => {
          const match = !q || card.dataset.search.includes(q);
          card.style.display = match ? '' : 'none';
          if (match) visible++;
        });
        filterCount.textContent = `${visible} / ${cards.length}`;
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
        (item) => {
          const prefix = item.num
            ? (/^\d+$/.test(String(item.num).trim()) ? `${escapeHtml(item.num)}. ` : `${escapeHtml(item.num)} `)
            : '';
          return `
      <a href="#${escapeHtml(currentSectionId)}/${escapeHtml(item.id)}" class="toc-link" data-toc-id="${escapeHtml(item.id)}">
        ${prefix}${escapeHtml(item.title)}
      </a>
    `;
        }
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
    requestAnimationFrame(updateScrollUI);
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

  const searchIndex = buildSearchIndex();
  const quickTagTerms = ['Metagaming', 'Powergaming', 'Zona Roja', 'CK', 'Fleeca', '/entorno', 'Secuestro', 'Sanciones'];

  function renderQuickTags() {
    if (!searchQuickTags) return;
    searchQuickTags.innerHTML =
      `<span class="quick-tags-label">Frecuentes:</span>` +
      quickTagTerms
        .map((term) => `<button type="button" class="quick-tag-btn" data-quick-tag="${escapeHtml(term)}">${escapeHtml(term)}</button>`)
        .join('');

    searchQuickTags.querySelectorAll('.quick-tag-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        searchInput.value = btn.dataset.quickTag;
        runSearch(searchInput.value);
        searchInput.focus();
      });
    });
  }

  renderQuickTags();

  function openSearch() {
    searchModal.hidden = false;
    searchInput.value = '';
    selectedSearchIndex = 0;
    searchResults = [];
    searchResultsEl.innerHTML =
      '<div class="search-empty">Escribe al menos 2 caracteres o elige una etiqueta rápida para buscar en toda la normativa.</div>';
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
        '<div class="search-empty">Escribe al menos 2 caracteres para buscar en toda la normativa de Infinity RP.</div>';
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
  function updateScrollUI() {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    backToTopBtn.classList.toggle('visible', scrollY > 380);
    if (readingProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      readingProgress.style.width = `${pct.toFixed(1)}%`;
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------- Boot ---------------- */
  handleHash();
  updateScrollUI();
})();
