const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');

router.get('/profile', auth.verifyToken, userController.getProfile);
router.put('/profile', auth.verifyToken, userController.updateProfile);
router.post('/address', auth.verifyToken, userController.addAddress);
router.put('/address/:id', auth.verifyToken, userController.updateAddress);
router.delete('/address/:id', auth.verifyToken, userController.deleteAddress);
router.post('/wishlist', auth.verifyToken, userController.addToWishlist);
router.delete('/wishlist/:productId', auth.verifyToken, userController.removeFromWishlist);
router.get('/orders', auth.verifyToken, userController.getUserOrders);
router.post('/notifications/email', auth.verifyToken, userController.subscribeNewsletter);

module.exports = router;
