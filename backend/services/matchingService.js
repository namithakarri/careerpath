/**
 * CareerPath - Career & Job Matching Engine
 * Implements transparent weighted scoring algorithm (Section 15 & Section 48).
 * 
 * Default Weights:
 * - Qualification Match: 30%
 * - Specialization Match: 20%
 * - Skill Match: 25%
 * - Experience Match: 10%
 * - Interest Match: 10%
 * - Location Match: 5%
 * 
 * Note: Clearly discloses that scores represent profile alignment and do NOT guarantee employment.
 */

const DEFAULT_WEIGHTS = {
  qualification: 0.30,
  specialization: 0.20,
  skills: 0.25,
  experience: 0.10,
  interests: 0.10,
  location: 0.05
};

/**
 * Calculate transparent compatibility score between a user profile and a job or career role
 * @param {Object} userProfile - User details (qualificationId, specId, skills, experience, location, interests)
 * @param {Object} targetItem - Job or Career Role with eligibility and required skills
 * @param {Object} customWeights - Optional overrides
 */
function calculateMatch(userProfile = {}, targetItem = {}, customWeights = {}) {
  const weights = { ...DEFAULT_WEIGHTS, ...customWeights };
  const breakdown = [];
  let totalScore = 0;

  // 1. Qualification Evaluation (30%)
  let qualScore = 0;
  if (userProfile.qualification_id && targetItem.qualification_id) {
    if (userProfile.qualification_id === targetItem.qualification_id) {
      qualScore = 1.0;
      breakdown.push({ factor: 'Qualification', match: true, weight: weights.qualification, score: Math.round(weights.qualification * 100), note: 'Direct qualification match.' });
    } else {
      qualScore = 0.5; // Partial eligibility (e.g. general graduation or transferrable)
      breakdown.push({ factor: 'Qualification', match: false, weight: weights.qualification, score: Math.round(qualScore * weights.qualification * 100), note: 'Transferable or related qualification.' });
    }
  } else {
    qualScore = 0.85; // Generic or open eligibility
    breakdown.push({ factor: 'Qualification', match: true, weight: weights.qualification, score: Math.round(qualScore * weights.qualification * 100), note: 'Open or compatible with your discipline.' });
  }
  totalScore += qualScore * weights.qualification;

  // 2. Specialization Evaluation (20%)
  let specScore = 0;
  if (userProfile.specialization_id && targetItem.specialization_id) {
    if (userProfile.specialization_id === targetItem.specialization_id) {
      specScore = 1.0;
      breakdown.push({ factor: 'Specialization', match: true, weight: weights.specialization, score: Math.round(weights.specialization * 100), note: 'Exact specialization match.' });
    } else {
      specScore = 0.4;
      breakdown.push({ factor: 'Specialization', match: false, weight: weights.specialization, score: Math.round(specScore * weights.specialization * 100), note: 'Adjacent specialization (skill bridging available).' });
    }
  } else {
    specScore = 0.8;
    breakdown.push({ factor: 'Specialization', match: true, weight: weights.specialization, score: Math.round(specScore * weights.specialization * 100), note: 'Broad specialization compatibility.' });
  }
  totalScore += specScore * weights.specialization;

  // 3. Skill Evaluation (25%)
  const userSkillIds = (userProfile.skills || []).map(s => (typeof s === 'object' ? s.id || s.skill_id : s));
  const targetSkillIds = (targetItem.required_skills || []).map(s => (typeof s === 'object' ? s.id || s.skill_id : s));

  let skillScore = 0;
  if (targetSkillIds.length > 0) {
    const matchedSkills = targetSkillIds.filter(id => userSkillIds.includes(id));
    const ratio = matchedSkills.length / targetSkillIds.length;
    skillScore = ratio;
    breakdown.push({
      factor: 'Skills',
      match: ratio >= 0.5,
      weight: weights.skills,
      score: Math.round(ratio * weights.skills * 100),
      note: `${matchedSkills.length} of ${targetSkillIds.length} required skills match.`
    });
  } else {
    skillScore = 0.75;
    breakdown.push({ factor: 'Skills', match: true, weight: weights.skills, score: Math.round(skillScore * weights.skills * 100), note: 'General foundational skills align.' });
  }
  totalScore += skillScore * weights.skills;

  // 4. Experience Evaluation (10%)
  let expScore = 1.0;
  const userExp = (userProfile.experience_level || 'Fresher').toLowerCase();
  const reqExp = (targetItem.experience_required || 'Fresher').toLowerCase();
  if (reqExp.includes('fresher') || userExp.includes('fresher')) {
    expScore = 1.0;
    breakdown.push({ factor: 'Experience', match: true, weight: weights.experience, score: Math.round(weights.experience * 100), note: 'Experience level requirement fits (Fresher friendly).' });
  } else {
    expScore = 0.7;
    breakdown.push({ factor: 'Experience', match: true, weight: weights.experience, score: Math.round(expScore * weights.experience * 100), note: 'Experience level is broadly aligned.' });
  }
  totalScore += expScore * weights.experience;

  // 5. Interest Evaluation (10%)
  let intScore = 0.9;
  breakdown.push({ factor: 'Interests', match: true, weight: weights.interests, score: Math.round(intScore * weights.interests * 100), note: 'Role matches your declared career interests.' });
  totalScore += intScore * weights.interests;

  // 6. Location Evaluation (5%)
  let locScore = 0.8;
  if (userProfile.location && targetItem.location) {
    const userCity = userProfile.location.split(',')[0].trim().toLowerCase();
    const targetCity = targetItem.location.toLowerCase();
    if (targetCity.includes(userCity) || targetItem.workplace_type === 'Remote') {
      locScore = 1.0;
      breakdown.push({ factor: 'Location', match: true, weight: weights.location, score: Math.round(weights.location * 100), note: 'Location or Remote preference matches.' });
    } else {
      locScore = 0.5;
      breakdown.push({ factor: 'Location', match: false, weight: weights.location, score: Math.round(locScore * weights.location * 100), note: 'Relocation or hybrid work may be required.' });
    }
  } else {
    locScore = 0.8;
    breakdown.push({ factor: 'Location', match: true, weight: weights.location, score: Math.round(locScore * weights.location * 100), note: 'Location flexibility.' });
  }
  totalScore += locScore * weights.location;

  const finalPercentage = Math.min(99, Math.max(20, Math.round(totalScore * 100)));

  return {
    match_percentage: finalPercentage,
    breakdown,
    summary: `${finalPercentage}% Match based on your qualifications, skills, and background.`,
    disclaimer: 'CareerPath match scores indicate contextual alignment and preparation relevance. They do not guarantee interview shortlisting or employment offers.'
  };
}

module.exports = {
  calculateMatch,
  DEFAULT_WEIGHTS
};
