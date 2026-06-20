import { Routes, Route, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import axios from 'axios';

function AdminDashboard() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 text-gray-800">CP Furniture Dashboard</h1>
            <div className="grid gap-6 lg:grid-cols-4 mb-8">
                {[
                    { label: 'Total Revenue', value: '₹1,24,520', icon: '💰' },
                    { label: 'Total Orders', value: '1,240', icon: '📦' },
                    { label: 'Total Products', value: '856', icon: '🛋️' },
                    { label: 'Total Customers', value: '3,420', icon: '👥' },
                ].map((item) => (
                    <motion.div key={item.label} className="rounded-3xl bg-white p-6 shadow-xl border border-gray-50" whileHover={{ y: -4 }}>
                        <div className="text-3xl">{item.icon}</div>
                        <p className="mt-2 text-gray-500 text-sm font-medium">{item.label}</p>
                        <p className="mt-2 text-2xl font-black text-yellow-600">{item.value}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

function ProductManagement() {
    const [products, setProducts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    // கேட்டகிரி லிஸ்ட் ஆப்ஷன்கள்
    const categories = ['Sofa', 'Bed', 'Dining Room', 'Office Chair', 'Wooden Table', 'Luxury Collection'];

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        category: 'Sofa', // Default Category
        brand: '',
        imageFiles: [null]
    });

    useEffect(() => { loadProducts(); }, []);

    const loadProducts = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/products');
            const allProducts = response.data.products || response.data || [];
            setProducts(allProducts);
        } catch (error) {
            console.error('Unable to load products', error);
        }
    };

    const handleInput = (key, value, index) => {
        setFormData((prev) => {
            if (key === 'imageFiles') {
                const imageFiles = [...prev.imageFiles];
                imageFiles[index] = value;
                return { ...prev, imageFiles };
            }
            return { ...prev, [key]: value };
        });
    };

    // எடிட் பட்டன் கிளிக் செய்யும்போது ஃபார்மில் விபரங்களை நிரப்ப:
    const handleEditClick = (p) => {
        setIsEditing(true);
        setEditId(p._id);
        setFormData({
            name: p.name || '',
            description: p.description || '',
            price: p.price || '',
            stock: p.stock || '',
            category: p.category || 'Sofa',
            brand: p.brand || '',
            imageFiles: [null]
        });
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' }); // ஃபார்ம் இருக்கும் மேல் பகுதிக்கு அழைத்துச் செல்ல
    };

    const resetForm = () => {
        setShowForm(false);
        setIsEditing(false);
        setEditId(null);
        setFormData({ name: '', description: '', price: '', stock: '', category: 'Sofa', brand: '', imageFiles: [null] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                // EDIT PRODUCT: பேக்-எண்டிற்கு அப்டேட் டேட்டாவை அனுப்புகிறது
                const updateData = {
                    name: formData.name,
                    description: formData.description,
                    price: Number(formData.price),
                    stock: Number(formData.stock),
                    category: formData.category,
                    brand: formData.brand
                };

                await axios.put(`http://localhost:5000/api/products/${editId}`, updateData);
                alert('Furniture Product Updated Successfully! ✏️🎉');
            } else {
                // ADD NEW PRODUCT: புதிய ப்ராடக்ட் ஆட் செய்கிறது
                const payload = new FormData();
                payload.append('name', formData.name);
                payload.append('description', formData.description);
                payload.append('price', formData.price);
                payload.append('stock', formData.stock);
                payload.append('category', formData.category);
                payload.append('brand', formData.brand);

                if (formData.imageFiles[0]) {
                    payload.append('files', formData.imageFiles[0]);
                }

                await axios.post('http://localhost:5000/api/products', payload, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                alert('Furniture Product Added Successfully! 🛋️🎉');
            }

            resetForm();
            loadProducts();
        } catch (error) {
            console.error('Operation failed:', error);
            // FIXED: சர்வர் கொடுக்கும் அசல் எர்ரர் மெசேஜை அலர்ட்டில் காட்டுகிறது!
            const serverMessage = error.response?.data?.message || error.message;
            alert(`Error: ${serverMessage}`);
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Inventory & Products</h2>
                <button
                    onClick={() => { if (showForm) resetForm(); else setShowForm(true); }}
                    className="rounded-full bg-black text-white px-6 py-3 font-bold hover:bg-yellow-500 hover:text-black transition shadow-md"
                >
                    {showForm ? 'Close Form' : '+ Add Furniture'}
                </button>
            </div>

            {showForm && (
                <div className="mb-8 rounded-3xl bg-white p-8 shadow-2xl border border-gray-100">
                    <h3 className="text-xl font-bold mb-6 text-yellow-600 border-b pb-2">
                        {isEditing ? 'Edit Furniture Details ✏️' : 'New Furniture Specification 🛋️'}
                    </h3>
                    <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">

                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Product Name</label>
                            <input required value={formData.name} onChange={(e) => handleInput('name', e.target.value)} className="w-full rounded-2xl border p-4 outline-none focus:border-yellow-500 bg-gray-50 font-medium" placeholder="e.g., Luxury Wooden Sofa" />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Brand Name</label>
                            <input required value={formData.brand} onChange={(e) => handleInput('brand', e.target.value)} className="w-full rounded-2xl border p-4 outline-none focus:border-yellow-500 bg-gray-50 font-medium" placeholder="e.g., CP Premium" />
                        </div>

                        {/* REQ FIXED: CATEGORY SELECT OPTION DROPDOWN */}
                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Select Category / வகை</label>
                            <select
                                required
                                value={formData.category}
                                onChange={(e) => handleInput('category', e.target.value)}
                                className="w-full rounded-2xl border p-4 outline-none focus:border-yellow-500 bg-gray-50 bg-white font-bold text-gray-700 cursor-pointer"
                            >
                                {categories.map((cat, index) => (
                                    <option key={index} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Price (₹)</label>
                                <input required type="number" value={formData.price} onChange={(e) => handleInput('price', e.target.value)} className="w-full rounded-2xl border p-4 outline-none focus:border-yellow-500 bg-gray-50 font-bold" placeholder="₹" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Stock Qty</label>
                                <input required type="number" value={formData.stock} onChange={(e) => handleInput('stock', e.target.value)} className="w-full rounded-2xl border p-4 outline-none focus:border-yellow-500 bg-gray-50 font-bold" placeholder="Units" />
                            </div>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Description</label>
                            <textarea required value={formData.description} onChange={(e) => handleInput('description', e.target.value)} className="w-full rounded-2xl border p-4 outline-none focus:border-yellow-500 bg-gray-50 font-medium" placeholder="Wood quality, dimensions..." rows="3" />
                        </div>

                        {/* இமேஜ் அப்லோடு ஆப்ஷன் (புது ப்ராடக்ட் ஆட் செய்யும்போது மட்டும் காட்டும்) */}
                        {!isEditing && (
                            <div className="md:col-span-2">
                                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Product Photo</label>
                                <label className="flex flex-col rounded-2xl border border-dashed border-gray-300 p-4 text-sm text-gray-600 bg-gray-50 cursor-pointer hover:border-yellow-500">
                                    Upload Furniture Image
                                    <input type="file" accept="image/*" onChange={(e) => handleInput('imageFiles', e.target.files[0] || null, 0)} className="mt-2 text-xs" />
                                </label>
                            </div>
                        )}

                        <button type="submit" className="md:col-span-2 rounded-full bg-yellow-500 text-black font-black px-6 py-4 shadow-lg hover:bg-black hover:text-white transition duration-300 uppercase tracking-wider">
                            {isEditing ? 'Update Furniture Details' : 'Save Product to Marketplace'}
                        </button>
                    </form>
                </div>
            )}

            <div className="rounded-3xl bg-white p-6 shadow-xl border border-gray-100 overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b text-gray-500 text-sm">
                            <th className="py-3 text-left">Product Name</th>
                            <th className="py-3 text-left">Category</th>
                            <th className="py-3 text-left">Stock</th>
                            <th className="py-3 text-left">Price</th>
                            <th className="py-3 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-700 font-medium">
                        {products.length === 0 ? (
                            <tr><td colSpan="5" className="py-8 text-center text-gray-400">No products found in database</td></tr>
                        ) : (
                            products.map((p) => (
                                <tr key={p._id} className="border-b hover:bg-gray-50 transition">
                                    <td className="py-4 font-bold">
                                        <Link to={`/product/${p.slug || p._id}`} className="text-blue-600 hover:text-yellow-600 hover:underline">
                                            {p.name} 🔗
                                        </Link>
                                    </td>
                                    <td className="py-4 text-sm text-gray-500">
                                        <span className="bg-gray-100 px-3 py-1 rounded-full font-bold text-xs">{p.category || 'Furniture'}</span>
                                    </td>
                                    <td className="py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${p.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                            {p.stock} Units
                                        </span>
                                    </td>
                                    <td className="py-4 font-black text-gray-900">₹{p.price}</td>
                                    <td className="py-4 text-center">
                                        <button
                                            onClick={() => handleEditClick(p)}
                                            className="text-yellow-600 hover:text-black font-bold border border-yellow-500 px-4 py-1.5 rounded-xl hover:bg-yellow-100 transition"
                                        >
                                            Edit ✏️
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function AdminPage() {
    return (
        <div className="container mx-auto px-4 py-8 min-h-screen bg-gray-50">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <nav className="lg:col-span-1">
                    <div className="rounded-3xl bg-white p-6 shadow-xl sticky top-24 border border-gray-100">
                        <h3 className="font-black text-gray-900 mb-4 border-b pb-2 text-lg">CP FURNITURE</h3>
                        <nav className="space-y-1">
                            <Link to="/admin" className="block px-4 py-3 rounded-full text-gray-600 font-bold hover:bg-yellow-500 hover:text-black transition">Dashboard</Link>
                            <Link to="/admin/products" className="block px-4 py-3 rounded-full text-gray-600 font-bold hover:bg-yellow-500 hover:text-black transition">Products Management</Link>
                        </nav>
                    </div>
                </nav>
                <div className="lg:col-span-3">
                    <Routes>
                        <Route path="/" element={<AdminDashboard />} />
                        <Route path="/products" element={<ProductManagement />} />
                    </Routes>
                </div>
            </div>
        </div>
    );
}

export default AdminPage;