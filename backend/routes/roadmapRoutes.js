const express = require('express');
const router = express.Router();
const roadmapController = require('../controllers/roadmapController');

router.get('/:roleId', roadmapController.getRoadmapByRoleId);
router.get('/', roadmapController.getRoadmapByRoleId);

module.exports = router;
