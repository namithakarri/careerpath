/**
 * CareerPath - Career Discovery Quiz Controller
 * Implements Section 20: Career Quiz & Interest Alignment
 */

const { getMemoryStore } = require('../config/database');

/**
 * Get quiz questions and selectable options
 */
async function getQuizQuestions(req, res, next) {
  try {
    const store = getMemoryStore();
    const questions = store.career_quiz_questions || [];

    res.json({
      success: true,
      total_questions: questions.length,
      data: questions
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Submit quiz answers and compute aligned career paths
 */
async function submitQuiz(req, res, next) {
  try {
    const { answers = [] } = req.body; // Array of selected option IDs or question-option pairs
    const store = getMemoryStore();
    const questions = store.career_quiz_questions || [];

    // Accumulate area scores
    const areaScores = {
      'Software Development': 0,
      'Data & Analytics': 0,
      'Hardware & Core Engineering': 0,
      'Healthcare & Life Sciences': 0,
      'Business & Management': 0
    };

    for (const q of questions) {
      for (const opt of q.options) {
        if (answers.includes(opt.id)) {
          const area = opt.aligned_career_area;
          if (areaScores[area] !== undefined) {
            areaScores[area] += opt.weight || 1.0;
          }
        }
      }
    }

    // Default distribution if user skipped or selected few
    const sortedAreas = Object.keys(areaScores)
      .map(area => ({ area, score: areaScores[area] }))
      .sort((a, b) => b.score - a.score);

    // Map top areas to recommended career roles
    const recommendations = sortedAreas.slice(0, 3).map((item, index) => {
      let roleTitle = 'Software Developer';
      let sampleRole = 1;
      let reason = 'High problem solving and coding aptitude alignment.';

      if (item.area === 'Data & Analytics') {
        roleTitle = 'Data Analyst & Business Intelligence';
        sampleRole = 2;
        reason = 'Strong affinity for numerical analysis, statistics, and business insights.';
      } else if (item.area === 'Hardware & Core Engineering') {
        roleTitle = 'Mechanical & Core Engineering Systems';
        sampleRole = 9;
        reason = 'Strong inclination toward physical mechanisms, drafting, and hands-on site operations.';
      } else if (item.area === 'Healthcare & Life Sciences') {
        roleTitle = 'Clinical Research & Pharmacovigilance';
        sampleRole = 25;
        reason = 'High interest in therapeutics, drug safety, and medical workflows.';
      } else if (item.area === 'Business & Management') {
        roleTitle = 'Financial Analysis & Operations Management';
        sampleRole = 27;
        reason = 'Passion for leadership, strategic execution, and client management.';
      }

      return {
        rank: index + 1,
        career_area: item.area,
        top_role_title: roleTitle,
        sample_role_id: sampleRole,
        match_confidence: Math.min(95, 75 + item.score * 5),
        reason
      };
    });

    res.json({
      success: true,
      data: {
        summary: 'Career areas that align with your responses',
        top_recommendations: recommendations,
        disclaimer: 'The CareerPath discovery quiz is designed for exploratory guidance and self-reflection. It is not presented as a definitive psychological assessment or guaranteed career placement.'
      }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getQuizQuestions,
  submitQuiz
};
