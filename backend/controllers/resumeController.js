/**
 * CareerPath - Resume Builder & Resume vs Job Description Analyzer Controller
 * Implements Section 18 (Resume Builder) & Section 19 (Resume vs JD Analyzer)
 */

const { getMemoryStore } = require('../config/database');

/**
 * Get resume for authenticated user
 */
async function getResume(req, res, next) {
  try {
    const userId = req.user ? req.user.id : 1;
    const store = getMemoryStore();

    const resume = (store.resumes || []).find(r => r.user_id === userId) || store.resumes[0];

    res.json({
      success: true,
      data: resume
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Save or update resume
 */
async function saveResume(req, res, next) {
  try {
    const userId = req.user ? req.user.id : 1;
    const store = getMemoryStore();
    store.resumes = store.resumes || [];

    const resumeData = req.body;
    let existingIndex = store.resumes.findIndex(r => r.user_id === userId);

    if (existingIndex >= 0) {
      store.resumes[existingIndex] = {
        ...store.resumes[existingIndex],
        ...resumeData,
        updated_at: new Date().toISOString()
      };
    } else {
      const newResume = {
        id: (store.resumes.length ? Math.max(...store.resumes.map(r => r.id)) : 0) + 1,
        user_id: userId,
        ...resumeData,
        created_at: new Date().toISOString()
      };
      store.resumes.push(newResume);
      existingIndex = store.resumes.length - 1;
    }

    res.json({
      success: true,
      message: 'Resume saved successfully.',
      data: store.resumes[existingIndex]
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Compare Resume against Job Description (Section 19: ATS Analyzer)
 */
async function analyzeResumeVsJob(req, res, next) {
  try {
    const { resume_text = '', job_description = '' } = req.body;

    if (!resume_text.trim() || !job_description.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Both resume text and job description content are required for comparison.'
      });
    }

    const store = getMemoryStore();
    const allSkills = (store.skills || []).map(s => s.name);

    // Extract keywords and skills present in JD
    const jdLower = job_description.toLowerCase();
    const resumeLower = resume_text.toLowerCase();

    const jdSkills = allSkills.filter(skill => {
      const re = new RegExp('\\b' + skill.toLowerCase() + '\\b', 'i');
      return re.test(jdLower);
    });

    // If JD is custom or didn't match pre-defined skills, extract technical tokens
    const commonTechTokens = ['java', 'python', 'sql', 'react', 'node', 'javascript', 'html', 'css', 'git', 'aws', 'docker', 'c++', 'dsa', 'rest api', 'mysql', 'agile', 'linux', 'excel', 'power bi', 'autocad', 'solidworks', 'gcp'];
    const detectedJdTokens = [...new Set([...jdSkills.map(s => s.toLowerCase()), ...commonTechTokens.filter(t => jdLower.includes(t))])];

    const matchingSkills = [];
    const missingSkills = [];

    for (const token of detectedJdTokens) {
      if (resumeLower.includes(token)) {
        matchingSkills.push(token.toUpperCase());
      } else {
        missingSkills.push(token.toUpperCase());
      }
    }

    const totalDetected = matchingSkills.length + missingSkills.length;
    const matchPercentage = totalDetected > 0 ? Math.round((matchingSkills.length / totalDetected) * 100) : 70;

    // ATS suggestions
    const suggestions = [];
    if (missingSkills.length > 0) {
      suggestions.push(`Consider incorporating verified experience with: ${missingSkills.slice(0, 5).join(', ')} if you have practical familiarity with them.`);
    }
    if (!resumeLower.includes('achieved') && !resumeLower.includes('improved') && !resumeLower.includes('developed')) {
      suggestions.push('Use strong action verbs like "Spearheaded", "Engineered", "Optimized", or "Delivered" at the start of each bullet point.');
    }
    if (!/\d+[%kK]|\d+\+/.test(resume_text)) {
      suggestions.push('Quantify your achievements with numbers (e.g. "Improved query performance by 40%", "Built app serving 500+ users").');
    }

    res.json({
      success: true,
      data: {
        match_score: matchPercentage,
        matching_skills: matchingSkills,
        missing_skills: missingSkills,
        suggestions,
        disclaimer: 'ATS comparison identifies keyword overlap. Incorporate missing keywords only when you genuinely possess the skills or experience.'
      }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getResume,
  saveResume,
  analyzeResumeVsJob
};
