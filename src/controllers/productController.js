const Product = require('../models/Product');

// 1. அனைத்து ப்ராடக்ட்களையும் எடுக்க
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find({}).sort({ createdAt: -1 }).limit(100);
        return res.json({ products });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// 2. Featured ப்ராடக்ட்களை எடுக்க
exports.getFeaturedProducts = async (req, res) => {
    try {
        const products = await Product.find({ isFeatured: true }).limit(12);
        return res.json({ products });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// 3. Best Sellers ப்ராடக்ட்களை எடுக்க
exports.getBestSellers = async (req, res) => {
    try {
        const products = await Product.find({}).sort({ reviewCount: -1 }).limit(12);
        return res.json({ products });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// 4. New Arrivals ப்ராடக்ட்களை எடுக்க
exports.getNewArrivals = async (req, res) => {
    try {
        const products = await Product.find({ isNewArrival: true }).limit(12);
        return res.json({ products });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// 5. ஸ்லக் மூலம் ப்ராடக்ட் எடுக்க
exports.getProductBySlug = async (req, res) => {
    try {
        const { slug } = req.params;
        let product = null;
        if (slug && slug.match(/^[0-9a-fA-F]{24}$/)) {
            product = await Product.findById(slug);
        }
        if (!product) {
            product = await Product.findOne({ slug: slug });
        }
        if (!product) return res.status(404).json({ message: 'Product not found' });
        return res.json({ product });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// 6. புதிய ப்ராடக்ட் உருவாக்க (🌟 UPDATED: productCode மற்றும் 4 இமேஜ்கள் சேமிக்கும் படி மாற்றப்பட்டுள்ளது)
exports.createProduct = async (req, res) => {
    try {
        const productData = { ...req.body };
        const images = [];

        // ஃபிரண்ட்எண்டில் இருந்து வரும் அனைத்து இமேஜ் ஃபைல்களையும் அரேவில் சேர்க்கிறது
        if (req.files && req.files.length) {
            images.push(...req.files.map(file => `/uploads/${file.filename}`));
        }
        if (images.length) productData.images = images;

        // தனித்துவமான ஸ்லக் உருவாக்கம்
        if (productData.name) {
            const baseSlug = productData.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
            productData.slug = `${baseSlug}-${Date.now()}`;
        }

        // எண்களை மாற்றுதல்
        if (productData.price) productData.price = Number(productData.price);
        if (productData.stock) productData.stock = Number(productData.stock);

        // 🌟 ஃபிரண்ட்எண்டில் இருந்து productCode வந்தால் அதையும் டேட்டாவில் சேர்க்கிறது
        if (productData.productCode) productData.productCode = productData.productCode.trim();

        const product = await Product.create(productData);
        return res.status(201).json({ product });
    } catch (err) {
        console.error("Create Product Error:", err);
        return res.status(500).json({ message: err.message });
    }
};

// 7. ப்ராடக்ட் எடிட் செய்ய (🌟 UPDATED: எடிட்டிங்கிலும் 4 இமேஜ் மற்றும் productCode சப்போர்ட் செய்யும்)
exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const productData = { ...req.body };

        if (req.files && req.files.length) {
            productData.images = req.files.map(file => `/uploads/${file.filename}`);
        }

        if (productData.price) productData.price = Number(productData.price);
        if (productData.stock) productData.stock = Number(productData.stock);
        if (productData.productCode) productData.productCode = productData.productCode.trim();

        const product = await Product.findByIdAndUpdate(id, productData, { new: true });
        return res.json({ product });
    } catch (err) {
        console.error("Update Product Error:", err);
        return res.status(500).json({ message: err.message });
    }
};

// 8. ப்ராடக்ட் டெலீட் செய்ய
exports.deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        return res.json({ message: 'Product deleted successfully' });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};