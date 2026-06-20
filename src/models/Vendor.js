const mongoose = require('mongoose');

const vendorSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    companyName: String,
    storeName: String,
    description: String,
    website: String,
    logo: String,
    rating: { type: Number, default: 0 },
    totalSales: { type: Number, default: 0 },
    withdrawableBalance: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Vendor', vendorSchema);
