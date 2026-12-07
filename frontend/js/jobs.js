/**
 * CareerPath - Jobs Controller
 * Job Portal Discovery, Filters, Job Details & Application Tracker Integration
 */

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('jobs-grid-container')) {
    loadJobs();
    initJobFilters();
  }

  if (document.getElementById('job-detail-container')) {
    loadJobDetail();
  }
});

let allJobs = [];

async function loadJobs(filters = {}) {
  const container = document.getElementById('jobs-grid-container');
  const countBadge = document.getElementById('jobs-count-badge');
  if (!container) return;

  container.innerHTML = `
    <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
      <i class="fa-solid fa-spinner fa-spin fa-2x" style="color:var(--primary);"></i>
      <p style="margin-top:12px; color:var(--text-muted);">Finding matching jobs for your qualification...</p>
    </div>
  `;

  try {
    const res = await window.api.get('/jobs', filters);
    if (!res.success || res.data.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
          <i class="fa-solid fa-briefcase fa-3x" style="color:var(--text-muted); margin-bottom:16px;"></i>
          <h3>No matching jobs found</h3>
          <p style="color:var(--text-muted); margin-top:8px;">Try clearing filters or searching with alternative keywords.</p>
        </div>
      `;
      if (countBadge) countBadge.textContent = '0 Openings';
      return;
    }

    allJobs = res.data;
    if (countBadge) countBadge.textContent = `${res.count} Openings Available`;

    container.innerHTML = allJobs.map(job => renderJobCard(job)).join('');
    initJobCardEvents();
  } catch (err) {
    container.innerHTML = `<div style="grid-column:1/-1; text-align:center; color:var(--danger); padding:40px;">Failed to load job listings. Please ensure server is running.</div>`;
  }
}

function renderJobCard(job) {
  const matchPill = job.match ? `
    <span class="match-pill" title="${job.match.summary}">
      <i class="fa-solid fa-bullseye"></i> ${job.match.match_percentage}% Match
    </span>
  ` : '';

  const fresherBadge = job.is_fresher_friendly ? `
    <span class="badge badge-success"><i class="fa-solid fa-seedling"></i> Fresher Friendly</span>
  ` : '';

  const skillsHtml = (job.skills || []).map(s => `<span class="skill-tag">${s.name}</span>`).join('');

  return `
    <div class="job-card" data-id="${job.id}">
      <div>
        <div class="job-card-header">
          <div class="flex items-center gap-3">
            <img src="${job.company_logo || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=80&auto=format&fit=crop&q=60'}" 
                 alt="${job.company_name}" class="company-logo-img" 
                 onerror="this.src='https://cdn-icons-png.flaticon.com/512/3135/3135715.png'">
            <div>
              <h3 style="font-size:1.15rem; font-weight:700;">
                <a href="/pages/job-details.html?id=${job.id}" style="color:inherit;">${job.title}</a>
              </h3>
              <p style="font-size:0.88rem; color:var(--text-muted); font-weight:600;">${job.company_name}</p>
            </div>
          </div>
          <span class="demo-tag">DEMO DATA</span>
        </div>

        <div class="job-meta-row">
          <div class="job-meta-item"><i class="fa-solid fa-location-dot"></i> ${job.location}</div>
          <div class="job-meta-item"><i class="fa-solid fa-briefcase"></i> ${job.job_type} (${job.workplace_type})</div>
          <div class="job-meta-item"><i class="fa-solid fa-indian-rupee-sign"></i> ${job.salary_range}</div>
        </div>

        <div class="flex items-center gap-2 flex-wrap" style="margin-bottom:12px;">
          ${fresherBadge}
          ${matchPill}
          <span class="badge badge-neutral">${job.sector}</span>
        </div>

        <div class="skill-tags">
          ${skillsHtml}
        </div>
      </div>

      <div class="flex items-center justify-between" style="border-top:1px solid var(--border-color); padding-top:14px; margin-top:14px;">
        <span style="font-size:0.8rem; color:var(--text-muted);">
          <i class="fa-regular fa-clock"></i> Deadline: ${job.deadline || 'Open'}
        </span>
        <div class="flex gap-2">
          <a href="/pages/job-details.html?id=${job.id}" class="btn btn-outline btn-sm">View Details</a>
          <button class="btn btn-primary btn-sm quick-apply-btn" data-id="${job.id}">
            Apply Now
          </button>
        </div>
      </div>
    </div>
  `;
}

function initJobFilters() {
  const form = document.getElementById('job-filters-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    applyFilters();
  });

  const inputs = form.querySelectorAll('input, select');
  inputs.forEach(input => {
    input.addEventListener('change', applyFilters);
  });

  const searchInput = document.getElementById('job-search-input');
  let debounce;
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      clearTimeout(debounce);
      debounce = setTimeout(applyFilters, 300);
    });
  }

  const resetBtn = document.getElementById('reset-filters-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      loadJobs();
    });
  }
}

function applyFilters() {
  const search = document.getElementById('job-search-input')?.value.trim();
  const sector = document.getElementById('filter-sector')?.value;
  const workplace = document.getElementById('filter-workplace')?.value;
  const fresher = document.getElementById('filter-fresher')?.checked ? '1' : '';

  loadJobs({
    search: search || '',
    sector: sector || '',
    workplace_type: workplace || '',
    fresher_only: fresher
  });
}

function initJobCardEvents() {
  document.querySelectorAll('.quick-apply-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const jobId = btn.getAttribute('data-id');
      handleApplyJob(jobId);
    });
  });
}

async function handleApplyJob(jobId) {
  if (!window.api.isLoggedIn()) {
    window.showToast('Please sign in to track and submit applications.', 'warning');
    setTimeout(() => {
      window.location.href = '/pages/login.html';
    }, 1000);
    return;
  }

  try {
    const res = await window.api.post('/applications', {
      job_id: jobId,
      status: 'Applied',
      notes: 'Applied through CareerPath platform single-click discovery.'
    });

    if (res.success) {
      window.showToast('Application tracked! Added to your Kanban dashboard.', 'success');
    }
  } catch (err) {
    console.error(err);
  }
}

/* Job Detail Page Handler */
async function loadJobDetail() {
  const params = new URLSearchParams(window.location.search);
  const jobId = params.get('id') || '1';
  const container = document.getElementById('job-detail-container');
  if (!container) return;

  try {
    const res = await window.api.get(`/jobs/${jobId}`);
    if (!res.success) throw new Error('Job not found');

    const job = res.data;
    renderJobDetailPage(job, container);
  } catch (err) {
    container.innerHTML = `<div style="text-align:center; padding:60px 20px; color:var(--danger);">Error loading job details. <a href="/pages/jobs.html">Return to Jobs</a></div>`;
  }
}

function renderJobDetailPage(job, container) {
  container.innerHTML = `
    <div class="card" style="margin-bottom:24px;">
      <div class="flex items-center justify-between flex-wrap gap-4" style="margin-bottom:20px;">
        <div class="flex items-center gap-4">
          <img src="${job.company ? job.company.logo_url : ''}" alt="${job.company ? job.company.name : ''}" 
               class="company-logo-img" style="width:64px; height:64px;"
               onerror="this.src='https://cdn-icons-png.flaticon.com/512/3135/3135715.png'">
          <div>
            <h1 style="font-size:1.8rem; font-weight:800;">${job.title}</h1>
            <p style="font-size:1.05rem; color:var(--text-muted); font-weight:600;">
              ${job.company ? job.company.name : 'Enterprise Partner'} • ${job.location}
            </p>
          </div>
        </div>
        <div class="flex gap-2">
          <button id="save-job-btn" class="btn btn-outline">
            <i class="fa-regular fa-bookmark"></i> Save Job
          </button>
          <button id="detail-apply-btn" class="btn btn-primary">
            Apply on Official Portal <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </button>
        </div>
      </div>

      <div class="job-meta-row" style="padding:14px 0; border-top:1px solid var(--border-color); border-bottom:1px solid var(--border-color);">
        <div class="job-meta-item"><i class="fa-solid fa-indian-rupee-sign" style="color:var(--success);"></i> <strong>Salary:</strong> ${job.salary_range}</div>
        <div class="job-meta-item"><i class="fa-solid fa-graduation-cap" style="color:var(--primary);"></i> <strong>Experience:</strong> ${job.experience_required}</div>
        <div class="job-meta-item"><i class="fa-solid fa-building" style="color:var(--info);"></i> <strong>Sector:</strong> ${job.sector}</div>
        <div class="job-meta-item"><i class="fa-solid fa-laptop-house" style="color:var(--secondary);"></i> <strong>Work Mode:</strong> ${job.workplace_type}</div>
        <div class="job-meta-item"><i class="fa-regular fa-calendar" style="color:var(--danger);"></i> <strong>Deadline:</strong> ${job.deadline}</div>
      </div>

      <div style="margin-top:24px;">
        <h3 style="font-size:1.2rem; font-weight:700; margin-bottom:10px;">About the Opportunity</h3>
        <p style="color:var(--text-muted); line-height:1.7;">${job.description}</p>
      </div>

      <div style="margin-top:24px;">
        <h3 style="font-size:1.2rem; font-weight:700; margin-bottom:10px;">Key Responsibilities</h3>
        <pre style="font-family:inherit; color:var(--text-muted); white-space:pre-line; line-height:1.7;">${job.responsibilities}</pre>
      </div>

      <div style="margin-top:24px;">
        <h3 style="font-size:1.2rem; font-weight:700; margin-bottom:10px;">Eligibility & Requirements</h3>
        <pre style="font-family:inherit; color:var(--text-muted); white-space:pre-line; line-height:1.7;">${job.eligibility_criteria}</pre>
      </div>

      <div style="margin-top:24px;">
        <h3 style="font-size:1.2rem; font-weight:700; margin-bottom:10px;">Required Skills</h3>
        <div class="skill-tags">
          ${(job.skills || []).map(s => `<span class="badge badge-primary" style="font-size:0.85rem; padding:6px 12px;">${s.name}</span>`).join('')}
        </div>
      </div>

      <div style="margin-top:32px; background-color:var(--bg-alt); padding:20px; border-radius:var(--radius-md); display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:16px;">
        <div>
          <h4 style="font-size:1.05rem; font-weight:700;">Prepare to Crack This Specific Job</h4>
          <p style="font-size:0.85rem; color:var(--text-muted);">View the 4-round interview breakdown, coding topics, and practice questions.</p>
        </div>
        <a href="/pages/preparation.html?job_id=${job.id}" class="btn btn-secondary">
          <i class="fa-solid fa-graduation-cap"></i> Open Preparation Dashboard
        </a>
      </div>

      <div style="margin-top:20px; font-size:0.8rem; color:var(--text-muted); border-top:1px solid var(--border-color); padding-top:14px;">
        <i class="fa-solid fa-triangle-exclamation" style="color:var(--warning);"></i> 
        ${job.verification_disclaimer}
      </div>
    </div>
  `;

  document.getElementById('detail-apply-btn')?.addEventListener('click', () => {
    handleApplyJob(job.id);
  });

  document.getElementById('save-job-btn')?.addEventListener('click', async () => {
    if (!window.api.isLoggedIn()) {
      window.showToast('Please sign in to save jobs.', 'warning');
      return;
    }
    try {
      await window.api.post(`/jobs/${job.id}/save`);
      window.showToast('Job saved to your bookmarks!', 'success');
    } catch (e) {
      console.error(e);
    }
  });
}
