/**
 * CareerPath - Career Explorer Controller
 * Implements Section 9: In-Depth Career Role Discovery & Compatibility
 */

const { getMemoryStore } = require('../config/database');
const { calculateMatch } = require('../services/matchingService');
const { getProjectSuggestions } = require('../services/skillGapService');

/**
 * Get career roles list with search and filtering
 */
async function getCareers(req, res, next) {
  try {
    const store = getMemoryStore();
    let careers = store.job_roles || [];
    const { category, industry_id, search } = req.query;

    if (category) {
      careers = careers.filter(c => c.category && c.category.toLowerCase() === category.toLowerCase());
    }

    if (industry_id) {
      const indId = parseInt(industry_id, 10);
      careers = careers.filter(c => c.industry_id === indId);
    }

    if (search) {
      const term = search.toLowerCase();
      careers = careers.filter(c =>
        c.title.toLowerCase().includes(term) ||
        (c.overview && c.overview.toLowerCase().includes(term)) ||
        (c.category && c.category.toLowerCase().includes(term))
      );
    }

    // Attach industry name
    const enriched = careers.map(c => {
      const ind = (store.industries || []).find(i => i.id === c.industry_id);
      return {
        ...c,
        industry_name: ind ? ind.name : 'Cross-Industry'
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
 * Get comprehensive career role detail
 */
async function getCareerById(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const store = getMemoryStore();

    const role = (store.job_roles || []).find(r => r.id === id);
    if (!role) {
      return res.status(404).json({ success: false, message: 'Career role not found.' });
    }

    // Industry
    const industry = (store.industries || []).find(i => i.id === role.industry_id);

    // Required Skills
    const roleSkills = (store.role_skills || []).filter(rs => rs.job_role_id === id);
    const skillDetails = roleSkills.map(rs => {
      const sk = (store.skills || []).find(s => s.id === rs.skill_id);
      return {
        ...(sk || {}),
        is_mandatory: rs.is_mandatory,
        priority_level: rs.priority_level,
        learning_order: rs.learning_order
      };
    });

    // Partition skills
    const technicalSkills = skillDetails.filter(s => s.category !== 'Soft Skill' && s.category !== 'Aptitude');
    const softSkills = skillDetails.filter(s => s.category === 'Soft Skill');
    const aptitudeSkills = skillDetails.filter(s => s.category === 'Aptitude');

    // Accepting Qualifications & Specializations
    const qualMappings = (store.qualification_job_roles || []).filter(m => m.job_role_id === id);
    const acceptedQualifications = qualMappings.map(m => {
      const qual = (store.qualifications || []).find(q => q.id === m.qualification_id);
      const spec = (store.specializations || []).find(s => s.id === m.specialization_id);
      return {
        qualification_name: qual ? qual.name : 'Engineering',
        specialization_name: spec ? spec.name : 'All Streams',
        suitability_level: m.suitability_level,
        notes: m.notes
      };
    });

    // Companies hiring for this role
    const companies = (store.companies || []).filter(c => c.industry_id === role.industry_id).slice(0, 6);

    // Live Jobs for this role
    const jobs = (store.jobs || []).filter(j => j.job_role_id === id && j.status === 'ACTIVE').slice(0, 6);

    // Certifications
    const roleCerts = (store.role_certifications || []).filter(rc => rc.job_role_id === id);
    const certifications = (store.certifications || []).filter(cert =>
      roleCerts.some(rc => rc.certification_id === cert.id) || cert.skill_id === (technicalSkills[0] ? technicalSkills[0].id : null)
    ).slice(0, 4);

    // Portfolio project suggestions
    const portfolioProjects = getProjectSuggestions(id);

    // Related careers
    const relatedCareers = (store.job_roles || [])
      .filter(r => r.id !== id && (r.industry_id === role.industry_id || r.category === role.category))
      .slice(0, 4);

    // Compatibility calculation (if authenticated or query parameters provided)
    let compatibility = null;
    if (req.user || req.query.qualification_id) {
      const userProfile = {
        qualification_id: req.user ? req.user.current_qualification_id : parseInt(req.query.qualification_id, 10),
        specialization_id: req.user ? req.user.current_specialization_id : parseInt(req.query.specialization_id, 10),
        skills: req.user ? [1, 3, 5] : [1, 3], // Demo skills
        experience_level: req.user ? req.user.experience_level : 'Fresher',
        location: req.user ? req.user.location : 'Bengaluru'
      };
      compatibility = calculateMatch(userProfile, {
        qualification_id: qualMappings[0] ? qualMappings[0].qualification_id : 1,
        specialization_id: qualMappings[0] ? qualMappings[0].specialization_id : 1,
        required_skills: skillDetails.map(s => s.id),
        experience_required: 'Fresher'
      });
    }

    res.json({
      success: true,
      data: {
        ...role,
        industry,
        skills: {
          all: skillDetails,
          technical: technicalSkills,
          soft: softSkills,
          aptitude: aptitudeSkills
        },
        accepted_qualifications: acceptedQualifications,
        companies,
        jobs,
        certifications,
        portfolio_projects: portfolioProjects,
        related_careers: relatedCareers,
        compatibility,
        resume_tips: [
          'Highlight concrete project results and measurable metrics (e.g. reduced load time by 30%, handled 500+ records).',
          'Feature your GitHub portfolio, live project links, and relevant certifications at the top.',
          'Align skills section with exact keywords required by ATS systems for this role.',
          'Emphasize problem-solving abilities, core coursework, and hackathon/internship deliverables.'
        ]
      }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getCareers,
  getCareerById
};
