const Order = require('../models/Order');
const Product = require('../models/Product');

exports.createOrder = async (req, res) => {
    const { items, shippingAddress, billingAddress, paymentMethod, coupon, deliveryInstructions } = req.body;
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.12;
    const shippingFee = 50;
    const discount = 0;
    const total = subtotal + tax + shippingFee - discount;

    const order = await Order.create({
        user: req.user._id,
        items,
        shippingAddress,
        billingAddress,
        subtotal,
        tax,
        shippingFee,
        discount,
        total,
        paymentMethod,
        coupon,
        status: 'confirmed',
        paymentStatus: 'paid',
        tracking: [{ status: 'Order Confirmed', location: 'Warehouse', note: 'Order created' }],
    });

    await Promise.all(items.map(async (item) => {
        if (item.product) {
            await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
        }
    }));

    res.status(201).json({ order });
};

exports.getOrders = async (req, res) => {
    const query = req.user.role === 'customer' ? { user: req.user._id } : {};
    const orders = await Order.find(query).sort({ createdAt: -1 }).populate('user vendor items.product');
    res.json({ orders });
};

exports.getOrderById = async (req, res) => {
    const order = await Order.findById(req.params.id).populate('user vendor items.product');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ order });
};

exports.updateOrderStatus = async (req, res) => {
    const { status, location, note } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.status = status;
    order.tracking.push({ status, location, note });
    await order.save();
    res.json({ order });
};

exports.cancelOrder = async (req, res) => {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.status = 'cancelled';
    order.paymentStatus = 'refunded';
    order.tracking.push({ status: 'Cancelled', location: 'System', note: 'Order cancelled by user' });
    await order.save();
    res.json({ order });
};

exports.refundOrder = async (req, res) => {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.paymentStatus = 'refunded';
    order.status = 'returned';
    await order.save();
    res.json({ order });
};
