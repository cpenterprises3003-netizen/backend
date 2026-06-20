const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const auth = require('../middleware/auth');

router.get('/', auth.verifyToken, cartController.getCart);
router.post('/add', auth.verifyToken, cartController.addToCart);
router.delete('/:productId', auth.verifyToken, cartController.removeFromCart);
router.put('/:productId', auth.verifyToken, cartController.updateCartItem);
router.delete('/', auth.verifyToken, cartController.clearCart);

module.exports = router;
