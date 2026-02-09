import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import './AddProduct.css';

const AddProduct = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const [formData, setFormData] = useState({
        name: '',
        category: 'gold',
        price: '',
        image: '',
        description: '',
        stock: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const productData = {
                ...formData,
                price: parseFloat(formData.price),
                stock: parseInt(formData.stock)
            };

            await api.post('/products', productData);
            toast.success('Product added successfully!');

            setTimeout(() => {
                navigate('/seller/dashboard');
            }, 1500);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add product');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="add-product-page">
            <header className="dashboard-header">
                <div className="container">
                    <div className="header-content">
                        <h1 className="gradient-text">Add New Product</h1>
                        <div className="user-menu">
                            <span>Welcome, {user.name}!</span>
                            <button onClick={() => navigate('/seller/dashboard')} className="btn btn-outline">
                                ← Back to Dashboard
                            </button>
                            <button onClick={handleLogout} className="btn btn-secondary">
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="add-product-main">
                <div className="container">
                    <div className="form-card">
                        <h2>Product Details</h2>
                        <p className="form-subtitle">Fill in the details to list your product</p>

                        <form onSubmit={handleSubmit}>
                            <div className="input-group">
                                <label>Product Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g., Elegant Gold Anklet"
                                />
                            </div>

                            <div className="input-group">
                                <label>Category *</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="gold">Gold Anklets</option>
                                    <option value="rosegold">Rose Gold Anklets</option>
                                    <option value="silver">Silver Anklets</option>
                                    <option value="traditional">Traditional Anklets</option>
                                </select>
                            </div>

                            <div className="input-row">
                                <div className="input-group">
                                    <label>Price (₹) *</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        required
                                        min="0"
                                        step="0.01"
                                        placeholder="e.g., 9999"
                                    />
                                </div>

                                <div className="input-group">
                                    <label>Stock Quantity *</label>
                                    <input
                                        type="number"
                                        name="stock"
                                        value={formData.stock}
                                        onChange={handleChange}
                                        required
                                        min="1"
                                        placeholder="e.g., 10"
                                    />
                                </div>
                            </div>

                            <div className="input-group">
                                <label>Image URL *</label>
                                <input
                                    type="url"
                                    name="image"
                                    value={formData.image}
                                    onChange={handleChange}
                                    required
                                    placeholder="https://example.com/image.jpg"
                                />
                                <small>Provide a direct link to the product image</small>
                            </div>

                            <div className="input-group">
                                <label>Description *</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                    rows="4"
                                    placeholder="Describe your product..."
                                />
                            </div>

                            <div className="form-actions">
                                <button
                                    type="button"
                                    onClick={() => navigate('/seller/dashboard')}
                                    className="btn btn-outline"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={loading}
                                >
                                    {loading ? 'Adding Product...' : 'Add Product'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AddProduct;
