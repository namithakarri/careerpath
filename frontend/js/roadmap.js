/**
 * CareerPath - Interactive Career Roadmap & 30/60/90 Day Planner
 * Implements Section 16 & Section 17
 */

document.addEventListener('DOMContentLoaded', () => {
  initRoadmapPage();
});

let currentRoadmapData = null;
let completedSteps = new Set();

async function initRoadmapPage() {
  const container = document.getElementById('roadmap-steps-container');
  const roleSelect = document.getElementById('roadmap-role-select');
  if (!container) return;

  // Restore saved completed steps
  const savedState = localStorage.getItem('careerpath_completed_steps');
  if (savedState) {
    try {
      completedSteps = new Set(JSON.parse(savedState));
    } catch {
      completedSteps = new Set();
    }
  }

  // Load roles dropdown
  if (roleSelect) {
    try {
      const res = await window.api.get('/careers');
      if (res.success) {
        roleSelect.innerHTML = res.data.map(r => `
          <option value="${r.id}">${r.title} (${r.category})</option>
        `).join('');

        roleSelect.addEventListener('change', () => {
          loadRoadmap(roleSelect.value);
        });
      }
    } catch (e) {
      console.error(e);
    }
  }

  const params = new URLSearchParams(window.location.search);
  const targetRole = params.get('role_id') || '1';
  if (roleSelect) roleSelect.value = targetRole;

  loadRoadmap(targetRole);
}

async function loadRoadmap(roleId) {
  const container = document.getElementById('roadmap-steps-container');
  const titleEl = document.getElementById('roadmap-title');
  const progressPercentEl = document.getElementById('roadmap-progress-percent');
  const progressBarEl = document.getElementById('roadmap-progress-bar');

  container.innerHTML = `
    <div style="text-align:center; padding:40px;">
      <i class="fa-solid fa-spinner fa-spin fa-2x" style="color:var(--primary);"></i>
      <p style="margin-top:12px; color:var(--text-muted);">Generating structured 30/60/90 day preparation milestones...</p>
    </div>
  `;

  try {
    const res = await window.api.get(`/roadmaps/${roleId}`);
    if (!res.success) throw new Error('Roadmap not found');

    currentRoadmapData = res.data;
    if (titleEl) titleEl.textContent = currentRoadmapData.title;

    renderRoadmapPhases(currentRoadmapData, container);
    updateProgressUI();
  } catch (err) {
    container.innerHTML = `<div style="text-align:center; color:var(--danger); padding:40px;">Error loading roadmap.</div>`;
  }
}

function renderRoadmapPhases(data, container) {
  const phases = data.phases;
  let html = '';

  const phaseKeys = [
    { key: 'day30_foundation', badge: '30 Days • Foundation', icon: 'fa-cubes' },
    { key: 'day60_skill_building', badge: '60 Days • Skill Development', icon: 'fa-code' },
    { key: 'day90_applications', badge: '90 Days • Job Applications & Placement', icon: 'fa-paper-plane' }
  ];

  phaseKeys.forEach(p => {
    const phaseInfo = phases[p.key];
    if (!phaseInfo) return;

    html += `
      <div style="margin-bottom:36px;">
        <div class="flex items-center justify-between" style="margin-bottom:14px;">
          <div class="flex items-center gap-3">
            <span class="badge badge-primary" style="font-size:0.9rem; padding:6px 14px;">
              <i class="fa-solid ${p.icon}"></i> ${phaseInfo.title}
            </span>
          </div>
        </div>
        <p style="color:var(--text-muted); font-size:0.92rem; margin-bottom:18px;">
          ${phaseInfo.objective}
        </p>

        <div class="timeline-stepper">
          ${phaseInfo.steps.map(step => renderTimelineStep(step)).join('')}
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
  initStepEvents();
}

function renderTimelineStep(step) {
  const isDone = completedSteps.has(step.id);

  return `
    <div class="timeline-step" data-step-id="${step.id}">
      <div class="step-marker ${isDone ? 'completed' : ''}">
        ${isDone ? '<i class="fa-solid fa-check"></i>' : step.step_number}
      </div>
      <div class="step-content">
        <div class="flex items-center justify-between flex-wrap gap-2" style="margin-bottom:8px;">
          <h4 style="font-size:1.05rem; font-weight:700; color:var(--text-main);">${step.title}</h4>
          <label class="flex items-center gap-2" style="cursor:pointer; font-size:0.85rem; font-weight:600; color:var(--primary);">
            <input type="checkbox" class="step-checkbox" data-id="${step.id}" ${isDone ? 'checked' : ''}>
            <span>Mark Complete</span>
          </label>
        </div>
        <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:10px; line-height:1.6;">
          ${step.description}
        </p>
        <div class="flex items-center gap-2 flex-wrap" style="font-size:0.8rem; background:var(--bg-alt); padding:8px 12px; border-radius:var(--radius-sm);">
          <span style="font-weight:700; color:var(--text-main);"><i class="fa-solid fa-flag-checkered"></i> Deliverable:</span>
          <span>${step.key_deliverable}</span>
        </div>
      </div>
    </div>
  `;
}

function initStepEvents() {
  document.querySelectorAll('.step-checkbox').forEach(cb => {
    cb.addEventListener('change', (e) => {
      const stepId = parseInt(cb.getAttribute('data-id'), 10);
      const stepMarker = cb.closest('.timeline-step').querySelector('.step-marker');

      if (cb.checked) {
        completedSteps.add(stepId);
        stepMarker.classList.add('completed');
        stepMarker.innerHTML = '<i class="fa-solid fa-check"></i>';
        window.showToast('Milestone step completed! Keep going.', 'success');
      } else {
        completedSteps.delete(stepId);
        stepMarker.classList.remove('completed');
        const stepNum = cb.closest('.timeline-step').getAttribute('data-step-id');
        stepMarker.textContent = stepNum;
      }

      localStorage.setItem('careerpath_completed_steps', JSON.stringify(Array.from(completedSteps)));
      updateProgressUI();
    });
  });
}

function updateProgressUI() {
  if (!currentRoadmapData || !currentRoadmapData.all_steps) return;
  const total = currentRoadmapData.all_steps.length;
  if (total === 0) return;

  const currentCount = currentRoadmapData.all_steps.filter(s => completedSteps.has(s.id)).length;
  const pct = Math.round((currentCount / total) * 100);

  const progressPercentEl = document.getElementById('roadmap-progress-percent');
  const progressBarEl = document.getElementById('roadmap-progress-bar');

  if (progressPercentEl) progressPercentEl.textContent = `${pct}% Complete (${currentCount}/${total} Tasks)`;
  if (progressBarEl) progressBarEl.style.width = `${pct}%`;
}
