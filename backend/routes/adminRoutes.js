const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticateToken } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/admin');

router.use(authenticateToken, requireAdmin);

router.get('/analytics', adminController.getAdminAnalytics);
router.post('/jobs', adminController.createJob);
router.put('/jobs/:id', adminController.updateJob);
router.delete('/jobs/:id', adminController.deleteJob);
router.post('/companies', adminController.createCompany);
router.put('/companies/:id', adminController.updateCompany);

module.exports = router;
