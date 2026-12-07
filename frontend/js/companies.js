/**
 * CareerPath - Company Directory Controller
 * Implements Section 10: Company Directory, Hiring Stages & Verification
 */

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('companies-grid-container')) {
    loadCompanies();
    initCompanyFilters();
  }

  if (document.getElementById('company-detail-container')) {
    loadCompanyDetail();
  }
});

let allCompanies = [];

async function loadCompanies(filters = {}) {
  const container = document.getElementById('companies-grid-container');
  const countBadge = document.getElementById('companies-count-badge');
  if (!container) return;

  container.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:40px;"><i class="fa-solid fa-spinner fa-spin fa-2x"></i> Loading verified company directory...</div>';

  try {
    const res = await window.api.get('/companies', filters);
    if (!res.success || res.data.length === 0) {
      container.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:40px;">No companies found.</div>';
      return;
    }

    allCompanies = res.data;
    if (countBadge) countBadge.textContent = `${res.count} Enterprises & Organizations`;

    container.innerHTML = allCompanies.map(c => renderCompanyCard(c)).join('');
  } catch (err) {
    container.innerHTML = '<div style="grid-column:1/-1; text-align:center; color:var(--danger); padding:40px;">Error loading companies.</div>';
  }
}

function renderCompanyCard(c) {
  return `
    <div class="card" style="justify-content:space-between;">
      <div>
        <div class="flex items-center justify-between" style="margin-bottom:14px;">
          <img src="${c.logo_url}" alt="${c.name}" class="company-logo-img" style="width:52px; height:52px;" onerror="this.src='https://cdn-icons-png.flaticon.com/512/3135/3135715.png'">
          <span class="demo-tag">DEMO DATA</span>
        </div>
        <h3 style="font-size:1.2rem; font-weight:800; margin-bottom:6px;">
          <a href="/pages/company-details.html?id=${c.id}" style="color:inherit;">${c.name}</a>
        </h3>
        <p style="font-size:0.85rem; color:var(--primary); font-weight:600; margin-bottom:8px;">
          ${c.industry_name} • ${c.company_type}
        </p>
        <p style="font-size:0.84rem; color:var(--text-muted); line-height:1.6; margin-bottom:14px;">
          ${c.about ? c.about.substring(0, 110) + '...' : ''}
        </p>

        <div style="font-size:0.82rem; color:var(--text-muted); margin-bottom:12px;">
          <div><i class="fa-solid fa-location-dot" style="width:16px;"></i> ${c.headquarters}</div>
          <div><i class="fa-solid fa-users" style="width:16px;"></i> ${c.employee_count_range} employees</div>
        </div>
      </div>

      <div class="flex items-center justify-between" style="border-top:1px solid var(--border-color); padding-top:14px; margin-top:6px;">
        <span class="badge badge-success">${c.open_jobs_count} Openings</span>
        <a href="/pages/company-details.html?id=${c.id}" class="btn btn-outline btn-sm">
          View Profile <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>
    </div>
  `;
}

function initCompanyFilters() {
  const typeFilter = document.getElementById('company-type-filter');
  const searchInput = document.getElementById('company-search-input');

  const triggerFilter = () => {
    loadCompanies({
      company_type: typeFilter ? typeFilter.value : '',
      search: searchInput ? searchInput.value.trim() : ''
    });
  };

  typeFilter?.addEventListener('change', triggerFilter);

  let debounce;
  searchInput?.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(triggerFilter, 300);
  });
}

/* Company Detail Page */
async function loadCompanyDetail() {
  const params = new URLSearchParams(window.location.search);
  const compId = params.get('id') || '1';
  const container = document.getElementById('company-detail-container');
  if (!container) return;

  try {
    const res = await window.api.get(`/companies/${compId}`);
    if (!res.success) throw new Error('Company not found');

    const c = res.data;
    renderCompanyDetailPage(c, container);
  } catch (err) {
    container.innerHTML = '<div style="color:var(--danger); padding:40px; text-align:center;">Failed to load company details.</div>';
  }
}

function renderCompanyDetailPage(c, container) {
  const hiringStagesHtml = (c.hiring_stages || []).map(s => `
    <div style="display:flex; gap:16px; margin-bottom:16px;">
      <div style="width:32px; height:32px; border-radius:50%; background:var(--primary-light); color:var(--primary); display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.85rem; flex-shrink:0;">
        ${s.step}
      </div>
      <div>
        <h4 style="font-size:1rem; font-weight:700; color:var(--text-main); margin-bottom:4px;">${s.name}</h4>
        <p style="font-size:0.85rem; color:var(--text-muted);">${s.description}</p>
      </div>
    </div>
  `).join('');

  const openJobsHtml = (c.open_jobs || []).map(j => `
    <div style="background:var(--bg-alt); padding:14px 18px; border-radius:var(--radius-md); display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
      <div>
        <h4 style="font-size:1rem; font-weight:700; color:var(--text-main);">${j.title}</h4>
        <small style="color:var(--text-muted);">${j.location} • ${j.salary_range}</small>
      </div>
      <a href="/pages/job-details.html?id=${j.id}" class="btn btn-outline-primary btn-sm">
        View Opening
      </a>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="card" style="margin-bottom:24px;">
      <div class="flex items-center justify-between flex-wrap gap-4" style="margin-bottom:20px;">
        <div class="flex items-center gap-4">
          <img src="${c.logo_url}" alt="${c.name}" class="company-logo-img" style="width:72px; height:72px;" onerror="this.src='https://cdn-icons-png.flaticon.com/512/3135/3135715.png'">
          <div>
            <div class="flex items-center gap-3">
              <h1 style="font-size:2rem; font-weight:900;">${c.name}</h1>
              <span class="demo-tag">DEMO DATA</span>
            </div>
            <p style="font-size:1rem; color:var(--text-muted); font-weight:600; margin-top:4px;">
              ${c.industry ? c.industry.name : 'Enterprise'} • ${c.company_type} • HQ: ${c.headquarters}
            </p>
          </div>
        </div>
        <div>
          <a href="${c.careers_page_url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            Official Career Website <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>

      <div style="margin-bottom:24px;">
        <h3 style="font-size:1.15rem; font-weight:700; margin-bottom:8px;">About the Organization</h3>
        <p style="color:var(--text-muted); line-height:1.7;">${c.about}</p>
      </div>

      <div class="grid grid-cols-2 gap-6" style="margin-bottom:28px;">
        <div>
          <h3 style="font-size:1.15rem; font-weight:700; margin-bottom:14px;">Selection & Hiring Stages</h3>
          <div>
            ${hiringStagesHtml}
          </div>
        </div>

        <div>
          <h3 style="font-size:1.15rem; font-weight:700; margin-bottom:14px;">Active Job Openings (${(c.open_jobs || []).length})</h3>
          <div>
            ${openJobsHtml || '<p style="color:var(--text-muted);">No direct job openings currently listed for this company.</p>'}
          </div>
        </div>
      </div>

      <div style="border-top:1px solid var(--border-color); padding-top:14px; font-size:0.75rem; color:var(--text-muted);">
        <i class="fa-solid fa-triangle-exclamation" style="color:var(--warning);"></i> ${c.verification_disclaimer}
      </div>
    </div>
  `;
}
