/**
 * CareerPath - Skill Gap Analyzer
 * Implements Section 14 (Skill Gap), Section 53 (Projects) & Section 55 (Transition)
 */

document.addEventListener('DOMContentLoaded', () => {
  initSkillGapAnalyzer();
});

let availableSkills = [];

async function initSkillGapAnalyzer() {
  const container = document.getElementById('skill-selector-container');
  const roleSelect = document.getElementById('target-role-select');
  const analyzeBtn = document.getElementById('analyze-gap-btn');
  if (!container || !roleSelect) return;

  try {
    // 1. Load roles for selection
    const roleRes = await window.api.get('/careers');
    if (roleRes.success) {
      roleSelect.innerHTML = roleRes.data.map(r => `
        <option value="${r.id}">${r.title} (${r.category})</option>
      `).join('');
    }

    // 2. Load all skills for checklist
    const skillRes = await window.api.get('/skills');
    if (skillRes.success) {
      availableSkills = skillRes.data;
      renderSkillCheckboxes(availableSkills, container);
    }

    // 3. Search filter for skills
    const skillSearch = document.getElementById('skill-search-input');
    if (skillSearch) {
      skillSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = availableSkills.filter(s => s.name.toLowerCase().includes(query) || s.category.toLowerCase().includes(query));
        renderSkillCheckboxes(filtered, container);
      });
    }

    // 4. Analyze Button Action
    if (analyzeBtn) {
      analyzeBtn.addEventListener('click', runSkillGapAnalysis);
    }

    // If role is passed via query param
    const params = new URLSearchParams(window.location.search);
    if (params.get('role_id')) {
      roleSelect.value = params.get('role_id');
      runSkillGapAnalysis();
    }
  } catch (err) {
    console.error('Error initializing skill gap analyzer:', err);
  }
}

function renderSkillCheckboxes(skills, container) {
  // Pre-select some common fresher skills by default for intuitive demo
  const defaultChecked = ['Java', 'SQL', 'HTML5 & CSS3', 'JavaScript (ES6+)'];

  container.innerHTML = skills.map(s => `
    <label class="flex items-center gap-2" style="font-size:0.88rem; background:var(--bg-card); padding:8px 12px; border:1px solid var(--border-color); border-radius:var(--radius-md); cursor:pointer;">
      <input type="checkbox" name="user_skills" value="${s.id}" ${defaultChecked.includes(s.name) ? 'checked' : ''}>
      <span>${s.name}</span>
      <small style="color:var(--text-muted); margin-left:auto;">${s.category}</small>
    </label>
  `).join('');
}

async function runSkillGapAnalysis() {
  const roleSelect = document.getElementById('target-role-select');
  const resultsContainer = document.getElementById('gap-results-container');
  const targetRoleId = roleSelect ? roleSelect.value : 1;

  const checkedCheckboxes = document.querySelectorAll('input[name="user_skills"]:checked');
  const selectedSkillIds = Array.from(checkedCheckboxes).map(cb => parseInt(cb.value, 10));

  resultsContainer.innerHTML = `
    <div style="text-align:center; padding:40px;">
      <i class="fa-solid fa-spinner fa-spin fa-2x" style="color:var(--primary);"></i>
      <p style="margin-top:12px; color:var(--text-muted);">Analyzing your skill readiness and generating learning plan...</p>
    </div>
  `;

  try {
    const res = await window.api.post('/skills/analyze', {
      user_skills: selectedSkillIds,
      target_role_id: parseInt(targetRoleId, 10)
    });

    if (res.success) {
      renderGapResults(res.data, resultsContainer);
    }
  } catch (err) {
    resultsContainer.innerHTML = `<div style="text-align:center; color:var(--danger); padding:40px;">Error generating skill gap report.</div>`;
  }
}

function renderGapResults(data, container) {
  const matchingHtml = (data.matching_skills || []).map(s => `
    <div style="background:var(--success-light); border:1px solid #a7f3d0; border-radius:var(--radius-md); padding:12px 16px; display:flex; align-items:center; justify-content:space-between;">
      <div class="flex items-center gap-2">
        <i class="fa-solid fa-circle-check" style="color:var(--success);"></i>
        <strong style="color:var(--text-main);">${s.name}</strong>
      </div>
      <span class="badge badge-success">Ready</span>
    </div>
  `).join('');

  const missingHtml = (data.missing_skills || []).map((s, idx) => `
    <div style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:16px; margin-bottom:12px;">
      <div class="flex items-center justify-between" style="margin-bottom:8px;">
        <div class="flex items-center gap-2">
          <span style="width:24px; height:24px; border-radius:50%; background:var(--accent-light); color:var(--warning); display:flex; align-items:center; justify-content:center; font-weight:700; font-size:0.75rem;">
            ${idx + 1}
          </span>
          <strong style="font-size:1.02rem;">${s.name}</strong>
        </div>
        <div class="flex gap-2">
          <span class="badge badge-warning">${s.priority_level} Priority</span>
          <span class="badge badge-neutral"><i class="fa-regular fa-clock"></i> ~${s.estimated_hours} Hours</span>
        </div>
      </div>
      <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:10px;">
        Category: ${s.category} • Difficulty: ${s.difficulty_level}
      </p>
      ${s.resources && s.resources.length > 0 ? `
        <div style="background:var(--bg-alt); padding:10px; border-radius:var(--radius-sm); font-size:0.82rem;">
          <span style="font-weight:700; color:var(--text-main);">Recommended Resource:</span>
          <a href="${s.resources[0].url}" target="_blank" rel="noopener noreferrer" style="margin-left:6px; color:var(--primary); font-weight:600;">
            ${s.resources[0].title} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.75rem;"></i>
          </a>
        </div>
      ` : ''}
    </div>
  `).join('');

  const projectsHtml = (data.portfolio_project_suggestions || []).map(p => `
    <div style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:16px; margin-bottom:10px;">
      <h4 style="font-size:0.95rem; font-weight:700; color:var(--text-main); margin-bottom:4px;">
        <i class="fa-solid fa-code-fork" style="color:var(--primary); margin-right:6px;"></i> ${p.title}
      </h4>
      <p style="font-size:0.84rem; color:var(--text-muted); margin-bottom:6px;"><strong>Tech Stack:</strong> ${p.stack}</p>
      <p style="font-size:0.82rem; color:var(--text-muted);">${p.impact}</p>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="card" style="margin-bottom:24px;">
      <div class="flex items-center justify-between flex-wrap gap-4" style="margin-bottom:16px;">
        <div>
          <h2 style="font-size:1.6rem; font-weight:800;">Your Skill Readiness Report</h2>
          <p style="color:var(--text-muted); font-size:0.95rem; margin-top:4px;">${data.summary}</p>
        </div>
        <div style="text-align:right;">
          <div style="font-size:2.2rem; font-weight:900; color:var(--primary); line-height:1;">${data.readiness_score}%</div>
          <small style="color:var(--text-muted); font-weight:600;">Role Alignment</small>
        </div>
      </div>

      <div class="progress-bar-container" style="height:12px; margin-bottom:24px;">
        <div class="progress-bar-fill ${data.readiness_score >= 70 ? 'success' : 'warning'}" style="width: ${data.readiness_score}%;"></div>
      </div>

      <div class="grid grid-cols-2 gap-4" style="margin-bottom:28px;">
        <div style="background:var(--bg-alt); padding:16px; border-radius:var(--radius-md); text-align:center;">
          <div style="font-size:1.4rem; font-weight:800; color:var(--text-main);">${data.total_estimated_learning_hours} Hours</div>
          <small style="color:var(--text-muted); font-weight:600;">Estimated Learning Effort</small>
        </div>
        <div style="background:var(--bg-alt); padding:16px; border-radius:var(--radius-md); text-align:center;">
          <div style="font-size:1.4rem; font-weight:800; color:var(--text-main);">${data.recommended_weekly_pace}</div>
          <small style="color:var(--text-muted); font-weight:600;">Recommended Pace</small>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-6" style="margin-bottom:28px;">
        <div>
          <h3 style="font-size:1.1rem; font-weight:700; margin-bottom:12px; display:flex; align-items:center; gap:8px;">
            <i class="fa-solid fa-circle-check" style="color:var(--success);"></i>
            Skills You Already Have (${data.matching_skills.length})
          </h3>
          <div class="flex flex-col gap-2">
            ${matchingHtml || '<p style="color:var(--text-muted); font-size:0.85rem;">None of the core skills currently selected.</p>'}
          </div>
        </div>

        <div>
          <h3 style="font-size:1.1rem; font-weight:700; margin-bottom:12px; display:flex; align-items:center; gap:8px;">
            <i class="fa-solid fa-circle-notch" style="color:var(--warning);"></i>
            Skills to Learn (Recommended Order)
          </h3>
          <div>
            ${missingHtml || '<p style="color:var(--success); font-size:0.85rem;">You meet all core skills for this role!</p>'}
          </div>
        </div>
      </div>

      <div style="border-top:1px solid var(--border-color); padding-top:24px;">
        <h3 style="font-size:1.1rem; font-weight:700; margin-bottom:12px;">
          <i class="fa-solid fa-folder-open" style="color:var(--primary); margin-right:8px;"></i>
          Recommended Portfolio Projects to Bridge the Gap
        </h3>
        <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:16px;">
          Building and hosting these real-world projects on GitHub will prove your hands-on competencies to interviewers.
        </p>
        <div class="grid grid-cols-1 gap-2">
          ${projectsHtml}
        </div>
      </div>

      <div style="margin-top:24px; text-align:center;">
        <a href="/pages/roadmap.html?role_id=${data.target_role_id}" class="btn btn-primary btn-lg">
          <i class="fa-solid fa-route"></i> Generate My 30 / 60 / 90 Day Preparation Plan
        </a>
      </div>
    </div>
  `;
}
