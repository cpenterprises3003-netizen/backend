const Order = require('../models/Order');
const Product = require('../models/Product');

exports.getOverview = async (req, res) => {
    const revenue = await Order.aggregate([{ $match: { paymentStatus: 'paid' } }, { $group: { _id: null, total: { $sum: '$total' } } }]);
    const products = await Product.countDocuments();
    const orders = await Order.countDocuments();
    res.json({ revenue: revenue[0]?.total || 0, products, orders });
};

exports.getTraffic = async (req, res) => {
    res.json({ sessions: 12840, bounceRate: 37.5, pageViews: 54210 });
};

exports.getConversion = async (req, res) => {
    res.json({ conversionRate: 3.8, cartAbandonment: 24.7, avgOrderValue: 214.5 });
};

exports.getSalesAnalytics = async (req, res) => {
    const sales = await Order.aggregate([
        { $match: { paymentStatus: 'paid' } },
        { $group: { _id: { month: { $month: '$createdAt' } }, total: { $sum: '$total' } } },
        { $sort: { '_id.month': 1 } },
    ]);
    res.json({ sales });
};
