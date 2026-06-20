const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');
const BlogPost = require('../models/BlogPost');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

function generateToken(user) {
    return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '30d',
    });
}

exports.login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email, role: 'admin' });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: 'Invalid credentials' });
    const token = generateToken(user);
    res.json({ token, user });
};

exports.getDashboard = async (req, res) => {
    const totalRevenue = await Order.aggregate([
        { $match: { paymentStatus: 'paid' } },
        { $group: { _id: null, total: { $sum: '$total' } } },
    ]);
    const totalOrders = await Order.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalCustomers = await User.countDocuments({ role: 'customer' });
    res.json({
        revenue: totalRevenue[0]?.total || 0,
        orders: totalOrders,
        products: totalProducts,
        customers: totalCustomers,
    });
};

exports.getCustomers = async (req, res) => {
    const customers = await User.find({ role: 'customer' }).sort({ createdAt: -1 });
    res.json({ customers });
};

exports.blockCustomer = async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Customer not found' });
    user.blocked = !user.blocked;
    await user.save();
    res.json({ user });
};

exports.getSalesReport = async (req, res) => {
    const period = req.query.period || 'monthly';
    const groupBy = period === 'daily' ? { year: { $year: '$createdAt' }, month: { $month: '$createdAt' }, day: { $dayOfMonth: '$createdAt' } } : period === 'weekly' ? { year: { $year: '$createdAt' }, week: { $week: '$createdAt' } } : { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } };
    const sales = await Order.aggregate([
        { $match: { paymentStatus: 'paid' } },
        { $group: { _id: groupBy, totalSales: { $sum: '$total' }, count: { $sum: 1 } } },
        { $sort: { '_id.year': 1, '_id.month': 1, '_id.week': 1, '_id.day': 1 } },
    ]);
    res.json({ sales });
};

exports.bulkUploadProducts = async (req, res) => {
    const products = req.body.products || [];
    const created = await Product.insertMany(products);
    res.status(201).json({ created });
};

exports.createCoupon = async (req, res) => {
    const coupon = await Coupon.create(req.body);
    res.status(201).json({ coupon });
};

exports.updateCoupon = async (req, res) => {
    const coupon = await Coupon.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ coupon });
};

exports.deleteCoupon = async (req, res) => {
    await Coupon.findByIdAndDelete(req.params.id);
    res.json({ message: 'Coupon deleted' });
};

exports.createBlogPost = async (req, res) => {
    const post = await BlogPost.create(req.body);
    res.status(201).json({ post });
};

exports.updateBlogPost = async (req, res) => {
    const post = await BlogPost.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ post });
};

exports.deleteBlogPost = async (req, res) => {
    await BlogPost.findByIdAndDelete(req.params.id);
    res.json({ message: 'Blog post deleted' });
};
