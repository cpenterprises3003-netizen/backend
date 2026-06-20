const Coupon = require('../models/Coupon');

exports.uploadBanner = async (req, res) => {
    const banner = { ...req.body, createdAt: new Date() };
    res.status(201).json({ banner });
};

exports.getBanners = async (req, res) => {
    res.json({ banners: [] });
};

exports.createCoupon = async (req, res) => {
    const coupon = await Coupon.create(req.body);
    res.status(201).json({ coupon });
};

exports.getCoupons = async (req, res) => {
    const coupons = await Coupon.find();
    res.json({ coupons });
};

exports.createPopup = async (req, res) => {
    const popup = { ...req.body, createdAt: new Date() };
    res.status(201).json({ popup });
};

exports.getPopups = async (req, res) => {
    res.json({ popups: [] });
};
