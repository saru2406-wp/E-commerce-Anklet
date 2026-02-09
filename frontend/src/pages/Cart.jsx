import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import './Cart.css';

const Cart = () => {
    const navigate = useNavigate();
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            const response = await api.get('/cart');
            setCart(response.data.cart);
        } catch (error) {
            toast.error('Failed to load cart');
        } finally {
            setLoading(false);
        }
    };

    const updateQuantity = async (productId, newQuantity) => {
        if (newQuantity < 1) return;

        try {
            const response = await api.put('/cart/update', {
                productId,
                quantity: newQuantity
            });
            setCart(response.data.cart);
            toast.success('Cart updated');
        } catch (error) {
            toast.error('Failed to update cart');
        }
    };

    const removeItem = async (productId) => {
        try {
            const response = await api.delete(`/cart/remove/${productId}`);
            setCart(response.data.cart);
            toast.success('Item removed from cart');
        } catch (error) {
            toast.error('Failed to remove item');
        }
    };

    const calculateTotal = () => {
        if (!cart || !cart.products) return 0;
        return cart.products.reduce((sum, item) => {
            return sum + (item.productId.price * item.quantity);
        }, 0);
    };

    const proceedToCheckout = () => {
        if (!cart || cart.products.length === 0) {
            toast.error('Your cart is empty');
            return;
        }

        const products = cart.products.map(item => ({
            productId: item.productId._id,
            name: item.productId.name,
            price: item.productId.price,
            quantity: item.quantity,
            image: item.productId.image
        }));

        navigate('/order-review', {
            state: {
                products,
                totalAmount: calculateTotal()
            }
        });
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <header className="page-header">
                <div className="container">
                    <button onClick={() => navigate('/buyer/dashboard')} className="btn btn-outline">
                        ← Continue Shopping
                    </button>
                    <h1 className="gradient-text">Shopping Cart</h1>
                    <div></div>
                </div>
            </header>

            <main className="cart-main">
                <div className="container">
                    {!cart || cart.products.length === 0 ? (
                        <div className="empty-cart">
                            <h2>Your cart is empty</h2>
                            <p>Add some beautiful anklets to your cart!</p>
                            <button
                                onClick={() => navigate('/dashboard')}
                                className="btn btn-primary"
                            >
                                Browse Collections
                            </button>
                        </div>
                    ) : (
                        <div className="cart-content">
                            <div className="cart-items">
                                {cart.products.map((item) => (
                                    <div key={item.productId._id} className="cart-item">
                                        <img
                                            src={item.productId.image}
                                            alt={item.productId.name}
                                            className="cart-item-image"
                                        />

                                        <div className="cart-item-details">
                                            <h3>{item.productId.name}</h3>
                                            <p className="cart-item-price">
                                                ₹{item.productId.price.toLocaleString()}
                                            </p>
                                        </div>

                                        <div className="cart-item-actions">
                                            <div className="quantity-controls">
                                                <button
                                                    onClick={() => updateQuantity(item.productId._id, item.quantity - 1)}
                                                    disabled={item.quantity <= 1}
                                                >
                                                    -
                                                </button>
                                                <span>{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.productId._id, item.quantity + 1)}
                                                >
                                                    +
                                                </button>
                                            </div>

                                            <p className="item-total">
                                                ₹{(item.productId.price * item.quantity).toLocaleString()}
                                            </p>

                                            <button
                                                className="remove-btn"
                                                onClick={() => removeItem(item.productId._id)}
                                            >
                                                🗑️ Remove
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="cart-summary">
                                <h2>Order Summary</h2>

                                <div className="summary-row">
                                    <span>Subtotal</span>
                                    <span>₹{calculateTotal().toLocaleString()}</span>
                                </div>

                                <div className="summary-row">
                                    <span>Shipping</span>
                                    <span className="free">FREE</span>
                                </div>

                                <div className="summary-divider"></div>

                                <div className="summary-row total">
                                    <span>Total</span>
                                    <span>₹{calculateTotal().toLocaleString()}</span>
                                </div>

                                <button
                                    className="btn btn-primary btn-full"
                                    onClick={proceedToCheckout}
                                >
                                    Proceed to Checkout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Cart;
