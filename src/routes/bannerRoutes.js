const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Banner = require('../models/Banner');

// பேனர் இமேஜ் சேமிக்கும் மேலாளர்
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadPath = path.join(process.cwd(), 'uploads');
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'banner-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// அனைத்து விளம்பர பேனர்களையும் எடுக்க
router.get('/', async (req, res) => {
    try {
        const banners = await Banner.find({}).sort({ createdAt: -1 });
        return res.json({ banners });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
});

// புதிய விளம்பர பேனர் அப்லோடு செய்ய
router.post('/', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'Please upload a banner image' });

        const imageUrl = `/uploads/${req.file.filename}`;
        const banner = await Banner.create({
            imageUrl,
            title: req.body.title || ''
        });
        return res.status(201).json({ banner });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
});

// பேனரை டெலீட் செய்ய
router.delete('/:id', async (req, res) => {
    try {
        await Banner.findByIdAndDelete(req.params.id);
        return res.json({ message: 'Banner deleted successfully' });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
});

module.exports = router;