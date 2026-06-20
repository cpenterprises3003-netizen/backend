const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    variant: Object,
    quantity: { type: Number, default: 1 },
    price: Number,
    total: Number,
});

const addressSchema = new mongoose.Schema({
    recipientName: String,
    line1: String,
    line2: String,
    city: String,
    state: String,
    postalCode: String,
    country: String,
    phone: String,
});

const activitySchema = new mongoose.Schema({
    status: String,
    location: String,
    note: String,
    timestamp: { type: Date, default: Date.now },
});

const orderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor' },
    items: [itemSchema],
    shippingAddress: addressSchema,
    billingAddress: addressSchema,
    subtotal: Number,
    tax: Number,
    shippingFee: Number,
    discount: Number,
    total: Number,
    coupon: String,
    paymentMethod: String,
    paymentStatus: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
    status: { type: String, enum: ['pending', 'confirmed', 'packed', 'shipped', 'out_for_delivery', 'delivered', 'cancelled', 'returned'], default: 'pending' },
    tracking: [activitySchema],
    invoiceUrl: String,
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Order', orderSchema);
