const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Vendor = require('../models/Vendor');
const Product = require('../models/Product');

function generateToken(user) {
    return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '30d',
    });
}

exports.registerVendor = async (req, res) => {
    const { name, email, password, companyName, storeName } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already exists' });
    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, password: hashed, role: 'vendor' });
    const vendor = await Vendor.create({ user: user._id, companyName, storeName });
    const token = generateToken(user);
    res.status(201).json({ token, user, vendor });
};

exports.loginVendor = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email, role: 'vendor' });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: 'Invalid credentials' });
    const token = generateToken(user);
    const vendor = await Vendor.findOne({ user: user._id });
    res.json({ token, user, vendor });
};

exports.getDashboard = async (req, res) => {
    const vendor = await Vendor.findOne({ user: req.user._id });
    const products = await Product.find({ vendor: vendor._id }).countDocuments();
    const sales = await Product.aggregate([
        { $match: { vendor: vendor._id } },
        { $group: { _id: null, totalSales: { $sum: '$stock' } } },
    ]);
    res.json({ vendor, products, totalSales: sales[0]?.totalSales || 0, earnings: vendor.withdrawableBalance });
};

exports.createProduct = async (req, res) => {
    const vendor = await Vendor.findOne({ user: req.user._id });
    const product = await Product.create({ ...req.body, vendor: vendor._id });
    res.status(201).json({ product });
};

exports.updateProduct = async (req, res) => {
    const vendor = await Vendor.findOne({ user: req.user._id });
    const product = await Product.findOneAndUpdate({ _id: req.params.id, vendor: vendor._id }, req.body, { new: true });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ product });
};

exports.getProducts = async (req, res) => {
    const vendor = await Vendor.findOne({ user: req.user._id });
    const products = await Product.find({ vendor: vendor._id });
    res.json({ products });
};

exports.getOrders = async (req, res) => {
    const vendor = await Vendor.findOne({ user: req.user._id });
    const orders = await require('../models/Order').find({ vendor: vendor._id }).populate('user items.product');
    res.json({ orders });
};
