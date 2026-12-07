/**
 * CareerPath - Company Directory Controller
 * Implements Section 10: Company Directory & Verification
 */

const { getMemoryStore } = require('../config/database');

/**
 * Get company directory with filters
 */
async function getCompanies(req, res, next) {
  try {
    const store = getMemoryStore();
    let companies = store.companies || [];
    const { industry_id, company_type, search } = req.query;

    if (industry_id) {
      const indId = parseInt(industry_id, 10);
      companies = companies.filter(c => c.industry_id === indId);
    }

    if (company_type) {
      companies = companies.filter(c => c.company_type && c.company_type.toLowerCase() === company_type.toLowerCase());
    }

    if (search) {
      const term = search.toLowerCase();
      companies = companies.filter(c =>
        c.name.toLowerCase().includes(term) ||
        (c.headquarters && c.headquarters.toLowerCase().includes(term)) ||
        (c.about && c.about.toLowerCase().includes(term))
      );
    }

    const enriched = companies.map(c => {
      const ind = (store.industries || []).find(i => i.id === c.industry_id);
      const openJobs = (store.jobs || []).filter(j => j.company_id === c.id && j.status === 'ACTIVE').length;
      return {
        ...c,
        industry_name: ind ? ind.name : 'Enterprise',
        open_jobs_count: openJobs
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
 * Get detailed company profile with open jobs and hiring stages
 */
async function getCompanyById(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const store = getMemoryStore();

    const company = (store.companies || []).find(c => c.id === id);
    if (!company) {
      return res.status(404).json({ success: false, message: 'Company not found.' });
    }

    const industry = (store.industries || []).find(i => i.id === company.industry_id);
    const jobs = (store.jobs || []).filter(j => j.company_id === id && j.status === 'ACTIVE');
    const internships = (store.internships || []).filter(item => item.company_id === id && item.status === 'ACTIVE');

    // Standardized hiring stages
    const hiringStages = [
      { step: 1, name: 'Online Application & Resume Screening', description: 'Review of academic qualifications, project portfolio, and required skills.' },
      { step: 2, name: 'Aptitude & Technical Assessment', description: 'Timed test on quantitative aptitude, logical reasoning, and core domain/coding.' },
      { step: 3, name: 'Technical Interview', description: 'In-depth discussion on projects, data structures/core engineering, and problem solving.' },
      { step: 4, name: 'Managerial / HR Round', description: 'Cultural alignment, communication, career aspirations, and compensation briefing.' },
      { step: 5, name: 'Offer Rollout & Onboarding', description: 'Formal letter of intent, background verification, and joining schedule.' }
    ];

    res.json({
      success: true,
      data: {
        ...company,
        industry,
        open_jobs: jobs,
        internships,
        hiring_stages: hiringStages,
        verification_disclaimer: 'DEMO DATA – Replace with verified information before production use. Hiring criteria and dates subject to official company notifications.'
      }
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getCompanies,
  getCompanyById
};
