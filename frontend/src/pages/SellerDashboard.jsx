import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './SellerDashboard.css';

const SellerDashboard = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="seller-dashboard-page">
            <header className="dashboard-header">
                <div className="container">
                    <div className="header-content">
                        <h1 className="gradient-text">Seller Dashboard</h1>
                        <div className="user-menu">
                            <span>Welcome, {user.name}!</span>
                            <button onClick={handleLogout} className="btn btn-secondary">
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="dashboard-main">
                <div className="container">
                    <div className="welcome-section">
                        <h2>Manage Your Products</h2>
                        <p>Add, edit, and manage your anklet listings</p>
                    </div>

                    <div className="seller-stats">
                        <div className="stat-card">
                            <h3>📦 Total Products</h3>
                            <p className="stat-value">0</p>
                        </div>
                        <div className="stat-card">
                            <h3>📊 Total Sales</h3>
                            <p className="stat-value">₹0</p>
                        </div>
                        <div className="stat-card">
                            <h3>⭐ Ratings</h3>
                            <p className="stat-value">0</p>
                        </div>
                    </div>

                    <div className="seller-actions">
                        <motion.button
                            className="action-card"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => navigate('/seller/add-product')}
                        >
                            <span className="action-icon">➕</span>
                            <h3>Add New Product</h3>
                            <p>List a new anklet for sale</p>
                        </motion.button>

                        <motion.button
                            className="action-card"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <span className="action-icon">📋</span>
                            <h3>My Products</h3>
                            <p>View and manage your listings</p>
                        </motion.button>

                        <motion.button
                            className="action-card"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <span className="action-icon">💰</span>
                            <h3>Orders</h3>
                            <p>View customer orders</p>
                        </motion.button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SellerDashboard;
