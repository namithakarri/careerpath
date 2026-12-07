/**
 * CareerPath - Career Roadmap & 30/60/90 Day Planner Controller
 * Implements Section 16 & Section 17
 */

const { getMemoryStore } = require('../config/database');

/**
 * Get roadmap and structured 30/60/90 day milestones for a role
 */
async function getRoadmapByRoleId(req, res, next) {
  try {
    const roleId = parseInt(req.params.roleId || req.query.role_id || 1, 10);
    const store = getMemoryStore();

    let roadmap = (store.career_roadmaps || []).find(r => r.job_role_id === roleId);
    if (!roadmap) {
      roadmap = store.career_roadmaps[0];
    }

    const steps = (store.roadmap_steps || []).filter(s => s.roadmap_id === roadmap.id);

    // Group steps into 30, 60, and 90 day phases
    const phases = {
      day30_foundation: {
        title: '30-Day Foundation Phase',
        objective: 'Master fundamentals, syntax, algorithmic thinking, and core version control tools.',
        steps: steps.filter(s => s.phase.includes('30-Day'))
      },
      day60_skill_building: {
        title: '60-Day Skill Development Phase',
        objective: 'Design databases, build full-stack/domain projects, and deepen technical expertise.',
        steps: steps.filter(s => s.phase.includes('60-Day'))
      },
      day90_applications: {
        title: '90-Day Placement & Job Applications Phase',
        objective: 'Conduct timed aptitude drills, finalize ATS resume, execute mock interviews, and submit applications.',
        steps: steps.filter(s => s.phase.includes('90-Day'))
      }
    };

    res.json({
      success: true,
      data: {
        ...roadmap,
        phases,
        all_steps: steps,
        completion_percentage: 40 // Default demo completion
      }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getRoadmapByRoleId
};
