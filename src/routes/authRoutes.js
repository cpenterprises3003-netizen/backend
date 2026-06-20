const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', authController.logout);
router.post('/refresh', authController.refreshToken);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);
router.post('/verify-email', authController.verifyEmail);
router.post('/verify-otp', authController.verifyOtp);
router.post('/oauth/google', authController.googleLogin);
router.post('/oauth/facebook', authController.facebookLogin);
router.post('/oauth/mobile', authController.mobileLogin);

module.exports = router;
