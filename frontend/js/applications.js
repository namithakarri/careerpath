/**
 * CareerPath - Kanban Application Tracker
 * Implements Section 28: Interactive Application Status Pipeline
 */

document.addEventListener('DOMContentLoaded', () => {
  initApplicationTracker();
});

const KANBAN_STAGES = [
  'Saved',
  'Applied',
  'Assessment',
  'Technical Interview',
  'HR Interview',
  'Offer',
  'Rejected'
];

async function initApplicationTracker() {
  const board = document.getElementById('kanban-board-container');
  if (!board) return;

  if (!window.api.isLoggedIn()) {
    board.innerHTML = `
      <div style="text-align:center; padding:60px 20px; width:100%;">
        <i class="fa-solid fa-lock fa-3x" style="color:var(--text-muted); margin-bottom:16px;"></i>
        <h2>Sign In to Access Your Application Tracker</h2>
        <p style="color:var(--text-muted); margin:10px 0 20px;">Track your job applications from initial application through to offers and interviews.</p>
        <a href="/pages/login.html" class="btn btn-primary">Sign In</a>
      </div>
    `;
    return;
  }

  loadKanbanBoard();
  initAddAppModal();
}

async function loadKanbanBoard() {
  const board = document.getElementById('kanban-board-container');
  board.innerHTML = '<div style="padding:40px; text-align:center; width:100%;"><i class="fa-solid fa-spinner fa-spin fa-2x"></i> Loading application pipeline...</div>';

  try {
    const res = await window.api.get('/applications');
    if (!res.success) throw new Error('Failed to load');

    const columns = res.columns || {};
    renderKanbanColumns(columns, board);
  } catch (err) {
    board.innerHTML = '<div style="color:var(--danger); padding:40px; text-align:center; width:100%;">Failed to load applications.</div>';
  }
}

function renderKanbanColumns(columns, board) {
  let html = '';

  KANBAN_STAGES.forEach(stage => {
    const apps = columns[stage] || [];
    html += `
      <div class="kanban-column" data-stage="${stage}">
        <div class="kanban-column-header">
          <span>${stage}</span>
          <span class="kanban-count">${apps.length}</span>
        </div>
        <div class="kanban-cards">
          ${apps.map(app => renderKanbanCard(app)).join('')}
          ${apps.length === 0 ? `<div style="text-align:center; padding:24px 10px; color:var(--text-muted); font-size:0.82rem; border:1px dashed var(--border-color); border-radius:var(--radius-md);">No applications in this stage</div>` : ''}
        </div>
      </div>
    `;
  });

  board.innerHTML = html;
  initCardStageMoveEvents();
}

function renderKanbanCard(app) {
  return `
    <div class="kanban-card" data-app-id="${app.id}">
      <div class="flex items-center justify-between" style="margin-bottom:8px;">
        <strong style="font-size:0.95rem; color:var(--text-main);">${app.job_title}</strong>
        <button class="delete-app-btn" data-id="${app.id}" style="background:none; border:none; color:var(--text-muted); cursor:pointer;" title="Remove">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
      <p style="font-size:0.84rem; font-weight:600; color:var(--primary); margin-bottom:6px;">
        ${app.company_name}
      </p>
      ${app.location ? `<p style="font-size:0.78rem; color:var(--text-muted);"><i class="fa-solid fa-location-dot"></i> ${app.location}</p>` : ''}
      ${app.interview_date ? `
        <div style="background:var(--accent-light); color:#92400e; padding:4px 8px; border-radius:4px; font-size:0.75rem; font-weight:700; margin:8px 0;">
          <i class="fa-regular fa-calendar-check"></i> Interview: ${new Date(app.interview_date).toLocaleDateString()}
        </div>
      ` : ''}
      ${app.notes ? `<p style="font-size:0.8rem; color:var(--text-muted); margin-top:6px; font-style:italic;">"${app.notes}"</p>` : ''}

      <div style="margin-top:12px; border-top:1px solid var(--border-color); padding-top:8px;">
        <label style="font-size:0.72rem; color:var(--text-muted); display:block; margin-bottom:4px;">Move to Stage:</label>
        <select class="form-select move-stage-select" data-id="${app.id}" style="padding:4px 8px; font-size:0.8rem;">
          ${KANBAN_STAGES.map(s => `
            <option value="${s}" ${s === app.status ? 'selected' : ''}>${s}</option>
          `).join('')}
        </select>
      </div>
    </div>
  `;
}

function initCardStageMoveEvents() {
  document.querySelectorAll('.move-stage-select').forEach(select => {
    select.addEventListener('change', async (e) => {
      const appId = select.getAttribute('data-id');
      const newStatus = e.target.value;

      try {
        await window.api.put(`/applications/${appId}`, { status: newStatus });
        window.showToast(`Application moved to ${newStatus}!`, 'success');
        loadKanbanBoard();
      } catch (err) {
        console.error(err);
      }
    });
  });

  document.querySelectorAll('.delete-app-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const appId = btn.getAttribute('data-id');
      if (confirm('Are you sure you want to remove this application from tracker?')) {
        try {
          await window.api.delete(`/applications/${appId}`);
          window.showToast('Application deleted.', 'info');
          loadKanbanBoard();
        } catch (e) {
          console.error(e);
        }
      }
    });
  });
}

function initAddAppModal() {
  const openBtn = document.getElementById('open-add-app-modal');
  const modal = document.getElementById('add-app-modal');
  const closeBtn = document.getElementById('close-add-app-modal');
  const form = document.getElementById('add-app-form');

  if (!modal) return;

  openBtn?.addEventListener('click', () => modal.classList.add('active'));
  closeBtn?.addEventListener('click', () => modal.classList.remove('active'));

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const jobId = document.getElementById('new-app-job-id')?.value || 1;
    const status = document.getElementById('new-app-status')?.value || 'Applied';
    const notes = document.getElementById('new-app-notes')?.value || '';
    const interviewDate = document.getElementById('new-app-interview-date')?.value || null;

    try {
      await window.api.post('/applications', {
        job_id: parseInt(jobId, 10),
        status,
        notes,
        interview_date: interviewDate
      });
      window.showToast('Application added to pipeline!', 'success');
      modal.classList.remove('active');
      form.reset();
      loadKanbanBoard();
    } catch (e) {
      console.error(e);
    }
  });
}
