/**
 * CareerPath - Careers Controller
 * Career Explorer, Role Details, Industry Filters & Compatibility Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('careers-grid-container')) {
    loadCareers();
    initCareerFilters();
  }

  if (document.getElementById('career-detail-container')) {
    loadCareerDetail();
  }
});

let allCareers = [];

async function loadCareers(filters = {}) {
  const container = document.getElementById('careers-grid-container');
  const countBadge = document.getElementById('careers-count-badge');
  if (!container) return;

  container.innerHTML = `
    <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
      <i class="fa-solid fa-spinner fa-spin fa-2x" style="color:var(--primary);"></i>
      <p style="margin-top:12px; color:var(--text-muted);">Loading career paths across engineering, medical, science and commerce...</p>
    </div>
  `;

  try {
    const res = await window.api.get('/careers', filters);
    if (!res.success || res.data.length === 0) {
      container.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:40px;">No career roles found.</div>`;
      return;
    }

    allCareers = res.data;
    if (countBadge) countBadge.textContent = `${res.count} Career Paths Available`;

    container.innerHTML = allCareers.map(c => renderCareerCard(c)).join('');
  } catch (err) {
    container.innerHTML = `<div style="grid-column:1/-1; text-align:center; color:var(--danger); padding:40px;">Error loading career roles.</div>`;
  }
}

function renderCareerCard(career) {
  return `
    <div class="card" style="justify-content:space-between;">
      <div>
        <div class="flex items-center justify-between" style="margin-bottom:12px;">
          <span class="badge badge-primary">${career.category}</span>
          <span class="demo-tag">DEMO DATA</span>
        </div>
        <h3 style="font-size:1.25rem; font-weight:800; margin-bottom:8px;">
          <a href="/pages/career-details.html?id=${career.id}" style="color:inherit;">${career.title}</a>
        </h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:14px; line-height:1.6;">
          ${career.overview ? career.overview.substring(0, 110) + '...' : ''}
        </p>

        <div style="background:var(--bg-alt); padding:10px 14px; border-radius:var(--radius-md); font-size:0.82rem; margin-bottom:14px;">
          <div class="flex justify-between" style="margin-bottom:4px;">
            <span style="color:var(--text-muted);">Fresher Avg Package:</span>
            <strong style="color:var(--success);">${career.avg_fresher_salary}</strong>
          </div>
          <div class="flex justify-between">
            <span style="color:var(--text-muted);">Growth Outlook:</span>
            <strong style="color:var(--primary);">${career.growth_outlook}</strong>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between" style="border-top:1px solid var(--border-color); padding-top:14px; margin-top:6px;">
        <span style="font-size:0.78rem; color:var(--text-muted);">Industry: ${career.industry_name}</span>
        <a href="/pages/career-details.html?id=${career.id}" class="btn btn-outline-primary btn-sm">
          Explore Career <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>
    </div>
  `;
}

function initCareerFilters() {
  const categorySelect = document.getElementById('career-category-filter');
  const searchInput = document.getElementById('career-search-input');

  const triggerFilter = () => {
    loadCareers({
      category: categorySelect ? categorySelect.value : '',
      search: searchInput ? searchInput.value.trim() : ''
    });
  };

  categorySelect?.addEventListener('change', triggerFilter);

  let debounce;
  searchInput?.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(triggerFilter, 300);
  });
}

/* Detailed Career Role View */
async function loadCareerDetail() {
  const params = new URLSearchParams(window.location.search);
  const careerId = params.get('id') || '1';
  const container = document.getElementById('career-detail-container');
  if (!container) return;

  try {
    const res = await window.api.get(`/careers/${careerId}`);
    if (!res.success) throw new Error('Role not found');

    const role = res.data;
    renderCareerDetailPage(role, container);
  } catch (err) {
    container.innerHTML = `<div style="text-align:center; padding:60px; color:var(--danger);">Error loading career details. <a href="/pages/careers.html">Return to Careers</a></div>`;
  }
}

function renderCareerDetailPage(role, container) {
  const technicalSkillsHtml = (role.skills.technical || []).map(s => `
    <span class="badge badge-primary" style="font-size:0.85rem; padding:6px 12px;">${s.name}</span>
  `).join('');

  const acceptedQualsHtml = (role.accepted_qualifications || []).map(aq => `
    <li style="margin-bottom:8px;">
      <strong>${aq.qualification_name}</strong> - <em>${aq.specialization_name}</em>
      <span class="badge badge-success" style="margin-left:6px;">${aq.suitability_level}</span>
      <p style="font-size:0.8rem; color:var(--text-muted); margin-top:2px;">${aq.notes || ''}</p>
    </li>
  `).join('');

  const companiesHtml = (role.companies || []).map(c => `
    <a href="/pages/company-details.html?id=${c.id}" class="card" style="padding:14px; text-decoration:none;">
      <div class="flex items-center gap-3">
        <img src="${c.logo_url}" alt="${c.name}" class="company-logo-img" style="width:38px; height:38px;" onerror="this.src='https://cdn-icons-png.flaticon.com/512/3135/3135715.png'">
        <div>
          <strong style="font-size:0.92rem; color:var(--text-main);">${c.name}</strong>
          <small style="display:block; color:var(--text-muted);">${c.company_type}</small>
        </div>
      </div>
    </a>
  `).join('');

  const compatibilityHtml = role.compatibility ? `
    <div style="background:var(--bg-card); border:2px solid var(--primary); border-radius:var(--radius-lg); padding:24px; margin-bottom:28px;">
      <div class="flex items-center justify-between flex-wrap gap-4" style="margin-bottom:12px;">
        <h3 style="font-size:1.3rem; font-weight:800; color:var(--text-main);">
          Is this career suitable for you?
        </h3>
        <div class="match-pill" style="font-size:1.1rem; padding:6px 16px;">
          ${role.compatibility.match_percentage}% Match
        </div>
      </div>
      <p style="font-size:0.92rem; color:var(--text-muted); margin-bottom:16px;">
        ${role.compatibility.summary}
      </p>
      <div class="grid grid-cols-2 gap-3" style="font-size:0.85rem;">
        ${role.compatibility.breakdown.map(b => `
          <div style="background:var(--bg-alt); padding:10px 14px; border-radius:var(--radius-sm); display:flex; justify-content:space-between; align-items:center;">
            <span><strong>${b.factor}:</strong> ${b.note}</span>
            <span style="font-weight:700; color:var(--primary);">${b.score} pts</span>
          </div>
        `).join('')}
      </div>
      <p style="margin-top:14px; font-size:0.75rem; color:var(--text-muted); font-style:italic;">
        <i class="fa-solid fa-circle-info"></i> ${role.compatibility.disclaimer}
      </p>
    </div>
  ` : '';

  container.innerHTML = `
    <div class="card" style="margin-bottom:24px;">
      <div class="flex items-center justify-between flex-wrap gap-4" style="margin-bottom:16px;">
        <div>
          <div class="flex items-center gap-3">
            <span class="badge badge-primary">${role.category}</span>
            <span class="demo-tag">DEMO DATA</span>
          </div>
          <h1 style="font-size:2.2rem; font-weight:900; margin-top:8px;">${role.title}</h1>
          <p style="color:var(--text-muted); font-size:1.05rem;">
            ${role.industry ? role.industry.name : 'Cross-Disciplinary Engineering'} • Growth: <strong>${role.growth_outlook}</strong>
          </p>
        </div>
        <div class="flex gap-3">
          <a href="/pages/skill-gap.html?role_id=${role.id}" class="btn btn-secondary">
            <i class="fa-solid fa-chart-pie"></i> Analyze My Skill Gap
          </a>
          <a href="/pages/roadmap.html?role_id=${role.id}" class="btn btn-primary">
            <i class="fa-solid fa-route"></i> 90-Day Roadmap
          </a>
        </div>
      </div>

      ${compatibilityHtml}

      <div class="grid grid-cols-2 gap-6" style="margin-bottom:28px;">
        <div>
          <h3 style="font-size:1.15rem; font-weight:700; margin-bottom:10px;">Role Overview</h3>
          <p style="color:var(--text-muted); line-height:1.7;">${role.overview}</p>

          <h3 style="font-size:1.15rem; font-weight:700; margin-top:20px; margin-bottom:10px;">Daily Responsibilities</h3>
          <p style="color:var(--text-muted); line-height:1.7;">${role.daily_responsibilities}</p>
        </div>

        <div>
          <div style="background:var(--bg-alt); padding:20px; border-radius:var(--radius-lg); margin-bottom:20px;">
            <h4 style="font-size:1.05rem; font-weight:700; margin-bottom:12px;">Compensation Expectations</h4>
            <div class="flex justify-between" style="margin-bottom:8px; padding-bottom:8px; border-bottom:1px solid var(--border-color);">
              <span>Fresher Average:</span>
              <strong style="color:var(--success); font-size:1.1rem;">${role.avg_fresher_salary}</strong>
            </div>
            <div class="flex justify-between">
              <span>Mid-Career (3-5 Years):</span>
              <strong style="color:var(--primary); font-size:1.1rem;">${role.avg_mid_salary}</strong>
            </div>
            <small style="display:block; margin-top:10px; color:var(--text-muted); font-size:0.75rem;">
              *Indicative compensation figures based on verified industry benchmarks. Actual offers depend on candidate technical demonstration.
            </small>
          </div>

          <div>
            <h4 style="font-size:1.05rem; font-weight:700; margin-bottom:10px;">Eligible Qualifications</h4>
            <ul style="padding-left:20px; line-height:1.6; font-size:0.88rem; color:var(--text-muted);">
              ${acceptedQualsHtml}
            </ul>
          </div>
        </div>
      </div>

      <div style="margin-bottom:28px;">
        <h3 style="font-size:1.15rem; font-weight:700; margin-bottom:12px;">Technical Skills Required</h3>
        <div class="skill-tags">
          ${technicalSkillsHtml}
        </div>
      </div>

      <div style="margin-bottom:28px;">
        <h3 style="font-size:1.15rem; font-weight:700; margin-bottom:12px;">Top Hiring Companies</h3>
        <div class="grid grid-cols-3 gap-3">
          ${companiesHtml || '<p style="color:var(--text-muted);">Companies actively hiring across this sector.</p>'}
        </div>
      </div>

      <div style="border-top:1px solid var(--border-color); padding-top:20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <a href="/pages/jobs.html?search=${encodeURIComponent(role.title)}" class="btn btn-outline">
          <i class="fa-solid fa-briefcase"></i> View Live Jobs for ${role.title}
        </a>
        <a href="/pages/preparation.html?role_id=${role.id}" class="btn btn-outline-primary">
          <i class="fa-solid fa-book-open"></i> Interview Question Bank & Rounds
        </a>
      </div>
    </div>
  `;
}
