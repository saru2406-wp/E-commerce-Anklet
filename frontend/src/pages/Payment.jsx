import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import './Payment.css';

const Payment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { products, totalAmount, buyNow, deliveryAddress } = location.state || {};

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const shippingAddress = deliveryAddress || {
        name: user.name,
        phone: user.phone,
        address: user.address
    };

    const [paymentMethod, setPaymentMethod] = useState('upi');
    const [loading, setLoading] = useState(false);
    const [paymentDetails, setPaymentDetails] = useState({
        upiId: '',
        cardNumber: '',
        cardName: '',
        cardExpiry: '',
        cardCvv: ''
    });

    const handleChange = (e) => {
        setPaymentDetails({
            ...paymentDetails,
            [e.target.name]: e.target.value
        });
    };

    const handlePayment = async () => {
        if (!products || products.length === 0) {
            toast.error('No products to checkout');
            return;
        }

        // Validate payment details
        if (paymentMethod === 'upi' && !paymentDetails.upiId) {
            toast.error('Please enter UPI ID');
            return;
        }

        if (paymentMethod === 'card') {
            if (!paymentDetails.cardNumber || !paymentDetails.cardName ||
                !paymentDetails.cardExpiry || !paymentDetails.cardCvv) {
                toast.error('Please fill all card details');
                return;
            }
        }

        setLoading(true);

        try {
            const orderData = {
                products: products.map(p => ({
                    productId: p.productId,
                    name: p.name,
                    price: p.price,
                    quantity: p.quantity
                })),
                totalAmount,
                paymentMethod,
                shippingAddress: `${shippingAddress.name}, ${shippingAddress.address}${shippingAddress.city ? `, ${shippingAddress.city}, ${shippingAddress.state} - ${shippingAddress.pincode}` : ''}`
            };

            const response = await api.post('/orders/create', orderData);

            toast.success('Order placed successfully!');

            setTimeout(() => {
                navigate('/order-confirmation', {
                    state: {
                        order: response.data.order,
                        payment: response.data.payment
                    }
                });
            }, 1000);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Payment failed');
        } finally {
            setLoading(false);
        }
    };

    if (!products || products.length === 0) {
        return (
            <div className="payment-page">
                <div className="container">
                    <div className="empty-state">
                        <h2>No items to checkout</h2>
                        <button onClick={() => navigate('/dashboard')} className="btn btn-primary">
                            Browse Products
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="payment-page">
            <header className="page-header">
                <div className="container">
                    <button onClick={() => navigate(-1)} className="btn btn-outline">
                        ← Back
                    </button>
                    <h1 className="gradient-text">Checkout</h1>
                    <div></div>
                </div>
            </header>

            <main className="payment-main">
                <div className="container">
                    <div className="payment-content">
                        {/* Order Details */}
                        <div className="order-section">
                            <div className="section-card">
                                <h2>Shipping Address</h2>
                                <div className="address-box">
                                    <p><strong>{shippingAddress.name}</strong></p>
                                    <p>{shippingAddress.address}</p>
                                    <p>Phone: {shippingAddress.phone}</p>
                                    {shippingAddress.city && (
                                        <p>{shippingAddress.city}, {shippingAddress.state} - {shippingAddress.pincode}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="section-card">
                            <h2>Order Items</h2>
                            <div className="order-items">
                                {products.map((item, index) => (
                                    <div key={index} className="order-item">
                                        <img src={item.image} alt={item.name} />
                                        <div className="item-details">
                                            <h4>{item.name}</h4>
                                            <p>Quantity: {item.quantity}</p>
                                        </div>
                                        <p className="item-price">₹{(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="section-card">
                            <h2>Payment Method</h2>

                            <div className="payment-methods">
                                <label className={`payment-option ${paymentMethod === 'upi' ? 'active' : ''}`}>
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="upi"
                                        checked={paymentMethod === 'upi'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span>💳 UPI</span>
                                </label>

                                <label className={`payment-option ${paymentMethod === 'card' ? 'active' : ''}`}>
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="card"
                                        checked={paymentMethod === 'card'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span>💳 Credit/Debit Card</span>
                                </label>

                                <label className={`payment-option ${paymentMethod === 'cod' ? 'active' : ''}`}>
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="cod"
                                        checked={paymentMethod === 'cod'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span>💵 Cash on Delivery</span>
                                </label>
                            </div>

                            {/* Payment Details Forms */}
                            {paymentMethod === 'upi' && (
                                <div className="payment-form">
                                    <div className="input-group">
                                        <label>UPI ID</label>
                                        <input
                                            type="text"
                                            name="upiId"
                                            value={paymentDetails.upiId}
                                            onChange={handleChange}
                                            placeholder="yourname@upi"
                                        />
                                    </div>
                                </div>
                            )}

                            {paymentMethod === 'card' && (
                                <div className="payment-form">
                                    <div className="input-group">
                                        <label>Card Number</label>
                                        <input
                                            type="text"
                                            name="cardNumber"
                                            value={paymentDetails.cardNumber}
                                            onChange={handleChange}
                                            placeholder="1234 5678 9012 3456"
                                            maxLength="19"
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label>Cardholder Name</label>
                                        <input
                                            type="text"
                                            name="cardName"
                                            value={paymentDetails.cardName}
                                            onChange={handleChange}
                                            placeholder="Name on card"
                                        />
                                    </div>
                                    <div className="input-row">
                                        <div className="input-group">
                                            <label>Expiry Date</label>
                                            <input
                                                type="text"
                                                name="cardExpiry"
                                                value={paymentDetails.cardExpiry}
                                                onChange={handleChange}
                                                placeholder="MM/YY"
                                                maxLength="5"
                                            />
                                        </div>
                                        <div className="input-group">
                                            <label>CVV</label>
                                            <input
                                                type="text"
                                                name="cardCvv"
                                                value={paymentDetails.cardCvv}
                                                onChange={handleChange}
                                                placeholder="123"
                                                maxLength="3"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {paymentMethod === 'cod' && (
                                <div className="cod-info">
                                    <p>💡 Pay when you receive your order</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="summary-section">
                        <div className="section-card summary-card">
                            <h2>Order Summary</h2>

                            <div className="summary-row">
                                <span>Subtotal</span>
                                <span>₹{totalAmount.toLocaleString()}</span>
                            </div>

                            <div className="summary-row">
                                <span>Shipping</span>
                                <span className="free">FREE</span>
                            </div>

                            <div className="summary-row">
                                <span>Tax</span>
                                <span>₹0</span>
                            </div>

                            <div className="summary-divider"></div>

                            <div className="summary-row total">
                                <span>Total</span>
                                <span>₹{totalAmount.toLocaleString()}</span>
                            </div>

                            <button
                                className="btn btn-primary btn-full"
                                onClick={handlePayment}
                                disabled={loading}
                            >
                                {loading ? 'Processing...' : `Pay ₹${totalAmount.toLocaleString()}`}
                            </button>

                            <div className="secure-payment">
                                <p>🔒 Secure payment</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Payment;
