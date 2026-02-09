import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import api from '../utils/api';
import './Signup.css';

const Signup = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Get role from URL query parameter or default to buyer
    const searchParams = new URLSearchParams(location.search);
    const roleFromUrl = searchParams.get('role') || 'buyer';

    const [animationComplete, setAnimationComplete] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: roleFromUrl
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

        if (formData.password !== formData.confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            const response = await api.post('/auth/signup', formData);
            toast.success(response.data.message || 'Signup successful!');
            setTimeout(() => {
                navigate('/login');
            }, 1500);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Signup failed');
        } finally {
            setLoading(false);
        }
    };

    const getRoleTitle = () => {
        const titles = {
            buyer: 'Buyer',
            seller: 'Seller',
            admin: 'Admin'
        };
        return titles[formData.role] || 'Buyer';
    };

    const getRoleDescription = () => {
        const descriptions = {
            buyer: 'Shop beautiful anklets',
            seller: 'Sell your products',
            admin: 'Manage the platform'
        };
        return descriptions[formData.role] || 'Join our exclusive anklet collection';
    };

    return (
        <div className="signup-page">
            {/* Animation Container */}
            <div className="animation-container">
                {/* Girl walking in from left */}
                <motion.div
                    className="girl-character"
                    initial={{ x: -300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                >
                    <img src="/girl-character.png" alt="Girl" />
                </motion.div>

                {/* Accessory box appears and opens */}
                <motion.div
                    className="accessory-box"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.5, duration: 0.8, ease: "backOut" }}
                >
                    <motion.div
                        className="box-lid"
                        initial={{ rotateX: 0 }}
                        animate={{ rotateX: -120 }}
                        transition={{ delay: 2.3, duration: 0.8 }}
                        onAnimationComplete={() => setAnimationComplete(true)}
                    >
                        <img src="/accessory-box.png" alt="Accessory Box" />
                    </motion.div>

                    {/* Sparkles */}
                    <motion.div
                        className="sparkles"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2.8, duration: 0.5 }}
                    >
                        ✨
                    </motion.div>
                </motion.div>
            </div>

            {/* Signup Form - appears after animation */}
            <motion.div
                className="signup-form-container"
                initial={{ opacity: 0, y: 50 }}
                animate={{
                    opacity: animationComplete ? 1 : 0,
                    y: animationComplete ? 0 : 50
                }}
                transition={{ duration: 0.8 }}
            >
                <div className="signup-card">
                    <h1 className="gradient-text">Create {getRoleTitle()} Account</h1>
                    <p className="subtitle">{getRoleDescription()}</p>

                    {/* Role Selection */}
                    <div className="role-selector">
                        <button
                            type="button"
                            className={`role-btn ${formData.role === 'buyer' ? 'active' : ''}`}
                            onClick={() => setFormData({ ...formData, role: 'buyer' })}
                        >
                            🛍️ Buyer
                        </button>
                        <button
                            type="button"
                            className={`role-btn ${formData.role === 'seller' ? 'active' : ''}`}
                            onClick={() => setFormData({ ...formData, role: 'seller' })}
                        >
                            🏪 Seller
                        </button>
                        <button
                            type="button"
                            className={`role-btn ${formData.role === 'admin' ? 'active' : ''}`}
                            onClick={() => setFormData({ ...formData, role: 'admin' })}
                        >
                            👑 Admin
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="Enter your full name"
                            />
                        </div>

                        <div className="input-group">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                                placeholder="Enter your phone number"
                            />
                        </div>

                        <div className="input-group">
                            <label>Address</label>
                            <textarea
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                required
                                placeholder="Enter your address"
                                rows="3"
                            />
                        </div>

                        <div className="input-group">
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="Enter your email"
                            />
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                minLength="6"
                                placeholder="Create a password (min 6 characters)"
                            />
                        </div>

                        <div className="input-group">
                            <label>Confirm Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                placeholder="Confirm your password"
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-full"
                            disabled={loading}
                        >
                            {loading ? 'Creating Account...' : `Sign Up as ${getRoleTitle()}`}
                        </button>
                    </form>

                    <p className="login-link">
                        Already have an account? <a href="/login">Login here</a>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Signup;
