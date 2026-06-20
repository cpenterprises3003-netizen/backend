const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
    label: String,
    recipientName: String,
    line1: String,
    line2: String,
    city: String,
    state: String,
    postalCode: String,
    country: String,
    phone: String,
    isDefault: { type: Boolean, default: false },
});

const paymentMethodSchema = new mongoose.Schema({
    provider: String,
    maskedNumber: String,
    expiry: String,
    cardHolder: String,
    type: String,
});

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String },
    phone: { type: String },
    role: { type: String, enum: ['customer', 'admin', 'vendor'], default: 'customer' },
    profileImage: String,
    addresses: [addressSchema],
    paymentMethods: [paymentMethodSchema],
    wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    recentlyViewed: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    emailVerified: { type: Boolean, default: false },
    twoFactorEnabled: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', userSchema);
