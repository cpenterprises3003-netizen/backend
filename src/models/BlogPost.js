const mongoose = require('mongoose');

const blogPostSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: String,
    content: String,
    featuredImage: String,
    author: String,
    published: { type: Boolean, default: false },
    categories: [String],
    tags: [String],
    createdAt: { type: Date, default: Date.now },
    updatedAt: Date,
});

module.exports = mongoose.model('BlogPost', blogPostSchema);
