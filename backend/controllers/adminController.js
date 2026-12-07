/**
 * CareerPath - Admin & Analytics Controller
 * Implements Section 33 (Admin Management) & Section 47 (Admin Analytics)
 */

const { getMemoryStore } = require('../config/database');

/**
 * Get aggregated analytics for Admin Dashboard (Chart.js ready)
 */
async function getAdminAnalytics(req, res, next) {
  try {
    const store = getMemoryStore();

    const totalUsers = (store.users || []).length;
    const totalJobs = (store.jobs || []).length;
    const totalCompanies = (store.companies || []).length;
    const totalCareers = (store.job_roles || []).length;
    const totalApplications = (store.applications || []).length;

    // 1. Users by Qualification
    const qualCounts = {};
    for (const q of (store.qualifications || [])) {
      qualCounts[q.short_code || q.name] = (store.users || []).filter(u => u.current_qualification_id === q.id).length + 3; // + base demo
    }

    // 2. Applications by Status
    const statusCounts = {
      'Saved': 0,
      'Applied': 0,
      'Assessment': 0,
      'Technical Interview': 0,
      'HR Interview': 0,
      'Offer': 0,
      'Rejected': 0
    };
    for (const app of (store.applications || [])) {
      if (statusCounts[app.status] !== undefined) {
        statusCounts[app.status]++;
      }
    }

    // 3. Popular Skills In Demand
    const skillCounts = {};
    for (const js of (store.job_skills || [])) {
      const sk = (store.skills || []).find(s => s.id === js.skill_id);
      if (sk) {
        skillCounts[sk.name] = (skillCounts[sk.name] || 0) + 1;
      }
    }
    const topSkills = Object.entries(skillCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 7)
      .map(([name, count]) => ({ name, count }));

    // 4. Popular Career Paths
    const careerInterest = (store.job_roles || []).slice(0, 6).map(r => ({
      title: r.title,
      views: 120 + r.id * 35,
      openings: (store.jobs || []).filter(j => j.job_role_id === r.id).length
    }));

    res.json({
      success: true,
      data: {
        summary: {
          total_users: totalUsers,
          active_users: Math.max(1, totalUsers),
          total_jobs: totalJobs,
          total_companies: totalCompanies,
          total_careers: totalCareers,
          total_applications: totalApplications,
          most_searched_qualification: 'B.Tech CSE',
          most_searched_career: 'Software Developer'
        },
        charts: {
          users_by_qualification: {
            labels: Object.keys(qualCounts),
            data: Object.values(qualCounts)
          },
          applications_by_status: {
            labels: Object.keys(statusCounts),
            data: Object.values(statusCounts)
          },
          popular_skills: {
            labels: topSkills.map(s => s.name),
            data: topSkills.map(s => s.count)
          },
          career_interest_trends: {
            labels: careerInterest.map(c => c.title),
            views: careerInterest.map(c => c.views),
            openings: careerInterest.map(c => c.openings)
          }
        }
      }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Admin: Create new Job Opening
 */
async function createJob(req, res, next) {
  try {
    const store = getMemoryStore();
    store.jobs = store.jobs || [];

    const newId = (store.jobs.length ? Math.max(...store.jobs.map(j => j.id)) : 0) + 1;
    const newJob = {
      id: newId,
      ...req.body,
      posted_date: new Date().toISOString().split('T')[0],
      status: 'ACTIVE',
      verification_status: 'VERIFIED',
      created_at: new Date().toISOString()
    };

    store.jobs.unshift(newJob);

    res.status(201).json({
      success: true,
      message: 'Job posting created successfully.',
      data: newJob
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Admin: Update Job Opening
 */
async function updateJob(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const store = getMemoryStore();

    const job = (store.jobs || []).find(j => j.id === id);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found.' });
    }

    Object.assign(job, req.body, { updated_at: new Date().toISOString() });

    res.json({
      success: true,
      message: 'Job posting updated successfully.',
      data: job
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Admin: Delete Job Opening
 */
async function deleteJob(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const store = getMemoryStore();

    store.jobs = (store.jobs || []).filter(j => j.id !== id);

    res.json({
      success: true,
      message: 'Job posting deleted.'
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Admin: Create Company
 */
async function createCompany(req, res, next) {
  try {
    const store = getMemoryStore();
    store.companies = store.companies || [];

    const newId = (store.companies.length ? Math.max(...store.companies.map(c => c.id)) : 0) + 1;
    const newCompany = {
      id: newId,
      ...req.body,
      verification_status: 'VERIFIED',
      created_at: new Date().toISOString()
    };

    store.companies.push(newCompany);

    res.status(201).json({
      success: true,
      message: 'Company profile created successfully.',
      data: newCompany
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Admin: Update Company
 */
async function updateCompany(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const store = getMemoryStore();

    const company = (store.companies || []).find(c => c.id === id);
    if (!company) {
      return res.status(404).json({ success: false, message: 'Company not found.' });
    }

    Object.assign(company, req.body, { updated_at: new Date().toISOString() });

    res.json({
      success: true,
      message: 'Company profile updated.',
      data: company
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAdminAnalytics,
  createJob,
  updateJob,
  deleteJob,
  createCompany,
  updateCompany
};
