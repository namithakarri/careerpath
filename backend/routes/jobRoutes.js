const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');
const { authenticateToken, optionalAuth } = require('../middleware/auth');

router.get('/', optionalAuth, jobController.getJobs);
router.get('/:id', optionalAuth, jobController.getJobById);
router.get('/:id/preparation', jobController.getJobPreparation);
router.post('/:id/save', authenticateToken, jobController.saveJob);
router.delete('/:id/save', authenticateToken, jobController.unsaveJob);

module.exports = router;
