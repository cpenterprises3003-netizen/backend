const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const productController = require('../controllers/productController');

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
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

router.get('/', productController.getProducts);
router.get('/featured', productController.getFeaturedProducts);
router.get('/bestsellers', productController.getBestSellers);
router.get('/newarrivals', productController.getNewArrivals);
router.get('/:slug', productController.getProductBySlug);

router.post('/', upload.array('files', 5), productController.createProduct);
// FIXED: PUT மெத்தடிற்கும் இமேஜ் ஃபைல் ஹேண்ட்லிங் சேர்க்கப்பட்டுள்ளது
router.put('/:id', upload.array('files', 5), productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

module.exports = router;