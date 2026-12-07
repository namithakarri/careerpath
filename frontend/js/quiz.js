/**
 * CareerPath - Career Discovery Quiz UI Logic
 * Implements Section 20: Interactive Career Quiz & Interest Alignment
 */

document.addEventListener('DOMContentLoaded', () => {
  initCareerQuiz();
});

let quizQuestions = [];
let userSelections = {};

async function initCareerQuiz() {
  const container = document.getElementById('quiz-questions-container');
  const submitBtn = document.getElementById('submit-quiz-btn');
  const resultsCard = document.getElementById('quiz-results-card');

  if (!container) return;

  container.innerHTML = '<div style="text-align:center; padding:40px;"><i class="fa-solid fa-spinner fa-spin fa-2x"></i> Loading discovery quiz...</div>';

  try {
    const res = await window.api.get('/quiz/questions');
    if (!res.success) throw new Error('Failed to load quiz');

    quizQuestions = res.data;
    renderQuizQuestions(quizQuestions, container);

    submitBtn?.addEventListener('click', async () => {
      const selectedOptionIds = Object.values(userSelections);
      if (selectedOptionIds.length < 2) {
        window.showToast('Please answer at least 2 questions to evaluate alignment.', 'warning');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Calculating Aligned Career Areas...';

      try {
        const resultRes = await window.api.post('/quiz/submit', {
          answers: selectedOptionIds
        });

        if (resultRes.success) {
          renderQuizResults(resultRes.data, resultsCard);
          resultsCard.scrollIntoView({ behavior: 'smooth' });
        }
      } catch (err) {
        console.error(err);
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Recalculate Career Alignment';
      }
    });
  } catch (err) {
    container.innerHTML = '<div style="color:var(--danger); text-align:center; padding:40px;">Failed to load quiz questions.</div>';
  }
}

function renderQuizQuestions(questions, container) {
  container.innerHTML = questions.map((q, qIndex) => `
    <div class="card" style="margin-bottom:20px;">
      <div class="flex items-center gap-2" style="margin-bottom:10px;">
        <span class="badge badge-primary">Question ${qIndex + 1} of ${questions.length}</span>
        <span style="font-size:0.8rem; color:var(--text-muted);">${q.question_category}</span>
      </div>
      <h3 style="font-size:1.15rem; font-weight:700; margin-bottom:16px;">${q.question_text}</h3>

      <div class="grid grid-cols-1 gap-3">
        ${q.options.map(opt => `
          <label class="quiz-option-label" data-qid="${q.id}" data-optid="${opt.id}" 
                 style="background:var(--bg-alt); padding:12px 16px; border:2px solid transparent; border-radius:var(--radius-md); cursor:pointer; display:flex; align-items:center; gap:12px; transition:var(--transition);">
            <input type="radio" name="question_${q.id}" value="${opt.id}" style="accent-color:var(--primary);">
            <span style="font-size:0.92rem; font-weight:600; color:var(--text-main);">${opt.option_text}</span>
          </label>
        `).join('')}
      </div>
    </div>
  `).join('');

  // Handle radio selection styling
  document.querySelectorAll('input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      const qid = radio.name.replace('question_', '');
      userSelections[qid] = parseInt(radio.value, 10);

      // Highlight selected label
      const labels = document.querySelectorAll(`.quiz-option-label[data-qid="${qid}"]`);
      labels.forEach(l => {
        l.style.borderColor = 'transparent';
        l.style.backgroundColor = 'var(--bg-alt)';
      });

      const selectedLabel = radio.closest('.quiz-option-label');
      if (selectedLabel) {
        selectedLabel.style.borderColor = 'var(--primary)';
        selectedLabel.style.backgroundColor = 'var(--primary-light)';
      }
    });
  });
}

function renderQuizResults(data, container) {
  container.style.display = 'block';

  const recommendationsHtml = (data.top_recommendations || []).map(r => `
    <div style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:20px; margin-bottom:14px;">
      <div class="flex items-center justify-between flex-wrap gap-2" style="margin-bottom:8px;">
        <div class="flex items-center gap-3">
          <span style="width:32px; height:32px; border-radius:50%; background:var(--primary-light); color:var(--primary); display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.9rem;">
            #${r.rank}
          </span>
          <h4 style="font-size:1.2rem; font-weight:800; color:var(--text-main);">${r.career_area}</h4>
        </div>
        <span class="match-pill">${r.match_confidence}% Alignment</span>
      </div>

      <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:12px;">${r.reason}</p>
      
      <div class="flex items-center justify-between" style="border-top:1px solid var(--border-color); padding-top:10px;">
        <span style="font-size:0.84rem; color:var(--text-muted);">
          Key Representative Role: <strong>${r.top_role_title}</strong>
        </span>
        <a href="/pages/career-details.html?id=${r.sample_role_id}" class="btn btn-outline-primary btn-sm">
          Explore This Career Path <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="card" style="border-top:4px solid var(--primary);">
      <h2 style="font-size:1.6rem; font-weight:800; margin-bottom:8px;">
        <i class="fa-solid fa-compass" style="color:var(--primary);"></i> ${data.summary}
      </h2>
      <p style="color:var(--text-muted); font-size:0.92rem; margin-bottom:20px;">
        Based on your declared problem solving tendencies and preferred work environments:
      </p>

      <div>
        ${recommendationsHtml}
      </div>

      <div style="font-size:0.75rem; color:var(--text-muted); border-top:1px solid var(--border-color); padding-top:14px; margin-top:16px;">
        <i class="fa-solid fa-circle-info"></i> ${data.disclaimer}
      </div>
    </div>
  `;
}
