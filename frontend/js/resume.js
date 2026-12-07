/**
 * CareerPath - ATS Resume Builder & Job Description Analyzer
 * Implements Section 18 (Resume Builder) & Section 19 (Resume vs JD Analyzer)
 */

document.addEventListener('DOMContentLoaded', () => {
  initResumeBuilder();
  initJdAnalyzerModal();
});

let currentResumeState = {
  full_name: 'Rahul Sharma',
  email: 'student@careerpath.demo',
  phone: '+91 9876543210',
  linkedin_url: 'https://linkedin.com/in/rahulsharma-demo',
  github_portfolio_url: 'https://github.com/rahulsharma-demo',
  professional_summary: 'Aspiring Software Developer with solid foundation in Java, Data Structures, Relational Databases, and RESTful web services. Built full-stack applications with ACID compliance and intuitive UI.',
  education: [
    { degree: 'B.Tech in Computer Science & Engineering', institution: 'National Institute of Technology', year: '2021 - 2025', score: '8.4 CGPA' }
  ],
  skills: 'Java, Python, SQL, React.js, Node.js, Express, Git, GitHub, Docker, Data Structures, OOP, Linux',
  projects: [
    { title: 'CareerPath Web Platform', tech: 'Node.js, Express, MySQL, JavaScript, CSS3', desc: 'Designed career discovery and job preparation platform featuring skill-gap analysis, Kanban tracker, and ATS resume studio.' },
    { title: 'E-Commerce Microservices Engine', tech: 'Java, Spring Boot, MySQL, Docker', desc: 'Engineered backend microservices with JWT authentication, inventory management, and transactional order checkout.' }
  ],
  certifications: 'Programming in Java (NPTEL Elite), Postman API Student Expert, AWS Cloud Practitioner',
  template_name: 'modern'
};

async function initResumeBuilder() {
  const form = document.getElementById('resume-editor-form');
  if (!form) return;

  // Try fetching saved resume from API
  try {
    const res = await window.api.get('/resumes');
    if (res.success && res.data) {
      const data = res.data;
      currentResumeState.full_name = data.full_name || currentResumeState.full_name;
      currentResumeState.email = data.email || currentResumeState.email;
      currentResumeState.phone = data.phone || currentResumeState.phone;
      currentResumeState.professional_summary = data.professional_summary || currentResumeState.professional_summary;
    }
  } catch (e) {
    console.log('Using default resume template state.');
  }

  populateFormInputs();
  renderResumePreview();

  // Two-way binding listeners
  form.querySelectorAll('input, textarea, select').forEach(input => {
    input.addEventListener('input', () => {
      syncFormToState();
      renderResumePreview();
    });
  });

  // Template switch
  const templateSelect = document.getElementById('resume-template-select');
  if (templateSelect) {
    templateSelect.addEventListener('change', (e) => {
      currentResumeState.template_name = e.target.value;
      renderResumePreview();
    });
  }

  // Print / Download PDF
  document.getElementById('print-resume-btn')?.addEventListener('click', () => {
    window.print();
  });

  // Save Resume button
  document.getElementById('save-resume-btn')?.addEventListener('click', async () => {
    syncFormToState();
    try {
      await window.api.post('/resumes', currentResumeState);
      window.showToast('Resume saved successfully!', 'success');
    } catch (e) {
      console.error(e);
    }
  });
}

function populateFormInputs() {
  const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
  setVal('res-name', currentResumeState.full_name);
  setVal('res-email', currentResumeState.email);
  setVal('res-phone', currentResumeState.phone);
  setVal('res-linkedin', currentResumeState.linkedin_url);
  setVal('res-github', currentResumeState.github_portfolio_url);
  setVal('res-summary', currentResumeState.professional_summary);
  setVal('res-skills', currentResumeState.skills);
  setVal('res-certifications', currentResumeState.certifications);
}

function syncFormToState() {
  const getVal = (id) => document.getElementById(id) ? document.getElementById(id).value : '';
  currentResumeState.full_name = getVal('res-name');
  currentResumeState.email = getVal('res-email');
  currentResumeState.phone = getVal('res-phone');
  currentResumeState.linkedin_url = getVal('res-linkedin');
  currentResumeState.github_portfolio_url = getVal('res-github');
  currentResumeState.professional_summary = getVal('res-summary');
  currentResumeState.skills = getVal('res-skills');
  currentResumeState.certifications = getVal('res-certifications');
}

function renderResumePreview() {
  const preview = document.getElementById('resume-live-preview');
  if (!preview) return;

  preview.className = `resume-preview-sheet ${currentResumeState.template_name}`;

  const skillsArray = currentResumeState.skills.split(',').map(s => s.trim()).filter(Boolean);

  preview.innerHTML = `
    <div class="resume-header">
      <div class="resume-name">${currentResumeState.full_name || 'YOUR NAME'}</div>
      <div class="resume-contact">
        ${currentResumeState.email} • ${currentResumeState.phone} • 
        <a href="${currentResumeState.linkedin_url}" target="_blank">LinkedIn</a> • 
        <a href="${currentResumeState.github_portfolio_url}" target="_blank">GitHub</a>
      </div>
    </div>

    <div class="resume-section">
      <div class="resume-section-title">Professional Summary</div>
      <p class="resume-item-desc" style="line-height:1.6;">${currentResumeState.professional_summary}</p>
    </div>

    <div class="resume-section">
      <div class="resume-section-title">Education</div>
      ${(currentResumeState.education || []).map(edu => `
        <div style="margin-bottom:6px;">
          <div class="resume-item-title">
            <span>${edu.degree}</span>
            <span>${edu.year}</span>
          </div>
          <div class="resume-item-desc" style="color:#4a5568;">${edu.institution} | Score: ${edu.score}</div>
        </div>
      `).join('')}
    </div>

    <div class="resume-section">
      <div class="resume-section-title">Technical Skills</div>
      <div class="resume-item-desc" style="line-height:1.6;">
        ${skillsArray.join(' • ')}
      </div>
    </div>

    <div class="resume-section">
      <div class="resume-section-title">Key Engineering Projects</div>
      ${(currentResumeState.projects || []).map(proj => `
        <div style="margin-bottom:10px;">
          <div class="resume-item-title">
            <span><strong>${proj.title}</strong> [${proj.tech}]</span>
          </div>
          <p class="resume-item-desc">${proj.desc}</p>
        </div>
      `).join('')}
    </div>

    <div class="resume-section">
      <div class="resume-section-title">Certifications & Honors</div>
      <div class="resume-item-desc">
        ${currentResumeState.certifications}
      </div>
    </div>
  `;
}

/* Section 19: Resume vs Job Description Analyzer */
function initJdAnalyzerModal() {
  const openBtn = document.getElementById('open-jd-analyzer-btn');
  const modal = document.getElementById('jd-analyzer-modal');
  const closeBtn = document.getElementById('close-jd-analyzer-btn');
  const analyzeBtn = document.getElementById('run-jd-analysis-btn');

  if (!modal) return;

  openBtn?.addEventListener('click', () => {
    // Autofill resume text with current resume details
    const resTextEl = document.getElementById('analyzer-resume-text');
    if (resTextEl && !resTextEl.value) {
      resTextEl.value = `${currentResumeState.full_name}\n${currentResumeState.professional_summary}\nSkills: ${currentResumeState.skills}\nProjects: ${currentResumeState.projects.map(p => p.title + ' ' + p.tech + ' ' + p.desc).join('\n')}`;
    }
    modal.classList.add('active');
  });

  closeBtn?.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  analyzeBtn?.addEventListener('click', async () => {
    const resumeText = document.getElementById('analyzer-resume-text').value;
    const jdText = document.getElementById('analyzer-jd-text').value;
    const resultsContainer = document.getElementById('jd-results-container');

    if (!resumeText.trim() || !jdText.trim()) {
      window.showToast('Please paste both resume and job description text.', 'warning');
      return;
    }

    resultsContainer.innerHTML = '<div style="text-align:center; padding:20px;"><i class="fa-solid fa-spinner fa-spin"></i> Comparing keywords and calculating ATS match...</div>';

    try {
      const res = await window.api.post('/resumes/analyze-jd', {
        resume_text: resumeText,
        job_description: jdText
      });

      if (res.success) {
        renderJdAnalysisResults(res.data, resultsContainer);
      }
    } catch (e) {
      resultsContainer.innerHTML = '<div style="color:var(--danger); padding:20px;">Analysis failed. Please try again.</div>';
    }
  });
}

function renderJdAnalysisResults(data, container) {
  const matchColor = data.match_score >= 70 ? 'var(--success)' : 'var(--warning)';

  const matchingPills = data.matching_skills.map(s => `
    <span class="badge badge-success" style="font-size:0.85rem; padding:4px 10px;">
      <i class="fa-solid fa-check"></i> ${s}
    </span>
  `).join('');

  const missingPills = data.missing_skills.map(s => `
    <span class="badge badge-danger" style="font-size:0.85rem; padding:4px 10px;">
      <i class="fa-solid fa-xmark"></i> ${s}
    </span>
  `).join('');

  const suggestionsList = data.suggestions.map(s => `<li>${s}</li>`).join('');

  container.innerHTML = `
    <div style="background:var(--bg-alt); padding:20px; border-radius:var(--radius-md); margin-top:20px;">
      <div class="flex items-center justify-between" style="margin-bottom:16px;">
        <h3 style="font-size:1.2rem; font-weight:800;">ATS Keyword Match Score</h3>
        <div style="font-size:1.8rem; font-weight:900; color:${matchColor};">${data.match_score}%</div>
      </div>

      <div style="margin-bottom:16px;">
        <h4 style="font-size:0.9rem; font-weight:700; color:var(--success); margin-bottom:8px;">
          Matching Skills Detected (${data.matching_skills.length})
        </h4>
        <div class="flex flex-wrap gap-2">
          ${matchingPills || '<span style="color:var(--text-muted); font-size:0.85rem;">None</span>'}
        </div>
      </div>

      <div style="margin-bottom:16px;">
        <h4 style="font-size:0.9rem; font-weight:700; color:var(--danger); margin-bottom:8px;">
          Missing Keywords in Resume (${data.missing_skills.length})
        </h4>
        <div class="flex flex-wrap gap-2">
          ${missingPills || '<span style="color:var(--success); font-size:0.85rem;">No missing required keywords!</span>'}
        </div>
      </div>

      <div style="border-top:1px solid var(--border-color); padding-top:12px;">
        <h4 style="font-size:0.9rem; font-weight:700; margin-bottom:6px;">Suggestions:</h4>
        <ul style="font-size:0.85rem; color:var(--text-muted); padding-left:20px; line-height:1.6;">
          ${suggestionsList}
        </ul>
      </div>

      <p style="margin-top:14px; font-size:0.75rem; color:var(--text-muted);">
        <i class="fa-solid fa-info-circle"></i> ${data.disclaimer}
      </p>
    </div>
  `;
}
