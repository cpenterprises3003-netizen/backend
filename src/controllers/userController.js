const User = require('../models/User');
const Order = require('../models/Order');

exports.getProfile = async (req, res) => {
    const user = await User.findById(req.user._id).populate('wishlist recentlyViewed');
    res.json({ user });
};

exports.updateProfile = async (req, res) => {
    const updates = req.body;
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true });
    res.json({ user });
};

exports.addAddress = async (req, res) => {
    const user = await User.findById(req.user._id);
    user.addresses.push(req.body);
    await user.save();
    res.json({ addresses: user.addresses });
};

exports.updateAddress = async (req, res) => {
    const user = await User.findById(req.user._id);
    const address = user.addresses.id(req.params.id);
    if (!address) return res.status(404).json({ message: 'Address not found' });
    Object.assign(address, req.body);
    await user.save();
    res.json({ addresses: user.addresses });
};

exports.deleteAddress = async (req, res) => {
    const user = await User.findById(req.user._id);
    user.addresses.id(req.params.id).remove();
    await user.save();
    res.json({ addresses: user.addresses });
};

exports.addToWishlist = async (req, res) => {
    const user = await User.findById(req.user._id);
    if (!user.wishlist.includes(req.body.productId)) {
        user.wishlist.push(req.body.productId);
    }
    await user.save();
    res.json({ wishlist: user.wishlist });
};

exports.removeFromWishlist = async (req, res) => {
    const user = await User.findById(req.user._id);
    user.wishlist.pull(req.params.productId);
    await user.save();
    res.json({ wishlist: user.wishlist });
};

exports.getUserOrders = async (req, res) => {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ orders });
};

exports.subscribeNewsletter = async (req, res) => {
    res.json({ message: 'Subscribed to newsletter' });
};
