import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Dashboard.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    console.log('Dashboard rendering - User:', user);

    const categories = [
        {
            id: 'gold',
            name: 'Gold Anklets',
            description: 'Timeless elegance in pure gold',
            icon: '✨',
            gradient: 'linear-gradient(135deg, #FFD700, #FFA500)'
        },
        {
            id: 'rosegold',
            name: 'Rose Gold Anklets',
            description: 'Modern charm with romantic hues',
            icon: '🌸',
            gradient: 'linear-gradient(135deg, #B76E79, #E8A0A0)'
        },
        {
            id: 'silver',
            name: 'Silver Anklets',
            description: 'Classic beauty at affordable prices',
            icon: '💎',
            gradient: 'linear-gradient(135deg, #C0C0C0, #E8E8E8)'
        },
        {
            id: 'traditional',
            name: 'Traditional Anklets',
            description: 'Heritage designs for special occasions',
            icon: '🪔',
            gradient: 'linear-gradient(135deg, #D4AF37, #F4E4C1)'
        }
    ];

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="dashboard-page">
            <header className="dashboard-header">
                <div className="container">
                    <div className="header-content">
                        <h1 className="gradient-text">Anklet Collection</h1>
                        <div className="user-menu">
                            <span>Welcome, {user.name}!</span>
                            <button onClick={() => navigate('/cart')} className="btn btn-outline">
                                🛒 Cart
                            </button>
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
                        <h2>Explore Our Collections</h2>
                        <p>Discover the perfect anklet to complement your style</p>
                    </div>

                    <div className="categories-grid">
                        {categories.map((category, index) => (
                            <motion.div
                                key={category.id}
                                className="category-card"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ y: -10, scale: 1.02 }}
                                onClick={() => navigate(`/products/${category.id}`)}
                            >
                                <div
                                    className="category-icon"
                                    style={{ background: category.gradient }}
                                >
                                    <span>{category.icon}</span>
                                </div>
                                <h3>{category.name}</h3>
                                <p>{category.description}</p>
                                <button className="btn btn-primary">
                                    Browse Collection →
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
