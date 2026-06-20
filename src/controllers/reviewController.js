const Review = require('../models/Review');
const Product = require('../models/Product');

exports.createReview = async (req, res) => {
  const { productId, rating, title, comment, photos } = req.body;
  const review = await Review.create({
    user: req.user._id,
    product: productId,
    rating,
    title,
    comment,
    photos,
    verifiedPurchase: true,
  });

  await Product.findByIdAndUpdate(
    productId,
    { $inc: { reviewCount: 1 }, $set: { rating: 4.5 } }
  );

  res.status(201).json({ review });
};

exports.getProductReviews = async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId })
    .populate('user', 'name profileImage')
    .sort({ createdAt: -1 });
  res.json({ reviews });
};

exports.updateReview = async (req, res) => {
  const review = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ review });
};

exports.deleteReview = async (req, res) => {
  const review = await Review.findByIdAndDelete(req.params.id);
  await Product.findByIdAndUpdate(review.product, { $inc: { reviewCount: -1 } });
  res.json({ message: 'Review deleted' });
};

exports.markHelpful = async (req, res) => {
  const review = await Review.findByIdAndUpdate(
    req.params.id,
    { $inc: { helpfulCount: 1 } },
    { new: true }
  );
  res.json({ review });
};
