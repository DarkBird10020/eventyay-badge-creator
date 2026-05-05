// ============================================================
// eventyay Badge Creator — Netlify Frontend
// ============================================================

const ROLE_COLORS = {
  Speaker:  { bg: '#7C6CFA', text: '#FFFFFF' },
  Organizer:{ bg: '#00D4AA', text: '#FFFFFF' },
  Volunteer:{ bg: '#FF8C5A', text: '#FFFFFF' },
  Attendee: { bg: '#4A90D9', text: '#FFFFFF' }
};

class BadgeCreatorApp {
  constructor() {
    this.templates = [];
    this.attendees = [];
    this.init();
  }

  async init() {
    this.setupTabs();
    await Promise.all([this.loadTemplates(), this.loadAttendees()]);
    this.renderTemplateCards();
    this.populateSelects();
    this.renderAttendeeCheckboxes();
  }

  // ---- Tabs ----
  setupTabs() {
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.tab;
        document.getElementById(`tab-${target}`).classList.add('active');
        if (target === 'preview') this.updatePreview();
        if (target === 'generate') { this.populateSelects(); this.renderAttendeeCheckboxes(); }
      });
    });
  }

  switchTab(name) {
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.toggle('active', c.id === `tab-${name}`));
  }

  // ---- Data ----
  async loadTemplates() {
    try {
      const res = await fetch('/api/badges/template');
      this.templates = await res.json();
    } catch (e) { console.error('Templates load failed', e); }
  }

  async loadAttendees() {
    try {
      const res = await fetch('/api/attendees/fossasia-2026');
      this.attendees = await res.json();
    } catch (e) { console.error('Attendees load failed', e); }
  }

  // ---- Toast ----
  toast(message, type = 'info') {
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    document.getElementById('toast-container').appendChild(el);
    setTimeout(() => { el.classList.add('hiding'); setTimeout(() => el.remove(), 300); }, 3000);
  }

  // ---- Templates Tab ----
  renderTemplateCards() {
    const grid = document.getElementById('templates-grid');
    grid.innerHTML = this.templates.map(t => `
      <div class="template-card" id="card-${t.id}">
        <div class="template-card-preview">
          <div class="template-mini-badge" style="background:${t.background || '#fff'};position:relative;width:220px;height:140px;border-radius:8px;overflow:hidden;">
            <div style="position:absolute;top:0;left:0;right:0;height:5px;background:${t.accentColor}"></div>
            <div style="position:absolute;top:18px;left:12px;background:${t.accentColor};color:#fff;font-size:9px;font-weight:700;padding:3px 10px;border-radius:10px;text-transform:uppercase;">Speaker</div>
            <div style="position:absolute;top:42px;left:12px;font-size:15px;font-weight:800;color:${t.textColor};">Priya Sharma</div>
            <div style="position:absolute;top:64px;left:12px;font-size:10px;color:${t.textColor};opacity:0.7;">TechCorp India</div>
            <div style="position:absolute;top:80px;left:12px;font-size:9px;color:${t.textColor};opacity:0.5;">FOSSASIA Summit 2026</div>
            <div style="position:absolute;top:18px;right:14px;width:72px;height:72px;background:#f0f0f0;border-radius:4px;display:flex;align-items:center;justify-content:center;">
              <svg viewBox="0 0 21 21" width="56" height="56"><rect width="21" height="21" fill="white" rx="2"/><rect x="1" y="1" width="7" height="7" fill="black" rx="1"/><rect x="13" y="1" width="7" height="7" fill="black" rx="1"/><rect x="1" y="13" width="7" height="7" fill="black" rx="1"/><rect x="3" y="3" width="3" height="3" fill="white"/><rect x="15" y="3" width="3" height="3" fill="white"/><rect x="3" y="15" width="3" height="3" fill="white"/><rect x="9" y="9" width="3" height="3" fill="black"/></svg>
            </div>
          </div>
        </div>
        <div class="template-card-body">
          <h3>${t.name}</h3>
          <p>${t.description}</p>
          <div class="template-card-actions">
            <button class="btn btn-primary btn-sm" onclick="app.useTemplate('${t.id}')">Use Template</button>
            <button class="btn btn-secondary btn-sm" onclick="app.previewTemplate('${t.id}')">Preview</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  useTemplate(id) {
    this.switchTab('generate');
    setTimeout(() => { document.getElementById('gen-template').value = id; }, 100);
    this.toast('Template selected!', 'success');
  }

  previewTemplate(id) {
    this.switchTab('preview');
    document.getElementById('preview-template-select').value = id;
    this.updatePreview();
  }

  // ---- Preview ----
  populateSelects() {
    ['preview-template-select', 'gen-template'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = this.templates.map(t => `<option value="${t.id}">${t.name}</option>`).join('');
    });
  }

  updatePreview() {
    const tid = document.getElementById('preview-template-select').value;
    const role = document.getElementById('preview-role-filter').value;
    const tpl  = this.templates.find(t => t.id === tid);
    if (!tpl) return;

    let list = this.attendees;
    if (role !== 'all') list = list.filter(a => a.role === role);

    const grid = document.getElementById('preview-grid');
    grid.innerHTML = list.map(att => {
      const rc = ROLE_COLORS[att.role] || ROLE_COLORS.Attendee;
      return `
        <div class="preview-badge-card">
          <div class="preview-badge-wrapper">
            <div style="width:280px;height:176px;background:${tpl.background};border-radius:10px;position:relative;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.12);">
              <div style="position:absolute;top:0;left:0;right:0;height:5px;background:${tpl.accentColor}"></div>
              <div style="position:absolute;top:16px;left:12px;background:${rc.bg};color:#fff;font-size:9px;font-weight:700;padding:3px 10px;border-radius:10px;text-transform:uppercase;">${att.role}</div>
              <div style="position:absolute;top:42px;left:12px;font-size:16px;font-weight:800;color:${tpl.textColor};">${att.name}</div>
              <div style="position:absolute;top:66px;left:12px;font-size:11px;color:${tpl.textColor};opacity:0.7;">${att.organisation}</div>
              <div style="position:absolute;top:84px;left:12px;font-size:9px;color:${tpl.textColor};opacity:0.5;">${att.regId}</div>
              <div style="position:absolute;top:14px;right:12px;width:78px;height:78px;background:#f5f5f5;border-radius:4px;display:flex;align-items:center;justify-content:center;">
                <svg viewBox="0 0 21 21" width="62" height="62"><rect width="21" height="21" fill="white" rx="2"/><rect x="1" y="1" width="7" height="7" fill="black" rx="1"/><rect x="13" y="1" width="7" height="7" fill="black" rx="1"/><rect x="1" y="13" width="7" height="7" fill="black" rx="1"/><rect x="3" y="3" width="3" height="3" fill="white"/><rect x="15" y="3" width="3" height="3" fill="white"/><rect x="3" y="15" width="3" height="3" fill="white"/><rect x="9" y="9" width="3" height="3" fill="black"/></svg>
              </div>
              <div style="position:absolute;bottom:10px;left:12px;right:12px;font-size:8px;color:${tpl.textColor};opacity:0.4;border-top:1px solid rgba(0,0,0,0.08);padding-top:6px;">FOSSASIA Summit 2026</div>
            </div>
          </div>
          <div class="preview-badge-info">
            <span class="preview-badge-name">${att.name}</span>
            <span class="preview-badge-role" style="background:${rc.bg}">${att.role}</span>
          </div>
        </div>`;
    }).join('');
  }

  // ---- Generate ----
  renderAttendeeCheckboxes() {
    const container = document.getElementById('attendee-selection');
    if (!container) return;
    container.innerHTML = `
      <label class="attendee-checkbox" style="border-bottom:1px solid rgba(255,255,255,0.05);padding-bottom:10px;margin-bottom:6px;">
        <input type="checkbox" id="select-all-attendees" checked onchange="app.toggleAll(this.checked)">
        <span class="att-name" style="font-weight:700;">Select All (${this.attendees.length})</span>
      </label>
      ${this.attendees.map(a => {
        const rc = ROLE_COLORS[a.role] || ROLE_COLORS.Attendee;
        return `<label class="attendee-checkbox">
          <input type="checkbox" class="att-cb" value="${a.id}" checked>
          <span class="att-name">${a.name}</span>
          <span class="att-role" style="background:${rc.bg}">${a.role}</span>
        </label>`;
      }).join('')}`;
  }

  toggleAll(checked) {
    document.querySelectorAll('.att-cb').forEach(cb => cb.checked = checked);
  }

  async generateBadges() {
    const pageSize = document.getElementById('gen-page-size').value;
    const selected = Array.from(document.querySelectorAll('.att-cb:checked')).map(cb => cb.value);
    if (selected.length === 0) { this.toast('Please select at least one attendee', 'error'); return; }

    document.getElementById('generate-result').style.display = 'none';
    document.getElementById('generate-progress').style.display = 'block';

    let progress = 0;
    const fill = document.getElementById('progress-fill');
    const interval = setInterval(() => {
      progress = Math.min(progress + 8, 85);
      fill.style.width = progress + '%';
    }, 300);

    try {
      const res = await fetch('/api/badges/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pageSize, selectedAttendees: selected })
      });
      const data = await res.json();
      clearInterval(interval);
      fill.style.width = '100%';

      setTimeout(() => {
        document.getElementById('generate-progress').style.display = 'none';
        if (data.pdf) {
          // Decode base64 PDF and trigger download
          const bytes = Uint8Array.from(atob(data.pdf), c => c.charCodeAt(0));
          const blob  = new Blob([bytes], { type: 'application/pdf' });
          const url   = URL.createObjectURL(blob);
          document.getElementById('generate-result').style.display = 'block';
          document.getElementById('result-title').textContent = 'Badges Generated!';
          document.getElementById('result-info').textContent = `${selected.length} badges — ${pageSize} format`;
          const dl = document.getElementById('result-download');
          dl.href = url;
          dl.download = data.filename || 'badges.pdf';
          this.toast(`Generated ${selected.length} badges!`, 'success');
        } else {
          this.toast('Generation failed: ' + (data.error || 'Unknown error'), 'error');
        }
      }, 400);
    } catch (e) {
      clearInterval(interval);
      document.getElementById('generate-progress').style.display = 'none';
      this.toast('Generation failed: ' + e.message, 'error');
    }
  }
}

const app = new BadgeCreatorApp();
