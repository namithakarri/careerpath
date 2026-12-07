/**
 * CareerPath - Admin Dashboard & Analytics Controller
 * Implements Section 33 (Admin CRUD) & Section 47 (Chart.js Analytics)
 */

document.addEventListener('DOMContentLoaded', () => {
  initAdminDashboard();
});

let qualChart = null;
let appChart = null;
let skillChart = null;

async function initAdminDashboard() {
  const container = document.getElementById('admin-dashboard-container');
  if (!container) return;

  const user = window.api.getUser();
  if (!user || (user.role !== 'ADMIN' && user.role !== 'CONTENT_MANAGER')) {
    container.innerHTML = `
      <div style="text-align:center; padding:60px 20px;">
        <i class="fa-solid fa-shield-halved fa-3x" style="color:var(--danger); margin-bottom:16px;"></i>
        <h2>Administrator Access Required</h2>
        <p style="color:var(--text-muted); margin:10px 0 20px;">Please sign in with administrator credentials (admin@careerpath.demo / admin123).</p>
        <a href="/pages/login.html" class="btn btn-primary">Sign In as Admin</a>
      </div>
    `;
    return;
  }

  loadAdminAnalytics();
  initAdminModals();
}

async function loadAdminAnalytics() {
  try {
    const res = await window.api.get('/admin/analytics');
    if (!res.success) throw new Error('Analytics failed');

    const data = res.data;
    renderSummaryKpis(data.summary);
    renderCharts(data.charts);
    loadManageableJobs();
  } catch (err) {
    console.error('Failed to load admin analytics:', err);
  }
}

function renderSummaryKpis(summary) {
  const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setVal('kpi-users', summary.total_users);
  setVal('kpi-jobs', summary.total_jobs);
  setVal('kpi-companies', summary.total_companies);
  setVal('kpi-applications', summary.total_applications);
}

function renderCharts(chartsData) {
  if (typeof Chart === 'undefined') return;

  // 1. Users by Qualification Doughnut Chart
  const qualCtx = document.getElementById('chart-qualifications')?.getContext('2d');
  if (qualCtx) {
    if (qualChart) qualChart.destroy();
    qualChart = new Chart(qualCtx, {
      type: 'doughnut',
      data: {
        labels: chartsData.users_by_qualification.labels,
        datasets: [{
          data: chartsData.users_by_qualification.data,
          backgroundColor: ['#2563eb', '#0d9488', '#f59e0b', '#8b5cf6', '#ec4899', '#10b981', '#6366f1', '#14b8a6', '#f97316', '#06b6d4']
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'bottom' } }
      }
    });
  }

  // 2. Applications by Status Bar Chart
  const appCtx = document.getElementById('chart-applications')?.getContext('2d');
  if (appCtx) {
    if (appChart) appChart.destroy();
    appChart = new Chart(appCtx, {
      type: 'bar',
      data: {
        labels: chartsData.applications_by_status.labels,
        datasets: [{
          label: 'Applications',
          data: chartsData.applications_by_status.data,
          backgroundColor: '#3b82f6',
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
      }
    });
  }

  // 3. Top Skills Horizontal Bar
  const skillCtx = document.getElementById('chart-skills')?.getContext('2d');
  if (skillCtx) {
    if (skillChart) skillChart.destroy();
    skillChart = new Chart(skillCtx, {
      type: 'bar',
      data: {
        labels: chartsData.popular_skills.labels,
        datasets: [{
          label: 'Job Postings Mentioning Skill',
          data: chartsData.popular_skills.data,
          backgroundColor: '#0d9488',
          borderRadius: 6
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        plugins: { legend: { display: false } }
      }
    });
  }
}

async function loadManageableJobs() {
  const tableBody = document.getElementById('admin-jobs-table-body');
  if (!tableBody) return;

  try {
    const res = await window.api.get('/jobs');
    if (res.success) {
      tableBody.innerHTML = res.data.slice(0, 10).map(j => `
        <tr>
          <td style="padding:12px; font-weight:600;">${j.title}</td>
          <td style="padding:12px; color:var(--text-muted);">${j.company_name}</td>
          <td style="padding:12px;"><span class="badge badge-neutral">${j.sector}</span></td>
          <td style="padding:12px; font-size:0.85rem;">${j.location}</td>
          <td style="padding:12px;">
            <button class="btn btn-outline btn-sm delete-job-btn" data-id="${j.id}" style="color:var(--danger); border-color:#fca5a5;">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </td>
        </tr>
      `).join('');

      document.querySelectorAll('.delete-job-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-id');
          if (confirm('Delete this job posting?')) {
            try {
              await window.api.delete(`/admin/jobs/${id}`);
              window.showToast('Job posting removed.', 'info');
              loadManageableJobs();
              loadAdminAnalytics();
            } catch (e) {
              console.error(e);
            }
          }
        });
      });
    }
  } catch (e) {
    console.error(e);
  }
}

function initAdminModals() {
  const modal = document.getElementById('admin-add-job-modal');
  const openBtn = document.getElementById('open-add-job-modal-btn');
  const closeBtn = document.getElementById('close-add-job-modal-btn');
  const form = document.getElementById('admin-add-job-form');

  if (!modal) return;

  openBtn?.addEventListener('click', () => modal.classList.add('active'));
  closeBtn?.addEventListener('click', () => modal.classList.remove('active'));

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('job_title')?.value.trim();
    const company_id = document.getElementById('job_company_id')?.value || 1;
    const salary_range = document.getElementById('job_salary')?.value || '₹5.0 - ₹8.0 LPA';
    const location = document.getElementById('job_location')?.value || 'Bengaluru, Karnataka';
    const sector = document.getElementById('job_sector')?.value || 'Private';
    const description = document.getElementById('job_desc')?.value || 'Engineering role opening.';

    try {
      await window.api.post('/admin/jobs', {
        title,
        company_id: parseInt(company_id, 10),
        salary_range,
        location,
        sector,
        description,
        job_type: 'Full-Time',
        experience_required: 'Fresher',
        is_fresher_friendly: 1
      });

      window.showToast('New job opportunity created!', 'success');
      modal.classList.remove('active');
      form.reset();
      loadManageableJobs();
      loadAdminAnalytics();
    } catch (err) {
      console.error(err);
    }
  });
}
