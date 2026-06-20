const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const auth = require('../middleware/auth');

router.get('/overview', auth.verifyToken, auth.verifyAdmin, analyticsController.getOverview);
router.get('/traffic', auth.verifyToken, auth.verifyAdmin, analyticsController.getTraffic);
router.get('/conversion', auth.verifyToken, auth.verifyAdmin, analyticsController.getConversion);
router.get('/sales', auth.verifyToken, auth.verifyAdmin, analyticsController.getSalesAnalytics);
module.exports = router;
