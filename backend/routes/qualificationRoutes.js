const express = require('express');
const router = express.Router();
const qualificationController = require('../controllers/qualificationController');

router.get('/', qualificationController.getQualifications);
router.get('/:id', qualificationController.getQualificationById);

module.exports = router;
