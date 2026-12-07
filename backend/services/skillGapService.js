/**
 * CareerPath - Skill Gap Analysis Engine
 * Implements Section 14 & Section 55 (Skill Gap & Career Transition)
 */

const { getMemoryStore } = require('../config/database');

/**
 * Perform skill gap analysis between user skills and target career role or job
 * @param {Array<Number|String>} userSkillIds - Array of skill IDs or skill names
 * @param {Number} targetRoleId - Target Career Role ID
 * @param {Number} targetJobId - Optional target Job ID
 */
function analyzeSkillGap(userSkillIds = [], targetRoleId = 1, targetJobId = null) {
  const store = getMemoryStore();
  const allSkills = store.skills || [];
  const roleSkills = store.role_skills || [];
  const resources = store.learning_resources || [];

  // Normalize user skills
  const normalizedUserSkills = new Set(
    userSkillIds.map(s => {
      if (typeof s === 'number') return s;
      if (typeof s === 'string') {
        const match = allSkills.find(sk => sk.name.toLowerCase() === s.trim().toLowerCase());
        return match ? match.id : null;
      }
      return null;
    }).filter(Boolean)
  );

  // Find target role required skills
  let requiredRoleSkills = roleSkills.filter(rs => rs.job_role_id === parseInt(targetRoleId, 10));
  if (requiredRoleSkills.length === 0) {
    // Default to software developer skills if none mapped
    requiredRoleSkills = roleSkills.filter(rs => rs.job_role_id === 1);
  }

  const matchingSkills = [];
  const missingSkills = [];
  let totalHoursNeeded = 0;

  for (const item of requiredRoleSkills) {
    const skillDetail = allSkills.find(s => s.id === item.skill_id);
    if (!skillDetail) continue;

    const isPossessed = normalizedUserSkills.has(skillDetail.id);

    // Find recommended learning resources for this skill
    const skillResources = resources.filter(r => r.skill_id === skillDetail.id);

    const enrichedSkill = {
      id: skillDetail.id,
      name: skillDetail.name,
      category: skillDetail.category,
      difficulty_level: skillDetail.difficulty_level,
      is_mandatory: item.is_mandatory,
      priority_level: item.priority_level,
      learning_order: item.learning_order,
      estimated_hours: skillDetail.estimated_hours_to_learn || 35,
      resources: skillResources.slice(0, 3)
    };

    if (isPossessed) {
      matchingSkills.push(enrichedSkill);
    } else {
      missingSkills.push(enrichedSkill);
      totalHoursNeeded += enrichedSkill.estimated_hours;
    }
  }

  // Sort missing skills by learning order and priority
  missingSkills.sort((a, b) => {
    const priorityWeight = { 'Critical': 4, 'High': 3, 'Medium': 2, 'Good to Have': 1 };
    const pDiff = (priorityWeight[b.priority_level] || 1) - (priorityWeight[a.priority_level] || 1);
    if (pDiff !== 0) return pDiff;
    return a.learning_order - b.learning_order;
  });

  const totalRequired = matchingSkills.length + missingSkills.length;
  const matchPercentage = totalRequired > 0 ? Math.round((matchingSkills.length / totalRequired) * 100) : 0;

  // Project suggestions based on target role
  const projectSuggestions = getProjectSuggestions(targetRoleId);

  return {
    target_role_id: targetRoleId,
    readiness_score: matchPercentage,
    summary: `You possess ${matchingSkills.length} of ${totalRequired} core skills for this role. Complete the remaining ${missingSkills.length} recommended skills to maximize your interview readiness.`,
    matching_skills: matchingSkills,
    missing_skills: missingSkills,
    total_estimated_learning_hours: totalHoursNeeded,
    recommended_weekly_pace: `${Math.ceil(totalHoursNeeded / 6)} weeks at 6 hrs/week`,
    portfolio_project_suggestions: projectSuggestions
  };
}

/**
 * Suggest hands-on portfolio projects for technical careers (Section 53)
 */
function getProjectSuggestions(roleId) {
  const rId = parseInt(roleId, 10);
  switch (rId) {
    case 1: // Software Dev
    case 4: // Web Dev
      return [
        { title: 'Full-Stack E-Commerce / SaaS Platform', stack: 'React, Node.js, Express, MySQL, JWT Auth', impact: 'Demonstrates end-to-end CRUD, database modeling, secure payment flows, and responsive UI.' },
        { title: 'Task & Workflow Kanban Tracker', stack: 'JavaScript ES6, REST API, Drag-and-Drop, CSS Grid', impact: 'Shows complex client-side state handling and async API synchronization.' },
        { title: 'Algorithmic Problem Visualizer', stack: 'HTML5 Canvas / React, DSA (Pathfinding / Sorting)', impact: 'Proves deep grasp of algorithmic complexity and visual data rendering.' }
      ];
    case 2: // Data Analyst
      return [
        { title: 'Executive Sales & Revenue KPI Dashboard', stack: 'Power BI, SQL, DAX, Excel', impact: 'Interactive multi-page dashboard highlighting monthly churn, regional ARR, and margins.' },
        { title: 'Customer Segmentation & Churn Analysis', stack: 'SQL Window Functions, Python / Pandas, Tableau', impact: 'Extracts actionable business cohorts using RFM (Recency, Frequency, Monetary) analysis.' },
        { title: 'Supply Chain Inventory Optimization Model', stack: 'Advanced Excel, Solver, Statistical Forecasting', impact: 'Demonstrates quantitative inventory safety stock calculation and EOQ modeling.' }
      ];
    case 9: // Mechanical Design
      return [
        { title: 'Parametric Gearbox Assembly & Drawing Package', stack: 'SolidWorks, GD&T, 2D Drafting', impact: 'Complete 3D model with bill of materials, exploded view, and manufacturing tolerances.' },
        { title: 'Automotive Suspension Structural FEA Study', stack: 'ANSYS Mechanical, SolidWorks', impact: 'Validates stress concentration factors and safety margins under dynamic impact loads.' }
      ];
    case 14: // Civil Site
    case 15: // Structural Design
      return [
        { title: 'Multi-Story RCC Commercial Building Analysis', stack: 'STAAD.Pro, AutoCAD, IS 456 / IS 1893', impact: 'Seismic and wind load analysis, shear wall design, and reinforcement detailing.' },
        { title: 'BIM Clash Detection & Quantity Take-Off', stack: 'Revit Architecture, Navisworks, Excel BOQ', impact: 'Models 3D architectural model and calculates bar bending schedules with precision.' }
      ];
    case 20: // Agri Field Officer
    case 21: // Agronomist
      return [
        { title: 'Precision Drip Irrigation & Soil Fertility Schedule', stack: 'Soil Diagnostics, NPK Scheduling, GIS Mapping', impact: 'Actionable crop advisory plan optimizing water consumption by 35%.' },
        { title: 'Farmer Field Survey & Credit Evaluation Model', stack: 'Agri-Banking Protocols, Excel, Risk Scoring', impact: 'Simulates micro-finance crop loan assessment across 100 farming households.' }
      ];
    case 25: // Pharmacovigilance
      return [
        { title: 'ICSR Safety Case Narrative & MedDRA Coding Portfolio', stack: 'CIOMS Form, MedDRA Browser, WHO Safety Guidelines', impact: 'Case processing workflow demonstrating causality assessment and signal detection.' }
      ];
    default:
      return [
        { title: 'Domain Case Study & Problem Statement Solution', stack: 'Research Methodology, Analytical Modeling', impact: 'Structured industry problem analysis demonstrating critical problem solving.' }
      ];
  }
}

module.exports = {
  analyzeSkillGap,
  getProjectSuggestions
};
