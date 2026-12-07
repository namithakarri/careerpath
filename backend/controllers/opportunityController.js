/**
 * CareerPath - Opportunities, Resources & Interview Preparation Controller
 * Implements Section 21 (Internships), Section 22 (Govt Exams), Section 23 (Scholarships),
 * Section 24 (Certifications), Section 25 (Learning Resources), Section 26 (Mock Interviews)
 * and Section 27 (Interview Question Bank)
 */

const { getMemoryStore } = require('../config/database');

/**
 * Get internships list with filters
 */
async function getInternships(req, res, next) {
  try {
    const store = getMemoryStore();
    let internships = store.internships || [];
    const { work_mode, search, paid_only } = req.query;

    if (work_mode) {
      internships = internships.filter(i => i.work_mode && i.work_mode.toLowerCase() === work_mode.toLowerCase());
    }

    if (paid_only === 'true' || paid_only === '1') {
      internships = internships.filter(i => i.is_paid === 1);
    }

    if (search) {
      const term = search.toLowerCase();
      internships = internships.filter(i =>
        i.title.toLowerCase().includes(term) ||
        i.location.toLowerCase().includes(term) ||
        (i.skills_required && i.skills_required.toLowerCase().includes(term))
      );
    }

    const enriched = internships.map(item => {
      const company = (store.companies || []).find(c => c.id === item.company_id);
      return {
        ...item,
        company_name: company ? company.name : 'Partner Organization',
        company_logo: company ? company.logo_url : ''
      };
    });

    res.json({
      success: true,
      count: enriched.length,
      data: enriched
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Get Scholarships list
 */
async function getScholarships(req, res, next) {
  try {
    const store = getMemoryStore();
    let scholarships = store.scholarships || [];
    const { category, search } = req.query;

    if (category) {
      scholarships = scholarships.filter(s => s.category && s.category.toLowerCase().includes(category.toLowerCase()));
    }

    if (search) {
      const term = search.toLowerCase();
      scholarships = scholarships.filter(s =>
        s.title.toLowerCase().includes(term) ||
        s.provider_organization.toLowerCase().includes(term) ||
        (s.eligibility_criteria && s.eligibility_criteria.toLowerCase().includes(term))
      );
    }

    res.json({
      success: true,
      count: scholarships.length,
      data: scholarships
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Get Government Opportunities (Section 22)
 */
async function getGovtOpportunities(req, res, next) {
  try {
    const store = getMemoryStore();
    let opportunities = store.government_opportunities || [];
    const { category, search } = req.query;

    if (category) {
      opportunities = opportunities.filter(o => o.category && o.category.toLowerCase().includes(category.toLowerCase()));
    }

    if (search) {
      const term = search.toLowerCase();
      opportunities = opportunities.filter(o =>
        o.exam_title.toLowerCase().includes(term) ||
        o.organization.toLowerCase().includes(term) ||
        o.eligible_qualifications.toLowerCase().includes(term)
      );
    }

    res.json({
      success: true,
      count: opportunities.length,
      data: opportunities
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Get Certifications list (Section 24)
 */
async function getCertifications(req, res, next) {
  try {
    const store = getMemoryStore();
    let certs = store.certifications || [];
    const { provider, search } = req.query;

    if (provider) {
      certs = certs.filter(c => c.provider.toLowerCase().includes(provider.toLowerCase()));
    }

    if (search) {
      const term = search.toLowerCase();
      certs = certs.filter(c =>
        c.title.toLowerCase().includes(term) ||
        c.provider.toLowerCase().includes(term) ||
        (c.description && c.description.toLowerCase().includes(term))
      );
    }

    res.json({
      success: true,
      count: certs.length,
      data: certs
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Get Learning Resources Hub (Section 25)
 */
async function getLearningResources(req, res, next) {
  try {
    const store = getMemoryStore();
    let resources = store.learning_resources || [];
    const { skill_id, resource_type, free_only, search } = req.query;

    if (skill_id) {
      const sId = parseInt(skill_id, 10);
      resources = resources.filter(r => r.skill_id === sId);
    }

    if (resource_type) {
      resources = resources.filter(r => r.resource_type && r.resource_type.toLowerCase() === resource_type.toLowerCase());
    }

    if (free_only === 'true' || free_only === '1') {
      resources = resources.filter(r => r.is_free === 1);
    }

    if (search) {
      const term = search.toLowerCase();
      resources = resources.filter(r =>
        r.title.toLowerCase().includes(term) ||
        (r.provider && r.provider.toLowerCase().includes(term))
      );
    }

    res.json({
      success: true,
      count: resources.length,
      data: resources
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Get Interview Question Bank (Section 27)
 */
async function getInterviewQuestions(req, res, next) {
  try {
    const store = getMemoryStore();
    let questions = store.interview_questions || [];
    const { round_type, difficulty, role_id, search } = req.query;

    if (round_type) {
      questions = questions.filter(q => q.round_type && q.round_type.toLowerCase() === round_type.toLowerCase());
    }

    if (difficulty) {
      questions = questions.filter(q => q.difficulty && q.difficulty.toLowerCase() === difficulty.toLowerCase());
    }

    if (role_id) {
      const rId = parseInt(role_id, 10);
      questions = questions.filter(q => q.job_role_id === rId);
    }

    if (search) {
      const term = search.toLowerCase();
      questions = questions.filter(q =>
        q.question.toLowerCase().includes(term) ||
        (q.topic && q.topic.toLowerCase().includes(term)) ||
        (q.explanation && q.explanation.toLowerCase().includes(term))
      );
    }

    res.json({
      success: true,
      count: questions.length,
      data: questions
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Mock Interview System (Section 26)
 * Rule-based answer evaluation with structured feedback & score
 */
async function submitMockInterviewAnswer(req, res, next) {
  try {
    const { question_id, user_answer = '', round_type = 'HR' } = req.body;
    const store = getMemoryStore();

    const q = (store.interview_questions || []).find(item => item.id === parseInt(question_id, 10)) || store.interview_questions[0];

    const answerLength = user_answer.trim().split(/\s+/).filter(Boolean).length;
    let score = 5.0;
    const strengths = [];
    const improvements = [];

    // Rule-based heuristic scoring
    if (answerLength >= 40) {
      score += 2.5;
      strengths.push('Comprehensive detail and structured articulation.');
    } else if (answerLength >= 20) {
      score += 1.5;
      strengths.push('Clear and direct response to the core question.');
    } else {
      improvements.push('Answer is somewhat brief. Elaborate with concrete examples or the STAR framework (Situation, Task, Action, Result).');
    }

    // Check for action verbs and technical keywords
    const lowerAns = user_answer.toLowerCase();
    const actionWords = ['developed', 'designed', 'analyzed', 'optimized', 'implemented', 'collaborated', 'solved', 'achieved'];
    const matchedActions = actionWords.filter(w => lowerAns.includes(w));
    if (matchedActions.length > 0) {
      score += 1.5;
      strengths.push(`Good use of active professional terminology (${matchedActions.slice(0, 3).join(', ')}).`);
    } else {
      improvements.push('Include proactive action verbs demonstrating your direct contribution.');
    }

    if (lowerAns.includes('because') || lowerAns.includes('therefore') || lowerAns.includes('result')) {
      score += 1.0;
      strengths.push('Logical cause-and-effect reasoning included in response.');
    }

    const finalScore = Math.min(10.0, Math.max(3.0, score)).toFixed(1);

    res.json({
      success: true,
      data: {
        score: parseFloat(finalScore),
        max_score: 10.0,
        feedback: {
          strengths,
          improvements,
          model_sample_answer: q ? q.sample_answer : 'Structure your response clearly with context and outcomes.'
        }
      }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getInternships,
  getScholarships,
  getGovtOpportunities,
  getCertifications,
  getLearningResources,
  getInterviewQuestions,
  submitMockInterviewAnswer
};
