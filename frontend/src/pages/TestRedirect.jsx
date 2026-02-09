import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import './TestRedirect.css';

const TestRedirect = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const token = localStorage.getItem('token');

    useEffect(() => {
        console.log('TestRedirect - User:', user);
        console.log('TestRedirect - Token:', !!token);
    }, []);

    const handleRedirect = () => {
        const role = user.role || 'buyer';
        const dashboardRoutes = {
            buyer: '/buyer/dashboard',
            seller: '/seller/dashboard',
            admin: '/admin/dashboard',
            user: '/buyer/dashboard' // Fallback
        };

        const targetRoute = dashboardRoutes[role];
        console.log('Manual redirect to:', targetRoute);
        navigate(targetRoute);
    };

    return (
        <div className="test-redirect-page">
            <div className="test-container">
                <h1>🔍 Debug Page</h1>

                <div className="debug-info">
                    <h2>User Information:</h2>
                    <pre>{JSON.stringify(user, null, 2)}</pre>

                    <h2>Token:</h2>
                    <p>{token ? '✅ Token exists' : '❌ No token'}</p>

                    <h2>Role:</h2>
                    <p><strong>{user.role || 'No role set'}</strong></p>
                </div>

                <div className="actions">
                    <button onClick={handleRedirect} className="btn btn-primary">
                        Try Manual Redirect to Dashboard
                    </button>

                    <button onClick={() => navigate('/buyer/dashboard')} className="btn btn-secondary">
                        Go to Buyer Dashboard
                    </button>

                    <button onClick={() => navigate('/seller/dashboard')} className="btn btn-secondary">
                        Go to Seller Dashboard
                    </button>

                    <button onClick={() => navigate('/admin/dashboard')} className="btn btn-secondary">
                        Go to Admin Dashboard
                    </button>

                    <button
                        onClick={() => {
                            localStorage.clear();
                            toast.success('Cleared localStorage');
                            navigate('/login');
                        }}
                        className="btn btn-outline"
                    >
                        Clear Storage & Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TestRedirect;
