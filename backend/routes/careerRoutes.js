const express = require('express');
const router = express.Router();
const careerController = require('../controllers/careerController');
const { optionalAuth } = require('../middleware/auth');

router.get('/', optionalAuth, careerController.getCareers);
router.get('/:id', optionalAuth, careerController.getCareerById);

module.exports = router;
