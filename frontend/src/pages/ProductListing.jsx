import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import api from '../utils/api';
import './ProductListing.css';

const ProductListing = () => {
    const { category } = useParams();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, [category]);

    const fetchProducts = async () => {
        try {
            const response = await api.get(`/products/category/${category}`);
            setProducts(response.data.products);
        } catch (error) {
            toast.error('Failed to load products');
        } finally {
            setLoading(false);
        }
    };

    const addToCart = async (productId) => {
        try {
            await api.post('/cart/add', { productId, quantity: 1 });
            toast.success('Added to cart!');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add to cart');
        }
    };

    const buyNow = async (product) => {
        try {
            await api.post('/cart/add', { productId: product._id, quantity: 1 });
            navigate('/order-review', {
                state: {
                    products: [{
                        productId: product._id,
                        name: product.name,
                        price: product.price,
                        quantity: 1,
                        image: product.image
                    }],
                    totalAmount: product.price
                }
            });
        } catch (error) {
            toast.error('Failed to proceed');
        }
    };

    const getCategoryTitle = () => {
        const titles = {
            gold: 'Gold Anklets',
            rosegold: 'Rose Gold Anklets',
            silver: 'Silver Anklets',
            traditional: 'Traditional Anklets'
        };
        return titles[category] || 'Products';
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="product-listing-page">
            <header className="page-header">
                <div className="container">
                    <button onClick={() => navigate('/buyer/dashboard')} className="btn btn-outline">
                        ← Back to Dashboard
                    </button>
                    <h1 className="gradient-text">{getCategoryTitle()}</h1>
                    <button onClick={() => navigate('/cart')} className="btn btn-primary">
                        🛒 View Cart
                    </button>
                </div>
            </header>

            <main className="products-main">
                <div className="container">
                    {products.length === 0 ? (
                        <div className="no-products">
                            <p>No products found in this category.</p>
                        </div>
                    ) : (
                        <div className="products-grid">
                            {products.map((product, index) => (
                                <motion.div
                                    key={product._id}
                                    className="product-card"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.05, duration: 0.3 }}
                                >
                                    <div className="product-image">
                                        <img src={product.image} alt={product.name} />
                                        <button
                                            className="buy-now-btn"
                                            onClick={() => buyNow(product)}
                                        >
                                            Buy Now
                                        </button>
                                    </div>

                                    <div className="product-info">
                                        <h3>{product.name}</h3>
                                        <p className="product-description">{product.description}</p>
                                        <div className="product-footer">
                                            <span className="product-price">₹{product.price.toLocaleString()}</span>
                                            <button
                                                className="btn btn-primary btn-sm"
                                                onClick={() => addToCart(product._id)}
                                            >
                                                Add to Cart
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default ProductListing;
