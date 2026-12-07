const express = require('express');
const router = express.Router();
const { getMemoryStore } = require('../config/database');
const { sanitizeSearchQuery } = require('../middleware/validation');

/**
 * Universal Global Search across all platform entities (Section 7)
 */
router.get('/', sanitizeSearchQuery, (req, res, next) => {
  try {
    const rawQuery = (req.query.q || '').trim();
    if (!rawQuery) {
      return res.json({
        success: true,
        query: '',
        total_results: 0,
        results: {
          jobs: [],
          careers: [],
          companies: [],
          qualifications: [],
          skills: [],
          certifications: [],
          internships: [],
          scholarships: [],
          government_exams: []
        }
      });
    }

    const q = rawQuery.toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);
    const store = getMemoryStore();

    // 1. Search Jobs
    const matchingJobs = (store.jobs || []).filter(j => {
      const text = `${j.title} ${j.description} ${j.location} ${j.experience_required} ${j.sector}`.toLowerCase();
      return tokens.some(t => text.includes(t)) || text.includes(q);
    }).slice(0, 8).map(j => {
      const comp = (store.companies || []).find(c => c.id === j.company_id);
      return {
        ...j,
        company_name: comp ? comp.name : 'Enterprise Partner',
        company_logo: comp ? comp.logo_url : ''
      };
    });

    // 2. Search Career Roles
    const matchingCareers = (store.job_roles || []).filter(r => {
      const text = `${r.title} ${r.overview} ${r.category}`.toLowerCase();
      return tokens.some(t => text.includes(t)) || text.includes(q);
    }).slice(0, 6);

    // 3. Search Companies
    const matchingCompanies = (store.companies || []).filter(c => {
      const text = `${c.name} ${c.about} ${c.headquarters} ${c.company_type}`.toLowerCase();
      return tokens.some(t => text.includes(t)) || text.includes(q);
    }).slice(0, 6);

    // 4. Search Qualifications
    const matchingQualifications = (store.qualifications || []).filter(ql => {
      const text = `${ql.name} ${ql.category} ${ql.short_code} ${ql.description}`.toLowerCase();
      return tokens.some(t => text.includes(t)) || text.includes(q);
    }).slice(0, 4);

    // 5. Search Skills
    const matchingSkills = (store.skills || []).filter(s => {
      const text = `${s.name} ${s.category}`.toLowerCase();
      return tokens.some(t => text.includes(t)) || text.includes(q);
    }).slice(0, 10);

    // 6. Search Certifications
    const matchingCertifications = (store.certifications || []).filter(cert => {
      const text = `${cert.title} ${cert.provider} ${cert.description}`.toLowerCase();
      return tokens.some(t => text.includes(t)) || text.includes(q);
    }).slice(0, 5);

    // 7. Search Internships
    const matchingInternships = (store.internships || []).filter(intern => {
      const text = `${intern.title} ${intern.location} ${intern.skills_required}`.toLowerCase();
      return tokens.some(t => text.includes(t)) || text.includes(q);
    }).slice(0, 5);

    // 8. Search Scholarships
    const matchingScholarships = (store.scholarships || []).filter(sc => {
      const text = `${sc.title} ${sc.provider_organization} ${sc.eligibility_criteria}`.toLowerCase();
      return tokens.some(t => text.includes(t)) || text.includes(q);
    }).slice(0, 4);

    // 9. Search Government Opportunities
    const matchingGovt = (store.government_opportunities || []).filter(go => {
      const text = `${go.exam_title} ${go.organization} ${go.eligible_qualifications}`.toLowerCase();
      return tokens.some(t => text.includes(t)) || text.includes(q);
    }).slice(0, 4);

    const totalResults = matchingJobs.length + matchingCareers.length + matchingCompanies.length +
      matchingQualifications.length + matchingSkills.length + matchingCertifications.length +
      matchingInternships.length + matchingScholarships.length + matchingGovt.length;

    res.json({
      success: true,
      query: rawQuery,
      total_results: totalResults,
      results: {
        jobs: matchingJobs,
        careers: matchingCareers,
        companies: matchingCompanies,
        qualifications: matchingQualifications,
        skills: matchingSkills,
        certifications: matchingCertifications,
        internships: matchingInternships,
        scholarships: matchingScholarships,
        government_exams: matchingGovt
      }
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
