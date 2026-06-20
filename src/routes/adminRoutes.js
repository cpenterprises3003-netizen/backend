const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const auth = require('../middleware/auth');

router.post('/login', adminController.login);
router.get('/dashboard', auth.verifyToken, auth.verifyAdmin, adminController.getDashboard);
router.get('/customers', auth.verifyToken, auth.verifyAdmin, adminController.getCustomers);
router.put('/customers/:id/block', auth.verifyToken, auth.verifyAdmin, adminController.blockCustomer);
router.get('/reports/sales', auth.verifyToken, auth.verifyAdmin, adminController.getSalesReport);
router.post('/products/bulk-upload', auth.verifyToken, auth.verifyAdmin, adminController.bulkUploadProducts);
router.post('/coupons', auth.verifyToken, auth.verifyAdmin, adminController.createCoupon);
router.put('/coupons/:id', auth.verifyToken, auth.verifyAdmin, adminController.updateCoupon);
router.delete('/coupons/:id', auth.verifyToken, auth.verifyAdmin, adminController.deleteCoupon);
router.post('/blog', auth.verifyToken, auth.verifyAdmin, adminController.createBlogPost);
router.put('/blog/:id', auth.verifyToken, auth.verifyAdmin, adminController.updateBlogPost);
router.delete('/blog/:id', auth.verifyToken, auth.verifyAdmin, adminController.deleteBlogPost);
module.exports = router;
