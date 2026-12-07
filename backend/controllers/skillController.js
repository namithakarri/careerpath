/**
 * CareerPath - Skill Controller
 * Implements Section 14: Skill Gap Analyzer & Skill Directory
 */

const { getMemoryStore } = require('../config/database');
const { analyzeSkillGap } = require('../services/skillGapService');

/**
 * Get all skills grouped by category
 */
async function getSkills(req, res, next) {
  try {
    const store = getMemoryStore();
    const skills = store.skills || [];

    const categories = {};
    for (const s of skills) {
      const cat = s.category || 'General';
      if (!categories[cat]) categories[cat] = [];
      categories[cat].push(s);
    }

    res.json({
      success: true,
      total_skills: skills.length,
      categories,
      data: skills
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Perform skill gap analysis
 */
async function performSkillGapAnalysis(req, res, next) {
  try {
    const { user_skills = [], target_role_id = 1, target_job_id = null } = req.body;

    const analysis = analyzeSkillGap(user_skills, target_role_id, target_job_id);

    res.json({
      success: true,
      data: analysis
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getSkills,
  performSkillGapAnalysis
};
