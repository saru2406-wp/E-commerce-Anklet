import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './OrderConfirmation.css';

const OrderConfirmation = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { order, payment } = location.state || {};
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (!order) {
        navigate('/buyer/dashboard');
        return null;
    }

    return (
        <div className="order-confirmation-page">
            {/* Success Notification Banner */}
            <div className="notification-banner">
                <div className="container">
                    <div className="notification-content">
                        <div className="notification-icon">✅</div>
                        <div className="notification-text">
                            <h3>Order Confirmed!</h3>
                            <p>We've sent a confirmation email to <strong>{user.email}</strong></p>
                            <p className="order-id-text">Order ID: <strong>#{order._id.slice(-8).toUpperCase()}</strong></p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container">
                <motion.div
                    className="confirmation-card"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Success Animation */}
                    <motion.div
                        className="success-icon"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    >
                        ✓
                    </motion.div>

                    <h1 className="gradient-text">Order Confirmed!</h1>
                    <p className="confirmation-message">
                        Thank you for your purchase. Your order has been placed successfully.
                    </p>

                    <div className="order-details">
                        <div className="detail-row">
                            <span className="label">Order ID:</span>
                            <span className="value">{order._id}</span>
                        </div>

                        <div className="detail-row">
                            <span className="label">Payment Method:</span>
                            <span className="value capitalize">{order.paymentMethod}</span>
                        </div>

                        <div className="detail-row">
                            <span className="label">Payment Status:</span>
                            <span className={`status ${order.paymentStatus}`}>
                                {order.paymentStatus}
                            </span>
                        </div>

                        {payment?.transactionId && (
                            <div className="detail-row">
                                <span className="label">Transaction ID:</span>
                                <span className="value">{payment.transactionId}</span>
                            </div>
                        )}

                        <div className="detail-row">
                            <span className="label">Total Amount:</span>
                            <span className="value total">₹{order.totalAmount.toLocaleString()}</span>
                        </div>

                        <div className="detail-row">
                            <span className="label">Order Date:</span>
                            <span className="value">
                                {new Date(order.orderDate).toLocaleDateString('en-IN', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </span>
                        </div>
                    </div>

                    <div className="order-items-section">
                        <h3>Order Items</h3>
                        <div className="items-list">
                            {order.products.map((item, index) => (
                                <div key={index} className="confirmation-item">
                                    <div className="item-info">
                                        <h4>{item.name}</h4>
                                        <p>Quantity: {item.quantity}</p>
                                    </div>
                                    <p className="item-price">₹{(item.price * item.quantity).toLocaleString()}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="shipping-info">
                        <h3>Shipping Address</h3>
                        <p>{order.shippingAddress}</p>
                    </div>

                    <div className="action-buttons">
                        <button
                            onClick={() => navigate('/buyer/dashboard')}
                            className="btn btn-primary"
                        >
                            Continue Shopping
                        </button>
                        <button
                            onClick={() => window.print()}
                            className="btn btn-outline"
                        >
                            Print Receipt
                        </button>
                    </div>

                    <div className="thank-you-note">
                        <p>🎉 Your beautiful anklets will be delivered soon!</p>
                        <p>We'll send you updates via email and SMS.</p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default OrderConfirmation;
