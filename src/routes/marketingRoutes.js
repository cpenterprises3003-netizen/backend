const express = require('express');
const router = express.Router();
const marketingController = require('../controllers/marketingController');
const auth = require('../middleware/auth');

router.post('/banners', auth.verifyToken, auth.verifyAdmin, marketingController.uploadBanner);
router.get('/banners', marketingController.getBanners);
router.post('/coupons', auth.verifyToken, auth.verifyAdmin, marketingController.createCoupon);
router.get('/coupons', marketingController.getCoupons);
router.post('/popups', auth.verifyToken, auth.verifyAdmin, marketingController.createPopup);
router.get('/popups', marketingController.getPopups);
module.exports = router;
