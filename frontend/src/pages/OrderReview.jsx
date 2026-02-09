import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import './OrderReview.css';

const OrderReview = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { products, totalAmount } = location.state || {};

    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const [deliveryAddress, setDeliveryAddress] = useState({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
        pincode: '',
        city: '',
        state: ''
    });

    const [isEditingAddress, setIsEditingAddress] = useState(false);

    const handleChange = (e) => {
        setDeliveryAddress({
            ...deliveryAddress,
            [e.target.name]: e.target.value
        });
    };

    const handleProceedToPayment = () => {
        if (!deliveryAddress.name || !deliveryAddress.phone || !deliveryAddress.address) {
            toast.error('Please fill in all delivery address fields');
            return;
        }

        navigate('/payment', {
            state: {
                products,
                totalAmount,
                deliveryAddress
            }
        });
    };

    if (!products || products.length === 0) {
        return (
            <div className="order-review-page">
                <div className="container">
                    <div className="empty-state">
                        <h2>No items to review</h2>
                        <button onClick={() => navigate('/buyer/dashboard')} className="btn btn-primary">
                            Browse Products
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="order-review-page">
            <header className="page-header">
                <div className="container">
                    <button onClick={() => navigate(-1)} className="btn btn-outline">
                        ← Back
                    </button>
                    <h1 className="gradient-text">Review Your Order</h1>
                    <div></div>
                </div>
            </header>

            <main className="review-main">
                <div className="container">
                    <div className="review-content">
                        {/* Delivery Address Section */}
                        <div className="review-section">
                            <div className="section-card">
                                <div className="section-header">
                                    <h2>📍 Delivery Address</h2>
                                    <button
                                        className="btn btn-outline btn-sm"
                                        onClick={() => setIsEditingAddress(!isEditingAddress)}
                                    >
                                        {isEditingAddress ? 'Cancel' : 'Edit'}
                                    </button>
                                </div>

                                {isEditingAddress ? (
                                    <div className="address-form">
                                        <div className="input-group">
                                            <label>Full Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={deliveryAddress.name}
                                                onChange={handleChange}
                                                placeholder="Enter full name"
                                            />
                                        </div>
                                        <div className="input-group">
                                            <label>Phone Number</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={deliveryAddress.phone}
                                                onChange={handleChange}
                                                placeholder="Enter phone number"
                                            />
                                        </div>
                                        <div className="input-group">
                                            <label>Address</label>
                                            <textarea
                                                name="address"
                                                value={deliveryAddress.address}
                                                onChange={handleChange}
                                                placeholder="House No., Building Name, Street"
                                                rows="3"
                                            />
                                        </div>
                                        <div className="input-row">
                                            <div className="input-group">
                                                <label>Pincode</label>
                                                <input
                                                    type="text"
                                                    name="pincode"
                                                    value={deliveryAddress.pincode}
                                                    onChange={handleChange}
                                                    placeholder="Pincode"
                                                />
                                            </div>
                                            <div className="input-group">
                                                <label>City</label>
                                                <input
                                                    type="text"
                                                    name="city"
                                                    value={deliveryAddress.city}
                                                    onChange={handleChange}
                                                    placeholder="City"
                                                />
                                            </div>
                                        </div>
                                        <div className="input-group">
                                            <label>State</label>
                                            <input
                                                type="text"
                                                name="state"
                                                value={deliveryAddress.state}
                                                onChange={handleChange}
                                                placeholder="State"
                                            />
                                        </div>
                                        <button
                                            className="btn btn-primary"
                                            onClick={() => setIsEditingAddress(false)}
                                        >
                                            Save Address
                                        </button>
                                    </div>
                                ) : (
                                    <div className="address-display">
                                        <p><strong>{deliveryAddress.name}</strong></p>
                                        <p>{deliveryAddress.phone}</p>
                                        <p>{deliveryAddress.address}</p>
                                        {deliveryAddress.city && (
                                            <p>{deliveryAddress.city}, {deliveryAddress.state} - {deliveryAddress.pincode}</p>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Order Items Section */}
                            <div className="section-card">
                                <h2>📦 Order Items ({products.length})</h2>
                                <div className="review-items">
                                    {products.map((item, index) => (
                                        <div key={index} className="review-item">
                                            <img src={item.image} alt={item.name} />
                                            <div className="item-details">
                                                <h4>{item.name}</h4>
                                                <p>Quantity: {item.quantity}</p>
                                                <p className="item-price">₹{item.price.toLocaleString()} × {item.quantity}</p>
                                            </div>
                                            <p className="item-total">₹{(item.price * item.quantity).toLocaleString()}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="summary-section">
                            <div className="section-card summary-card">
                                <h2>Order Summary</h2>

                                <div className="summary-row">
                                    <span>Items ({products.length})</span>
                                    <span>₹{totalAmount.toLocaleString()}</span>
                                </div>

                                <div className="summary-row">
                                    <span>Delivery</span>
                                    <span className="free">FREE</span>
                                </div>

                                <div className="summary-divider"></div>

                                <div className="summary-row total">
                                    <span>Total Amount</span>
                                    <span>₹{totalAmount.toLocaleString()}</span>
                                </div>

                                <button
                                    className="btn btn-primary btn-full"
                                    onClick={handleProceedToPayment}
                                >
                                    Proceed to Payment
                                </button>

                                <div className="delivery-info">
                                    <p>📦 Estimated Delivery: 3-5 business days</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default OrderReview;
