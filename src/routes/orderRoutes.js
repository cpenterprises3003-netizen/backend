const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const auth = require('../middleware/auth');

router.post('/', auth.verifyToken, orderController.createOrder);
router.get('/', auth.verifyToken, orderController.getOrders);
router.get('/:id', auth.verifyToken, orderController.getOrderById);
router.put('/:id/status', auth.verifyToken, auth.verifyAdminOrVendor, orderController.updateOrderStatus);
router.post('/:id/cancel', auth.verifyToken, orderController.cancelOrder);
router.post('/:id/refund', auth.verifyToken, auth.verifyAdmin, orderController.refundOrder);

module.exports = router;
