const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const auth = require('../middleware/auth');

router.post('/', auth.verifyToken, reviewController.createReview);
router.get('/product/:productId', reviewController.getProductReviews);
router.put('/:id', auth.verifyToken, reviewController.updateReview);
router.delete('/:id', auth.verifyToken, reviewController.deleteReview);
router.post('/:id/helpful', auth.verifyToken, reviewController.markHelpful);

module.exports = router;
