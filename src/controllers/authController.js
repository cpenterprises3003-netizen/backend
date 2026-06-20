const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');
const { sendEmail } = require('../utils/email');

function generateToken(user) {
    return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '30d',
    });
}

exports.register = async (req, res) => {
    const { name, email, password, phone } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'Email already exists' });
    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, password: hashed, phone, role: 'customer' });
    const token = generateToken(user);
    res.status(201).json({ token, user });
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: 'Invalid credentials' });
    const token = generateToken(user);
    res.json({ token, user });
};

exports.logout = async (req, res) => {
    res.json({ message: 'Logged out successfully' });
};

exports.refreshToken = async (req, res) => {
    const { token } = req.body;
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        const newToken = generateToken(user);
        res.json({ token: newToken, user });
    } catch (error) {
        res.status(401).json({ message: 'Invalid token' });
    }
};

exports.forgotPassword = async (req, res) => {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetOtp = otp;
    user.resetOtpExpiry = Date.now() + 10 * 60 * 1000;
    await user.save();
    await sendEmail(email, 'Forgot Password OTP', `Your OTP is ${otp}`);
    res.json({ message: 'OTP sent to email' });
};

exports.resetPassword = async (req, res) => {
    const { email, otp, password } = req.body;
    const user = await User.findOne({ email, resetOtp: otp, resetOtpExpiry: { $gt: Date.now() } });
    if (!user) return res.status(400).json({ message: 'Invalid OTP or expired' });
    user.password = await bcrypt.hash(password, 12);
    user.resetOtp = undefined;
    user.resetOtpExpiry = undefined;
    await user.save();
    res.json({ message: 'Password updated successfully' });
};

exports.verifyEmail = async (req, res) => {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.emailVerified = true;
    await user.save();
    res.json({ message: 'Email verified' });
};

exports.verifyOtp = async (req, res) => {
    const { email, otp } = req.body;
    const user = await User.findOne({ email, resetOtp: otp, resetOtpExpiry: { $gt: Date.now() } });
    if (!user) return res.status(400).json({ message: 'Invalid OTP or expired' });
    res.json({ message: 'OTP verified' });
};

exports.googleLogin = async (req, res) => {
    const { email, name, profileImage } = req.body;
    let user = await User.findOne({ email });
    if (!user) {
        user = await User.create({ name, email, profileImage, role: 'customer', emailVerified: true });
    }
    const token = generateToken(user);
    res.json({ token, user });
};

exports.facebookLogin = async (req, res) => {
    const { email, name, profileImage } = req.body;
    let user = await User.findOne({ email });
    if (!user) {
        user = await User.create({ name, email, profileImage, role: 'customer', emailVerified: true });
    }
    const token = generateToken(user);
    res.json({ token, user });
};

exports.mobileLogin = async (req, res) => {
    const { phone } = req.body;
    let user = await User.findOne({ phone });
    if (!user) {
        user = await User.create({ name: phone, phone, role: 'customer' });
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetOtp = otp;
    user.resetOtpExpiry = Date.now() + 10 * 60 * 1000;
    await user.save();
    res.json({ message: 'OTP sent to phone', otp });
};
