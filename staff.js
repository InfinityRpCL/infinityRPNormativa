(function () {
  const STAFF_STORAGE_KEY = 'infinity_normativa_custom';
  const STAFF_HASH_KEY = 'infinity_staff_code_hash';
  const STAFF_SESSION_KEY = 'infinity_staff_unlocked';
  const GITHUB_CFG_KEY = 'infinity_staff_github';
  const DEFAULT_GH_REPO = 'InfinityRpCL/infinityRPNormativa';
  const DEFAULT_GH_BRANCH = 'main';
  const GH_DATA_PATH = 'data/normativa-custom.json';
  const PENDING_KEY = 'infinity_normativa_pending';
  // Hash por defecto del código: INFINITY2026
  const DEFAULT_CODE_HASH = '25aaf0e2783f031e';

  const staffToggleBtn = document.getElementById('staff-toggle-btn');
  const staffBtnLabel = document.getElementById('staff-btn-label');
  const staffAuthModal = document.getElementById('staff-auth-modal');
  const staffAuthForm = document.getElementById('staff-auth-form');
  const staffCodeInput = document.getElementById('staff-code-input');
  const staffAuthError = document.getElementById('staff-auth-error');

  const staffPanelModal = document.getElementById('staff-panel-modal');
  const staffPanelBody = document.getElementById('staff-panel-body');
  const staffPanelTitle = document.getElementById('staff-panel-title');
  const staffLogoutBtn = document.getElementById('staff-logout-btn');
  const contentContainer = document.getElementById('content-container');

  let activeTab = 'editor';
  let editState = {
    sectionId: null,
    itemId: null // null => nueva regla
  };
  let sectionEditId = null; // null => nueva sección

  /* ---------------- Hash & Auth ---------------- */
  function hashStaffCode(str) {
    let h1 = 2166136261;
    let h2 = 2654435769;
    const s = 'IRP_SALT_2026:' + String(str || '').trim();
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
      h2 = Math.imul(h2 ^ c, 2246822507) >>> 0;
    }
    return h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
  }

  function getActiveCodeHash() {
    return localStorage.getItem(STAFF_HASH_KEY) || DEFAULT_CODE_HASH;
  }

  function isStaffUnlocked() {
    return sessionStorage.getItem(STAFF_SESSION_KEY) === '1';
  }

  function setStaffMode(enabled) {
    if (enabled) {
      sessionStorage.setItem(STAFF_SESSION_KEY, '1');
      document.body.classList.add('staff-mode');
      staffToggleBtn.classList.add('active');
      staffToggleBtn.setAttribute('aria-pressed', 'true');
      if (staffBtnLabel) staffBtnLabel.textContent = 'Panel Staff';
    } else {
      sessionStorage.removeItem(STAFF_SESSION_KEY);
      document.body.classList.remove('staff-mode');
      staffToggleBtn.classList.remove('active');
      staffToggleBtn.setAttribute('aria-pressed', 'false');
      if (staffBtnLabel) staffBtnLabel.textContent = 'Staff';
    }
  }

  /* ---------------- Helpers ---------------- */
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function slugify(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'item';
  }

  function saveToLocal() {
    const app = window.INFINITY_APP;
    if (!app) return;
    const data = app.getData();
    localStorage.setItem(
      STAFF_STORAGE_KEY,
      JSON.stringify({ categories: data.categories, sections: data.sections })
    );
    localStorage.setItem(PENDING_KEY, '1');
    localStorage.setItem('infinity_normativa_base', app.getBaseVersion());
    scheduleAutoPublish();
  }

  /* ---------------- GitHub auto-publish ---------------- */
  function getGitHubConfig() {
    let cfg = {};
    try {
      cfg = JSON.parse(localStorage.getItem(GITHUB_CFG_KEY) || '{}');
    } catch (_) {}
    return {
      repo: cfg.repo || DEFAULT_GH_REPO,
      branch: cfg.branch || DEFAULT_GH_BRANCH,
      token: cfg.token || '',
      auto: cfg.auto !== false
    };
  }

  function getExportJson() {
    const data = getAppData();
    return JSON.stringify({ categories: data.categories, sections: data.sections }, null, 2);
  }

  // Sube data/normativa-custom.json al repositorio (crea un commit).
  async function publishToGitHub(cfg) {
    const apiUrl = `https://api.github.com/repos/${cfg.repo}/contents/${GH_DATA_PATH}`;
    const headers = {
      Authorization: `Bearer ${cfg.token}`,
      Accept: 'application/vnd.github+json'
    };
    const contentB64 = btoa(unescape(encodeURIComponent(getExportJson())));

    for (let attempt = 0; attempt < 2; attempt++) {
      let sha;
      const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(cfg.branch)}&t=${Date.now()}`, {
        headers,
        cache: 'no-store'
      });
      if (getRes.ok) {
        sha = (await getRes.json()).sha;
      } else if (getRes.status !== 404) {
        const err = await getRes.json().catch(() => ({}));
        throw new Error(err.message || `Error HTTP ${getRes.status}`);
      }

      const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: 'Actualizar normativa desde Panel Staff',
          content: contentB64,
          branch: cfg.branch,
          ...(sha ? { sha } : {})
        })
      });
      if (putRes.ok) {
        localStorage.removeItem(PENDING_KEY);
        return;
      }
      // 409/422: otro cambio se subió a la vez; se reintenta con el sha nuevo.
      if ((putRes.status === 409 || putRes.status === 422) && attempt === 0) continue;
      const err = await putRes.json().catch(() => ({}));
      throw new Error(err.message || `Error HTTP ${putRes.status}`);
    }
  }

  let autoPublishTimer = null;
  let publishChain = Promise.resolve();

  function runPublish(cfg) {
    publishChain = publishChain
      .catch(() => {})
      .then(() => publishToGitHub(cfg));
    return publishChain;
  }

  function scheduleAutoPublish() {
    const cfg = getGitHubConfig();
    if (!cfg.auto) return;
    if (!cfg.token) {
      toast('Guardado solo en este navegador. Configura GitHub en "Publicar" para que se suba solo.');
      return;
    }
    clearTimeout(autoPublishTimer);
    autoPublishTimer = setTimeout(() => {
      toast('Subiendo cambios a GitHub...');
      runPublish(cfg)
        .then(() => toast('✅ Cambios subidos a GitHub. Visibles para todos en 1-2 minutos.'))
        .catch((err) => toast(`❌ No se pudo subir a GitHub: ${err.message}`));
    }, 1200);
  }

  function getAppData() {
    return window.INFINITY_APP ? window.INFINITY_APP.getData() : window.INFINITY_DATA;
  }

  function toast(msg) {
    if (window.INFINITY_APP) window.INFINITY_APP.showToast(msg);
  }

  /* ---------------- Modals ---------------- */
  function openAuthModal() {
    staffAuthError.hidden = true;
    staffCodeInput.value = '';
    staffAuthModal.hidden = false;
    setTimeout(() => staffCodeInput.focus(), 20);
  }

  function closeAuthModal() {
    staffAuthModal.hidden = true;
  }

  function openStaffPanel(tab = 'editor', opts = {}) {
    if (!isStaffUnlocked()) {
      openAuthModal();
      return;
    }
    activeTab = tab;
    if (opts.sectionId !== undefined) editState.sectionId = opts.sectionId;
    if (opts.itemId !== undefined) editState.itemId = opts.itemId;
    if (opts.sectionEditId !== undefined) sectionEditId = opts.sectionEditId;

    if (!editState.sectionId) {
      const cur = window.INFINITY_APP ? window.INFINITY_APP.getCurrentSectionId() : null;
      const secs = getAppData().sections;
      editState.sectionId = secs.some((s) => s.id === cur) ? cur : (secs[0] && secs[0].id) || '';
    }

    staffPanelModal.hidden = false;
    renderStaffPanel();
  }

  function closeStaffPanel() {
    staffPanelModal.hidden = true;
  }

  /* ---------------- Auth Events ---------------- */
  staffToggleBtn.addEventListener('click', () => {
    if (isStaffUnlocked()) {
      openStaffPanel('editor', {
        sectionId: window.INFINITY_APP ? window.INFINITY_APP.getCurrentSectionId() : null,
        itemId: null
      });
    } else {
      openAuthModal();
    }
  });

  document.querySelectorAll('[data-close-staff-auth]').forEach((el) => {
    el.addEventListener('click', closeAuthModal);
  });

  document.querySelectorAll('[data-close-staff-panel]').forEach((el) => {
    el.addEventListener('click', closeStaffPanel);
  });

  staffAuthForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const entered = staffCodeInput.value.trim();
    if (hashStaffCode(entered) === getActiveCodeHash()) {
      setStaffMode(true);
      closeAuthModal();
      toast('Modo Staff activado — ya puedes editar la normativa');
      openStaffPanel('editor', {
        sectionId: window.INFINITY_APP ? window.INFINITY_APP.getCurrentSectionId() : null,
        itemId: null
      });
    } else {
      staffAuthError.hidden = false;
      staffCodeInput.select();
    }
  });

  staffLogoutBtn.addEventListener('click', () => {
    setStaffMode(false);
    closeStaffPanel();
    toast('Sesión de Staff cerrada');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!staffAuthModal.hidden) closeAuthModal();
      if (!staffPanelModal.hidden) closeStaffPanel();
    }
  });

  /* ---------------- Inline Actions on Content ---------------- */
  contentContainer.addEventListener('click', (e) => {
    if (!isStaffUnlocked()) return;

    const editItemBtn = e.target.closest('[data-staff-edit-item]');
    if (editItemBtn) {
      const [secId, itemId] = editItemBtn.dataset.staffEditItem.split('/');
      openStaffPanel('editor', { sectionId: secId, itemId });
      return;
    }

    const addItemBtn = e.target.closest('[data-staff-add-item]');
    if (addItemBtn) {
      openStaffPanel('editor', { sectionId: addItemBtn.dataset.staffAddItem, itemId: null });
      return;
    }

    const editSecBtn = e.target.closest('[data-staff-edit-section]');
    if (editSecBtn) {
      openStaffPanel('sections', { sectionEditId: editSecBtn.dataset.staffEditSection });
      return;
    }

    const moveBtn = e.target.closest('[data-staff-move-item]');
    if (moveBtn) {
      const [secId, itemId, dir] = moveBtn.dataset.staffMoveItem.split('/');
      const sec = getAppData().sections.find((s) => s.id === secId);
      if (!sec || !Array.isArray(sec.items)) return;
      const idx = sec.items.findIndex((it) => it.id === itemId);
      if (idx === -1) return;
      const targetIdx = dir === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= sec.items.length) return;
      const [moved] = sec.items.splice(idx, 1);
      sec.items.splice(targetIdx, 0, moved);
      saveToLocal();
      window.INFINITY_APP.refresh();
      toast('Orden actualizado');
      return;
    }

    const delBtn = e.target.closest('[data-staff-del-item]');
    if (delBtn) {
      const [secId, itemId] = delBtn.dataset.staffDelItem.split('/');
      const sec = getAppData().sections.find((s) => s.id === secId);
      if (!sec || !Array.isArray(sec.items)) return;
      const item = sec.items.find((it) => it.id === itemId);
      if (!item) return;
      if (!confirm(`¿Eliminar la regla "${item.title}" de ${sec.title}?`)) return;
      sec.items = sec.items.filter((it) => it.id !== itemId);
      saveToLocal();
      window.INFINITY_APP.refresh();
      toast('Regla eliminada');
    }
  });

  /* ---------------- Panel Tab Switching ---------------- */
  document.querySelectorAll('[data-staff-tab]').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      activeTab = tabBtn.dataset.staffTab;
      renderStaffPanel();
    });
  });

  function renderStaffPanel() {
    document.querySelectorAll('[data-staff-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.staffTab === activeTab);
    });

    if (activeTab === 'editor') renderEditorTab();
    else if (activeTab === 'sections') renderSectionsTab();
    else if (activeTab === 'publish') renderPublishTab();
    else if (activeTab === 'security') renderSecurityTab();
  }

  /* ---------------- Tab 1: Rule Editor ---------------- */
  function renderEditorTab() {
    staffPanelTitle.textContent = editState.itemId ? 'Editar Regla' : 'Agregar o Editar Regla';
    const data = getAppData();
    const sections = data.sections;
    const sec = sections.find((s) => s.id === editState.sectionId) || sections[0];
    if (!sec) {
      staffPanelBody.innerHTML = '<p class="staff-help">No hay secciones disponibles. Crea una en la pestaña Secciones.</p>';
      return;
    }
    editState.sectionId = sec.id;
    const items = sec.items || [];
    const item = editState.itemId ? items.find((i) => i.id === editState.itemId) : null;
    if (editState.itemId && !item) editState.itemId = null;

    const firstCallout = item && item.callouts && item.callouts[0] ? item.callouts[0] : null;

    staffPanelBody.innerHTML = `
      <form id="staff-rule-form" class="staff-form">
        <div class="staff-grid-2">
          <label class="staff-field">
            <span>Sección</span>
            <select id="ed-section">
              ${sections
                .map(
                  (s) =>
                    `<option value="${escapeHtml(s.id)}" ${s.id === sec.id ? 'selected' : ''}>${escapeHtml(s.emoji || '📄')} ${escapeHtml(s.title)}</option>`
                )
                .join('')}
            </select>
          </label>
          <label class="staff-field">
            <span>Regla a editar</span>
            <select id="ed-item">
              <option value="">➕ Crear nueva regla en esta sección</option>
              ${items
                .map(
                  (it) =>
                    `<option value="${escapeHtml(it.id)}" ${item && it.id === item.id ? 'selected' : ''}>${escapeHtml((it.num ? it.num + '. ' : '') + it.title)}</option>`
                )
                .join('')}
            </select>
          </label>
        </div>

        <div class="staff-grid-3">
          <label class="staff-field">
            <span>Número (opcional)</span>
            <input id="ed-num" type="text" placeholder="Ej: 1, 2.1" value="${escapeHtml(item ? item.num || '' : String(items.length + 1))}" />
          </label>
          <label class="staff-field" style="grid-column: span 2;">
            <span>Título de la regla *</span>
            <input id="ed-title" type="text" placeholder="Ej: Prohibición de Metagaming" value="${escapeHtml(item ? item.title : '')}" required />
          </label>
        </div>

        <label class="staff-field">
          <span>Etiqueta / Badge (opcional)</span>
          <input id="ed-tag" type="text" placeholder="Ej: IMPORTANTE, PROHIBIDO, SANCIONABLE" value="${escapeHtml(item ? item.tag || '' : '')}" />
        </label>

        <label class="staff-field">
          <span>Párrafos (uno por línea)</span>
          <textarea id="ed-paragraphs" rows="4" placeholder="Escribe cada párrafo en una línea nueva...">${escapeHtml(item && item.paragraphs ? item.paragraphs.join('\n') : '')}</textarea>
        </label>

        <div class="staff-grid-2">
          <label class="staff-field">
            <span>Lista con viñetas (una por línea, opcional)</span>
            <textarea id="ed-bullets" rows="4" placeholder="Punto 1&#10;Punto 2">${escapeHtml(item && item.bullets ? item.bullets.join('\n') : '')}</textarea>
          </label>
          <label class="staff-field">
            <span>Comandos copiables (uno por línea, opcional)</span>
            <textarea id="ed-commands" rows="4" placeholder="/entorno ...&#10;/do ...">${escapeHtml(item && item.commands ? item.commands.join('\n') : '')}</textarea>
          </label>
        </div>

        <div class="staff-callout-box">
          <div class="staff-callout-box-title">Aviso destacado / Callout (opcional)</div>
          <div class="staff-grid-2">
            <label class="staff-field">
              <span>Tipo de aviso</span>
              <select id="ed-callout-type">
                <option value="" ${!firstCallout ? 'selected' : ''}>Sin aviso</option>
                <option value="important" ${firstCallout && firstCallout.type === 'important' ? 'selected' : ''}>⚠️ Importante</option>
                <option value="danger" ${firstCallout && firstCallout.type === 'danger' ? 'selected' : ''}>🚨 Peligro / Prohibido</option>
                <option value="example" ${firstCallout && firstCallout.type === 'example' ? 'selected' : ''}>💡 Ejemplo</option>
                <option value="info" ${firstCallout && firstCallout.type === 'info' ? 'selected' : ''}>ℹ️ Información</option>
              </select>
            </label>
            <label class="staff-field">
              <span>Título del aviso</span>
              <input id="ed-callout-title" type="text" placeholder="Ej: Recuerda" value="${escapeHtml(firstCallout ? firstCallout.title || '' : '')}" />
            </label>
          </div>
          <label class="staff-field">
            <span>Texto del aviso</span>
            <textarea id="ed-callout-text" rows="2" placeholder="Contenido del aviso...">${escapeHtml(firstCallout && firstCallout.paragraphs ? firstCallout.paragraphs.join('\n') : '')}</textarea>
          </label>
        </div>

        <div class="staff-form-actions">
          ${item ? `<button type="button" id="ed-delete-btn" class="staff-btn-danger-ghost">🗑️ Eliminar regla</button>` : '<span></span>'}
          <div style="display:flex;gap:10px;">
            <button type="button" class="staff-btn-secondary" data-close-staff-panel>Cerrar</button>
            <button type="submit" class="staff-btn-primary">💾 Guardar regla</button>
          </div>
        </div>
      </form>
    `;

    document.getElementById('ed-section').addEventListener('change', (e) => {
      editState.sectionId = e.target.value;
      editState.itemId = null;
      renderEditorTab();
    });

    document.getElementById('ed-item').addEventListener('change', (e) => {
      editState.itemId = e.target.value || null;
      renderEditorTab();
    });

    const delBtn = document.getElementById('ed-delete-btn');
    if (delBtn && item) {
      delBtn.addEventListener('click', () => {
        if (!confirm(`¿Seguro que quieres eliminar "${item.title}"?`)) return;
        sec.items = sec.items.filter((i) => i.id !== item.id);
        editState.itemId = null;
        saveToLocal();
        window.INFINITY_APP.refresh();
        toast('Regla eliminada');
        renderEditorTab();
      });
    }

    document.getElementById('staff-rule-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('ed-title').value.trim();
      if (!title) return;

      const num = document.getElementById('ed-num').value.trim();
      const tag = document.getElementById('ed-tag').value.trim();
      const paragraphs = document
        .getElementById('ed-paragraphs')
        .value.split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      const bullets = document
        .getElementById('ed-bullets')
        .value.split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      const commands = document
        .getElementById('ed-commands')
        .value.split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

      const cType = document.getElementById('ed-callout-type').value;
      const cTitle = document.getElementById('ed-callout-title').value.trim();
      const cText = document
        .getElementById('ed-callout-text')
        .value.split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

      const newObj = {
        id: item ? item.id : slugify(title) + '-' + Date.now().toString(36).slice(-4),
        title
      };
      if (num) newObj.num = num;
      if (tag) newObj.tag = tag;
      if (paragraphs.length) newObj.paragraphs = paragraphs;
      if (bullets.length) newObj.bullets = bullets;
      if (commands.length) newObj.commands = commands;
      if (item && item.subsections) newObj.subsections = item.subsections;

      if (cType && (cTitle || cText.length)) {
        const restCallouts = item && item.callouts ? item.callouts.slice(1) : [];
        newObj.callouts = [
          { type: cType, title: cTitle || 'Importante', paragraphs: cText },
          ...restCallouts
        ];
      } else if (item && item.callouts && item.callouts.length > 1) {
        newObj.callouts = item.callouts.slice(1);
      }

      if (!Array.isArray(sec.items)) sec.items = [];
      if (item) {
        const idx = sec.items.findIndex((i) => i.id === item.id);
        if (idx !== -1) sec.items[idx] = newObj;
      } else {
        sec.items.push(newObj);
      }

      saveToLocal();
      closeStaffPanel();
      window.INFINITY_APP.navigateTo(sec.id, newObj.id);
      window.INFINITY_APP.refresh();
      toast(item ? 'Regla actualizada correctamente' : 'Nueva regla agregada');
    });
  }

  /* ---------------- Tab 2: Sections Manager ---------------- */
  function renderSectionsTab() {
    staffPanelTitle.textContent = 'Gestionar Secciones';
    const data = getAppData();
    const editingSec = sectionEditId ? data.sections.find((s) => s.id === sectionEditId) : null;

    staffPanelBody.innerHTML = `
      <form id="staff-section-form" class="staff-form">
        <div class="staff-grid-3">
          <label class="staff-field">
            <span>Categoría</span>
            <select id="sec-cat">
              ${data.categories
                .map(
                  (c) =>
                    `<option value="${escapeHtml(c.id)}" ${editingSec && editingSec.category === c.id ? 'selected' : ''}>${escapeHtml(c.title)}</option>`
                )
                .join('')}
            </select>
          </label>
          <label class="staff-field">
            <span>Emoji</span>
            <input id="sec-emoji" type="text" maxlength="6" placeholder="📜" value="${escapeHtml(editingSec ? editingSec.emoji || '📜' : '📜')}" />
          </label>
          <label class="staff-field">
            <span>Título de sección *</span>
            <input id="sec-title" type="text" placeholder="Ej: Normativa de Bandas" value="${escapeHtml(editingSec ? editingSec.title : '')}" required />
          </label>
        </div>
        <label class="staff-field">
          <span>Descripción breve (lead)</span>
          <input id="sec-lead" type="text" placeholder="Descripción corta que aparece arriba de la sección..." value="${escapeHtml(editingSec ? editingSec.lead || '' : '')}" />
        </label>
        <div class="staff-form-actions">
          ${editingSec ? `<button type="button" id="sec-cancel-edit" class="staff-btn-secondary">Cancelar edición (crear nueva)</button>` : '<span></span>'}
          <button type="submit" class="staff-btn-primary">${editingSec ? '💾 Guardar sección' : '➕ Crear sección'}</button>
        </div>
      </form>

      <div class="staff-divider"></div>
      <div class="staff-list-title">Secciones actuales (${data.sections.length})</div>
      <div class="staff-sections-list">
        ${data.sections
          .map(
            (s) => `
          <div class="staff-section-row">
            <div class="staff-section-row-info">
              <span>${escapeHtml(s.emoji || '📄')}</span>
              <div>
                <strong>${escapeHtml(s.title)}</strong>
                <small>${(s.items || []).length} reglas · ${escapeHtml(s.id)}</small>
              </div>
            </div>
            <div class="staff-section-row-actions">
              <button type="button" class="staff-mini-btn" data-sec-go="${escapeHtml(s.id)}" title="Ir a sección">👁️</button>
              <button type="button" class="staff-mini-btn" data-sec-edit="${escapeHtml(s.id)}" title="Editar sección">✏️</button>
              <button type="button" class="staff-mini-btn danger" data-sec-del="${escapeHtml(s.id)}" title="Eliminar sección">🗑️</button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

    const cancelBtn = document.getElementById('sec-cancel-edit');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        sectionEditId = null;
        renderSectionsTab();
      });
    }

    document.getElementById('staff-section-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const cat = document.getElementById('sec-cat').value;
      const emoji = document.getElementById('sec-emoji').value.trim() || '📜';
      const title = document.getElementById('sec-title').value.trim();
      const lead = document.getElementById('sec-lead').value.trim();
      if (!title) return;

      if (editingSec) {
        editingSec.category = cat;
        editingSec.emoji = emoji;
        editingSec.title = title;
        editingSec.lead = lead;
        sectionEditId = null;
        saveToLocal();
        window.INFINITY_APP.refresh();
        toast('Sección actualizada');
        renderSectionsTab();
      } else {
        const newSec = {
          id: slugify(title) + '-' + Date.now().toString(36).slice(-3),
          category: cat,
          emoji,
          title,
          lead,
          items: []
        };
        data.sections.push(newSec);
        saveToLocal();
        closeStaffPanel();
        window.INFINITY_APP.navigateTo(newSec.id);
        window.INFINITY_APP.refresh();
        toast('Nueva sección creada');
      }
    });

    staffPanelBody.querySelectorAll('[data-sec-go]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeStaffPanel();
        window.INFINITY_APP.navigateTo(btn.dataset.secGo);
      });
    });

    staffPanelBody.querySelectorAll('[data-sec-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sectionEditId = btn.dataset.secEdit;
        renderSectionsTab();
      });
    });

    staffPanelBody.querySelectorAll('[data-sec-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sec = data.sections.find((s) => s.id === btn.dataset.secDel);
        if (!sec) return;
        if (!confirm(`¿Eliminar la sección completa "${sec.title}" y todas sus reglas?`)) return;
        data.sections = data.sections.filter((s) => s.id !== sec.id);
        saveToLocal();
        window.INFINITY_APP.refresh();
        toast('Sección eliminada');
        renderSectionsTab();
      });
    });
  }

  /* ---------------- Tab 3: Publish & Backup ---------------- */
  function renderPublishTab() {
    staffPanelTitle.textContent = 'Publicar Cambios para Todos';
    const ghCfg = getGitHubConfig();

    staffPanelBody.innerHTML = `
      <div class="staff-publish-card">
        <h3>1. Guardar archivo para subir al hosting</h3>
        <p class="staff-help">
          Tus ediciones se ven al instante en este navegador. Para que <strong>todos los jugadores</strong> vean los cambios en la web, descarga este archivo y súbelo dentro de la carpeta <code>data/</code> de tu hosting (o repositorio).
        </p>
        <div class="staff-btn-row">
          <button type="button" id="pub-download-json" class="staff-btn-primary">⬇️ Descargar normativa-custom.json</button>
          <button type="button" id="pub-copy-json" class="staff-btn-secondary">📋 Copiar JSON</button>
        </div>
      </div>

      <div class="staff-publish-card">
        <h3>2. Subida automática a GitHub</h3>
        <p class="staff-help">
          Configura esto <strong>una vez por navegador</strong>. Desde entonces, cada vez que guardes, edites, borres o reordenes algo, los cambios se suben solos al repositorio y todos los ven en la web en 1-2 minutos.
        </p>
        <form id="pub-github-form" class="staff-form">
          <div class="staff-grid-2">
            <label class="staff-field">
              <span>Repositorio (usuario/repo)</span>
              <input id="gh-repo" type="text" placeholder="${DEFAULT_GH_REPO}" value="${escapeHtml(ghCfg.repo)}" />
            </label>
            <label class="staff-field">
              <span>Rama (branch)</span>
              <input id="gh-branch" type="text" placeholder="main" value="${escapeHtml(ghCfg.branch)}" />
            </label>
          </div>
          <label class="staff-field">
            <span>GitHub Personal Access Token (permiso Contents: Read & Write)</span>
            <input id="gh-token" type="password" placeholder="ghp_... o github_pat_..." value="${escapeHtml(ghCfg.token)}" />
          </label>
          <label class="staff-field" style="flex-direction:row;align-items:center;gap:8px;">
            <input id="gh-auto" type="checkbox" ${ghCfg.auto ? 'checked' : ''} style="width:auto;" />
            <span>Subir automáticamente a GitHub al guardar</span>
          </label>
          <div class="staff-form-actions">
            <span id="gh-status" class="staff-help" style="margin:0;"></span>
            <button type="submit" class="staff-btn-primary">💾 Guardar configuración y publicar ahora</button>
          </div>
        </form>
      </div>

      <div class="staff-publish-card">
        <h3>3. Importar o Restaurar</h3>
        <div class="staff-btn-row">
          <label class="staff-btn-secondary" style="cursor:pointer;">
            📂 Importar JSON
            <input id="pub-import-file" type="file" accept=".json,application/json" hidden />
          </label>
          <button type="button" id="pub-reset-btn" class="staff-btn-danger-ghost">
            ↩️ Restaurar normativa original
          </button>
        </div>
      </div>
    `;

    document.getElementById('pub-download-json').addEventListener('click', () => {
      const blob = new Blob([getExportJson()], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'normativa-custom.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast('Descargado normativa-custom.json');
    });

    document.getElementById('pub-copy-json').addEventListener('click', () => {
      navigator.clipboard?.writeText(getExportJson()).then(() => toast('JSON copiado al portapapeles'));
    });

    document.getElementById('pub-import-file').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (window.INFINITY_APP.applyCustomData(parsed)) {
            saveToLocal();
            window.INFINITY_APP.refresh();
            toast('Normativa importada correctamente');
            renderPublishTab();
          } else {
            alert('El archivo JSON no tiene el formato válido.');
          }
        } catch (_) {
          alert('No se pudo leer el archivo JSON.');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('pub-reset-btn').addEventListener('click', () => {
      if (!confirm('¿Restaurar la normativa original? Si la subida automática está activa, también se publicará para todos.')) return;
      const orig = window.INFINITY_APP.getOriginalData();
      window.INFINITY_APP.applyCustomData(orig);
      saveToLocal();
      window.INFINITY_APP.refresh();
      toast('Normativa restaurada al original');
      renderPublishTab();
    });

    document.getElementById('pub-github-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const repo = document.getElementById('gh-repo').value.trim() || DEFAULT_GH_REPO;
      const branch = document.getElementById('gh-branch').value.trim() || DEFAULT_GH_BRANCH;
      const token = document.getElementById('gh-token').value.trim();
      const auto = document.getElementById('gh-auto').checked;
      const statusEl = document.getElementById('gh-status');

      if (!token) {
        statusEl.textContent = 'Falta el token de GitHub.';
        return;
      }

      const cfg = { repo, branch, token, auto };
      localStorage.setItem(GITHUB_CFG_KEY, JSON.stringify(cfg));
      statusEl.textContent = 'Publicando en GitHub...';

      try {
        await runPublish(cfg);
        statusEl.textContent = auto
          ? '✅ ¡Listo! Publicado, y a partir de ahora cada cambio se sube solo.'
          : '✅ ¡Publicado! En 1-2 minutos será visible para todos.';
        toast('Normativa publicada en GitHub');
      } catch (err) {
        statusEl.textContent = `❌ Error: ${err.message}`;
      }
    });
  }

  /* ---------------- Tab 4: Security / Staff Code ---------------- */
  function renderSecurityTab() {
    staffPanelTitle.textContent = 'Código de Acceso Staff';
    staffPanelBody.innerHTML = `
      <div class="staff-publish-card">
        <h3>Cambiar código de Staff</h3>
        <p class="staff-help">
          Puedes cambiar el código en este navegador o generar un nuevo hash para reemplazar <code>DEFAULT_CODE_HASH</code> en <code>staff.js</code> y que aplique a todo tu equipo de Staff.
        </p>
        <form id="staff-change-code-form" class="staff-form">
          <label class="staff-field">
            <span>Nuevo código secreto</span>
            <input id="sec-new-code" type="text" placeholder="Ej: IRP-STAFF-2026" minlength="4" required />
          </label>
          <div id="sec-hash-output" class="staff-hash-output" hidden></div>
          <div class="staff-form-actions">
            <span></span>
            <button type="submit" class="staff-btn-primary">🔑 Actualizar código y generar hash</button>
          </div>
        </form>
      </div>
    `;

    document.getElementById('staff-change-code-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const newCode = document.getElementById('sec-new-code').value.trim();
      if (newCode.length < 4) return;
      const newHash = hashStaffCode(newCode);
      localStorage.setItem(STAFF_HASH_KEY, newHash);
      const out = document.getElementById('sec-hash-output');
      out.hidden = false;
      out.innerHTML = `✅ Código actualizado en este navegador.<br>Para hacerlo permanente en <code>staff.js</code>, cambia <code>DEFAULT_CODE_HASH</code> por: <code>'${newHash}'</code>`;
      toast('Código Staff actualizado');
    });
  }

  /* ---------------- Init ---------------- */
  if (isStaffUnlocked()) {
    setStaffMode(true);
  }
})();
