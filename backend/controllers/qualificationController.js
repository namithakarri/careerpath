/**
 * CareerPath - Qualification Explorer Controller
 * Implements Section 8: Interactive Qualification Discovery
 */

const { getMemoryStore } = require('../config/database');

/**
 * Get all qualifications with category metadata
 */
async function getQualifications(req, res, next) {
  try {
    const store = getMemoryStore();
    const qualifications = store.qualifications || [];
    const specializations = store.specializations || [];

    // Group specializations with qualifications
    const enriched = qualifications.map(q => {
      const specs = specializations.filter(s => s.qualification_id === q.id);
      return {
        ...q,
        specializations_count: specs.length,
        specializations: specs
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
 * Get detailed qualification overview with careers, industries, and sector opportunities
 */
async function getQualificationById(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);
    const store = getMemoryStore();

    const qual = (store.qualifications || []).find(q => q.id === id);
    if (!qual) {
      return res.status(404).json({ success: false, message: 'Qualification not found.' });
    }

    const specs = (store.specializations || []).filter(s => s.qualification_id === id);
    const mappings = (store.qualification_job_roles || []).filter(m => m.qualification_id === id);

    // Get linked job roles
    const linkedRoleIds = mappings.map(m => m.job_role_id);
    const careerRoles = (store.job_roles || [])
      .filter(r => linkedRoleIds.includes(r.id))
      .map(role => {
        const mapInfo = mappings.find(m => m.job_role_id === role.id);
        return {
          ...role,
          suitability_level: mapInfo ? mapInfo.suitability_level : 'Direct Match',
          suitability_notes: mapInfo ? mapInfo.notes : ''
        };
      });

    // Industries linked to these roles
    const indIds = [...new Set(careerRoles.map(r => r.industry_id).filter(Boolean))];
    const industries = (store.industries || []).filter(ind => indIds.includes(ind.id));

    // Companies in these industries
    const companies = (store.companies || []).filter(c => indIds.includes(c.industry_id)).slice(0, 10);

    // Government exams aligned with this qualification
    const govtOpportunities = (store.government_opportunities || []).filter(g => {
      const eligible = g.eligible_qualifications.toLowerCase();
      return eligible.includes('any') || eligible.includes(qual.short_code.toLowerCase()) || eligible.includes(qual.name.toLowerCase());
    });

    // Sector specific breakdown (Private, Startup, Govt, Higher Studies)
    const sectorOpportunities = {
      private_sector: 'Multinational corporations and leading enterprises hiring for technical and domain positions with competitive compensation packages.',
      government_psu: 'Public sector undertakings, central civil services, defense laboratories, and state technical services offering secure gazetted roles.',
      startup_opportunities: 'High-growth ventures and disruptive startups offering accelerated learning curves, equity incentives, and cross-functional leadership.',
      higher_studies: ['M.Tech / M.S. (Specialized Research)', 'MBA (Management & Strategic Leadership)', 'Ph.D. / Fellowship programs', 'Specialized Postgraduate Diplomas'],
      freelance_entrepreneurship: 'Consulting practices, independent contract engineering, technology startups, and specialized agency services.'
    };

    res.json({
      success: true,
      data: {
        ...qual,
        specializations: specs,
        career_options: careerRoles,
        industries,
        top_hiring_companies: companies,
        government_opportunities: govtOpportunities,
        sector_opportunities: sectorOpportunities
      }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Get specializations list
 */
async function getSpecializations(req, res, next) {
  try {
    const store = getMemoryStore();
    let specs = store.specializations || [];
    
    if (req.query.qualification_id) {
      const qId = parseInt(req.query.qualification_id, 10);
      specs = specs.filter(s => s.qualification_id === qId);
    }

    res.json({
      success: true,
      count: specs.length,
      data: specs
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getQualifications,
  getQualificationById,
  getSpecializations
};
