const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const productRoutes = require('./routes/productRoutes');
const bannerRoutes = require('./routes/bannerRoutes'); // 🌟 சேர்க்கப்பட்டுள்ளது

const app = express();

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use('/uploads', express.static(uploadsDir));
app.use('/api/products', productRoutes);
app.use('/api/banners', bannerRoutes); // 🌟 சேர்க்கப்பட்டுள்ளது

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/cp-furniture')
    .then(() => console.log('MongoDB connected successfully for CP Furniture'))
    .catch(err => console.error('Database connection error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`CP Furniture backend running on port ${PORT}`));