/**
 * CareerPath - Kanban Application Tracker Controller
 * Implements Section 28: Application Life-cycle & Kanban Management
 */

const { getMemoryStore } = require('../config/database');

/**
 * Get all applications for the authenticated user grouped by Kanban status
 */
async function getApplications(req, res, next) {
  try {
    const userId = req.user.id;
    const store = getMemoryStore();

    const userApps = (store.applications || []).filter(a => a.user_id === userId);

    // Enrich with job and company details
    const enriched = userApps.map(app => {
      const job = (store.jobs || []).find(j => j.id === app.job_id);
      const company = job ? (store.companies || []).find(c => c.id === job.company_id) : null;
      return {
        ...app,
        job_title: job ? job.title : 'Software Engineer',
        company_name: company ? company.name : 'Tech Corp',
        company_logo: company ? company.logo_url : '',
        salary_range: job ? job.salary_range : '',
        location: job ? job.location : ''
      };
    });

    // Group by standard Kanban columns
    const columns = {
      'Saved': enriched.filter(a => a.status === 'Saved'),
      'Applied': enriched.filter(a => a.status === 'Applied'),
      'Assessment': enriched.filter(a => a.status === 'Assessment'),
      'Technical Interview': enriched.filter(a => a.status === 'Technical Interview'),
      'HR Interview': enriched.filter(a => a.status === 'HR Interview'),
      'Offer': enriched.filter(a => a.status === 'Offer'),
      'Rejected': enriched.filter(a => a.status === 'Rejected')
    };

    res.json({
      success: true,
      total_count: enriched.length,
      columns,
      data: enriched
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Create a new application
 */
async function createApplication(req, res, next) {
  try {
    const userId = req.user.id;
    const {
      job_id,
      status = 'Applied',
      notes = '',
      contact_person = '',
      contact_email = '',
      interview_date = null,
      resume_version_used = 'Default_Resume'
    } = req.body;

    const store = getMemoryStore();
    store.applications = store.applications || [];

    const newId = (store.applications.length ? Math.max(...store.applications.map(a => a.id)) : 0) + 1;
    const newApp = {
      id: newId,
      user_id: userId,
      job_id: parseInt(job_id, 10),
      status,
      applied_date: status === 'Saved' ? null : new Date().toISOString().split('T')[0],
      interview_date,
      contact_person,
      contact_email,
      notes,
      resume_version_used,
      created_at: new Date().toISOString()
    };

    store.applications.push(newApp);

    res.status(201).json({
      success: true,
      message: 'Application added to tracker successfully.',
      data: newApp
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Update application status or notes (Kanban drag-and-drop or edit)
 */
async function updateApplication(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const userId = req.user.id;
    const store = getMemoryStore();

    const app = (store.applications || []).find(a => a.id === id && a.user_id === userId);
    if (!app) {
      return res.status(404).json({ success: false, message: 'Application record not found.' });
    }

    const { status, notes, interview_date, contact_person, contact_email } = req.body;

    if (status !== undefined) app.status = status;
    if (notes !== undefined) app.notes = notes;
    if (interview_date !== undefined) app.interview_date = interview_date;
    if (contact_person !== undefined) app.contact_person = contact_person;
    if (contact_email !== undefined) app.contact_email = contact_email;
    app.updated_at = new Date().toISOString();

    res.json({
      success: true,
      message: 'Application updated successfully.',
      data: app
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Delete an application from the tracker
 */
async function deleteApplication(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const userId = req.user.id;
    const store = getMemoryStore();

    store.applications = (store.applications || []).filter(a => !(a.id === id && a.user_id === userId));

    res.json({
      success: true,
      message: 'Application deleted from tracker.'
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication
};
