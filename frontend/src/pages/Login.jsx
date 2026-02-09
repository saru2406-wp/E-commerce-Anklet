import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import './Login.css';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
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
            const response = await api.post('/auth/login', formData);

            console.log('Login response:', response.data); // Debug log

            // Store token and user data
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));

            toast.success('Login successful!');

            // Redirect based on role
            const role = response.data.user.role || 'buyer'; // Default to buyer if no role
            console.log('User role:', role); // Debug log

            const dashboardRoutes = {
                buyer: '/buyer/dashboard',
                seller: '/seller/dashboard',
                admin: '/admin/dashboard'
            };

            const targetRoute = dashboardRoutes[role] || '/buyer/dashboard';
            console.log('Redirecting to:', targetRoute); // Debug log

            setTimeout(() => {
                navigate(targetRoute);
            }, 1000);
        } catch (error) {
            console.error('Login error:', error); // Debug log
            toast.error(error.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-card">
                    <div className="login-header">
                        <h1 className="gradient-text">Welcome Back</h1>
                        <p className="subtitle">Login to explore our collection</p>
                    </div>

                    <form onSubmit={handleSubmit}>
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
                                placeholder="Enter your password"
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-full"
                            disabled={loading}
                        >
                            {loading ? 'Logging in...' : 'Login'}
                        </button>
                    </form>

                    <p className="signup-link">
                        Don't have an account? <a href="/signup">Sign up here</a>
                    </p>
                </div>

                <div className="login-decoration">
                    <div className="circle circle-1"></div>
                    <div className="circle circle-2"></div>
                    <div className="circle circle-3"></div>
                </div>
            </div>
        </div>
    );
};

export default Login;
