const express = require('express');
const router = express.Router();
const resumeController = require('../controllers/resumeController');
const { optionalAuth } = require('../middleware/auth');

router.get('/', optionalAuth, resumeController.getResume);
router.post('/', optionalAuth, resumeController.saveResume);
router.post('/analyze-jd', resumeController.analyzeResumeVsJob);

module.exports = router;
