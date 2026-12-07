const express = require('express');
const router = express.Router();
const oppController = require('../controllers/opportunityController');

router.get('/internships', oppController.getInternships);
router.get('/scholarships', oppController.getScholarships);
router.get('/government', oppController.getGovtOpportunities);
router.get('/certifications', oppController.getCertifications);
router.get('/resources', oppController.getLearningResources);
router.get('/interview-questions', oppController.getInterviewQuestions);
router.post('/mock-interview/answer', oppController.submitMockInterviewAnswer);

module.exports = router;
