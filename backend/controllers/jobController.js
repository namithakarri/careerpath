/**
 * CareerPath - Job Portal Controller
 * Implements Section 11 (Job Portal), Section 12 (Job Detail),
 * Section 13 ("How to Crack This Job" Dashboard), Section 50 (Job Expiry) & Section 51 (Saved Jobs)
 */

const { getMemoryStore } = require('../config/database');
const { calculateMatch } = require('../services/matchingService');

/**
 * Get jobs list with extensive filtering & matching
 */
async function getJobs(req, res, next) {
  try {
    const store = getMemoryStore();
    let jobs = store.jobs || [];

    // Filter out expired jobs (Section 50)
    const today = new Date().toISOString().split('T')[0];
    jobs = jobs.filter(j => j.status === 'ACTIVE' && (!j.deadline || j.deadline >= today));

    const {
      search,
      qualification_id,
      industry_id,
      company_id,
      job_type,
      sector,
      workplace_type,
      location,
      fresher_only
    } = req.query;

    if (search) {
      const term = search.toLowerCase();
      jobs = jobs.filter(j =>
        j.title.toLowerCase().includes(term) ||
        j.location.toLowerCase().includes(term) ||
        j.description.toLowerCase().includes(term)
      );
    }

    if (industry_id) {
      const indId = parseInt(industry_id, 10);
      jobs = jobs.filter(j => j.industry_id === indId);
    }

    if (company_id) {
      const cId = parseInt(company_id, 10);
      jobs = jobs.filter(j => j.company_id === cId);
    }

    if (job_type) {
      jobs = jobs.filter(j => j.job_type && j.job_type.toLowerCase() === job_type.toLowerCase());
    }

    if (sector) {
      jobs = jobs.filter(j => j.sector && j.sector.toLowerCase().includes(sector.toLowerCase()));
    }

    if (workplace_type) {
      jobs = jobs.filter(j => j.workplace_type && j.workplace_type.toLowerCase() === workplace_type.toLowerCase());
    }

    if (location) {
      const locTerm = location.toLowerCase();
      jobs = jobs.filter(j => j.location.toLowerCase().includes(locTerm));
    }

    if (fresher_only === 'true' || fresher_only === '1') {
      jobs = jobs.filter(j => j.is_fresher_friendly === 1);
    }

    // Enrich jobs with company name, logo, skills, and match score
    const userProfile = req.user ? {
      qualification_id: req.user.current_qualification_id || 1,
      specialization_id: req.user.current_specialization_id || 1,
      skills: [1, 3, 5],
      experience_level: req.user.experience_level || 'Fresher',
      location: req.user.location || ''
    } : null;

    const enriched = jobs.map(j => {
      const company = (store.companies || []).find(c => c.id === j.company_id);
      const jobSkillMappings = (store.job_skills || []).filter(js => js.job_id === j.id);
      const skillIds = jobSkillMappings.map(js => js.skill_id);
      const skillList = (store.skills || []).filter(s => skillIds.includes(s.id)).slice(0, 5);

      let matchData = null;
      if (userProfile) {
        matchData = calculateMatch(userProfile, {
          qualification_id: 1,
          specialization_id: 1,
          required_skills: skillIds,
          experience_required: j.experience_required,
          location: j.location,
          workplace_type: j.workplace_type
        });
      }

      return {
        ...j,
        company_name: company ? company.name : 'Enterprise Partner',
        company_logo: company ? company.logo_url : '',
        company_type: company ? company.company_type : 'Private',
        skills: skillList,
        match: matchData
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
 * Get single job detail
 */
async function getJobById(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const store = getMemoryStore();

    const job = (store.jobs || []).find(j => j.id === id);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job opening not found.' });
    }

    const company = (store.companies || []).find(c => c.id === job.company_id);
    const jobSkillMappings = (store.job_skills || []).filter(js => js.job_id === id);
    const skillIds = jobSkillMappings.map(js => js.skill_id);
    const skills = (store.skills || []).filter(s => skillIds.includes(s.id));

    // Calculate match if user is logged in
    let match = null;
    if (req.user) {
      match = calculateMatch(req.user, {
        qualification_id: 1,
        specialization_id: 1,
        required_skills: skillIds,
        experience_required: job.experience_required,
        location: job.location,
        workplace_type: job.workplace_type
      });
    }

    // Check if saved
    let isSaved = false;
    if (req.user) {
      isSaved = (store.saved_jobs || []).some(s => s.user_id === req.user.id && s.job_id === id);
    }

    res.json({
      success: true,
      data: {
        ...job,
        company,
        skills,
        match,
        is_saved: isSaved,
        verification_disclaimer: 'DEMO DATA – Replace with verified information before production use. Please verify deadlines with the official portal.'
      }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Get "How to Crack This Job" 4-Round Preparation Dashboard (Section 13)
 */
async function getJobPreparation(req, res, next) {
  try {
    const jobId = parseInt(req.params.id, 10);
    const store = getMemoryStore();

    const job = (store.jobs || []).find(j => j.id === jobId);
    const roleId = job ? job.job_role_id : 1;

    // Get preparation guides for this role
    let guides = (store.preparation_guides || []).filter(g => g.job_role_id === roleId);
    if (guides.length === 0) {
      guides = (store.preparation_guides || []).filter(g => g.job_role_id === 1);
    }

    // Sample interview questions for this role
    const questions = (store.interview_questions || []).filter(q => q.job_role_id === roleId).slice(0, 8);

    res.json({
      success: true,
      data: {
        job_id: jobId,
        job_title: job ? job.title : 'Software Developer',
        role_id: roleId,
        rounds: guides,
        recommended_questions: questions,
        checklist: [
          { task: 'Master fundamental quantitative aptitude topics (Percentages, Time & Work)', completed: true },
          { task: 'Solve top 50 coding problems on Arrays, Strings, and Two Pointers', completed: false },
          { task: 'Revise Core OOP concepts, ACID properties, and SQL JOINs', completed: false },
          { task: 'Draft structured STAR responses for 5 common HR behavioral questions', completed: false },
          { task: 'Complete 1 full-length simulated mock interview test', completed: false }
        ],
        prep_progress_percentage: 20
      }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Save job to bookmarks
 */
async function saveJob(req, res, next) {
  try {
    const jobId = parseInt(req.params.id, 10);
    const userId = req.user.id;
    const store = getMemoryStore();

    store.saved_jobs = store.saved_jobs || [];
    const exists = store.saved_jobs.find(s => s.user_id === userId && s.job_id === jobId);
    if (!exists) {
      store.saved_jobs.push({
        user_id: userId,
        job_id: jobId,
        notes: req.body.notes || 'Saved from job search',
        created_at: new Date().toISOString()
      });
    }

    res.json({ success: true, message: 'Job saved successfully.' });
  } catch (err) {
    next(err);
  }
}

/**
 * Remove job from bookmarks
 */
async function unsaveJob(req, res, next) {
  try {
    const jobId = parseInt(req.params.id, 10);
    const userId = req.user.id;
    const store = getMemoryStore();

    store.saved_jobs = (store.saved_jobs || []).filter(s => !(s.user_id === userId && s.job_id === jobId));
    res.json({ success: true, message: 'Job removed from saved list.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getJobs,
  getJobById,
  getJobPreparation,
  saveJob,
  unsaveJob
};
