const express = require('express');
const router = express.Router();
const vendorController = require('../controllers/vendorController');
const auth = require('../middleware/auth');

router.post('/register', vendorController.registerVendor);
router.post('/login', vendorController.loginVendor);
router.get('/dashboard', auth.verifyToken, auth.verifyVendor, vendorController.getDashboard);
router.post('/products', auth.verifyToken, auth.verifyVendor, vendorController.createProduct);
router.put('/products/:id', auth.verifyToken, auth.verifyVendor, vendorController.updateProduct);
router.get('/products', auth.verifyToken, auth.verifyVendor, vendorController.getProducts);
router.get('/orders', auth.verifyToken, auth.verifyVendor, vendorController.getOrders);
module.exports = router;
