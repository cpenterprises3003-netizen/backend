const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema({
  question: String,
  answer: String,
  category: String,
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  featured: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  helpful: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('FAQ', faqSchema);
