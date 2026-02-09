import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="admin-dashboard-page">
            <header className="dashboard-header">
                <div className="container">
                    <div className="header-content">
                        <h1 className="gradient-text">Admin Dashboard</h1>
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
                        <h2>Platform Management</h2>
                        <p>Manage users, products, and orders</p>
                    </div>

                    <div className="admin-stats">
                        <div className="stat-card">
                            <h3>👥 Total Users</h3>
                            <p className="stat-value">0</p>
                        </div>
                        <div className="stat-card">
                            <h3>📦 Total Products</h3>
                            <p className="stat-value">24</p>
                        </div>
                        <div className="stat-card">
                            <h3>🛒 Total Orders</h3>
                            <p className="stat-value">0</p>
                        </div>
                        <div className="stat-card">
                            <h3>💰 Revenue</h3>
                            <p className="stat-value">₹0</p>
                        </div>
                    </div>

                    <div className="admin-actions">
                        <motion.button
                            className="action-card"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => navigate('/admin/manage-users')}
                        >
                            <span className="action-icon">👥</span>
                            <h3>Manage Users</h3>
                            <p>View and manage all users</p>
                        </motion.button>

                        <motion.button
                            className="action-card"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <span className="action-icon">📦</span>
                            <h3>Manage Products</h3>
                            <p>Add, edit, or remove products</p>
                        </motion.button>

                        <motion.button
                            className="action-card"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <span className="action-icon">🛒</span>
                            <h3>View Orders</h3>
                            <p>Monitor all platform orders</p>
                        </motion.button>

                        <motion.button
                            className="action-card"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <span className="action-icon">📊</span>
                            <h3>Analytics</h3>
                            <p>View platform statistics</p>
                        </motion.button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
