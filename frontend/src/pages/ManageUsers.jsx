import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import './ManageUsers.css';

const ManageUsers = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); // all, buyer, seller

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await api.get('/admin/users');
            setUsers(response.data.users || []);
        } catch (error) {
            toast.error('Failed to load users');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const filteredUsers = users.filter(u => {
        if (filter === 'all') return u.role !== 'admin';
        return u.role === filter;
    });

    const buyerCount = users.filter(u => u.role === 'buyer').length;
    const sellerCount = users.filter(u => u.role === 'seller').length;

    return (
        <div className="manage-users-page">
            <header className="dashboard-header">
                <div className="container">
                    <div className="header-content">
                        <h1 className="gradient-text">Manage Users</h1>
                        <div className="user-menu">
                            <span>Welcome, {user.name}!</span>
                            <button onClick={() => navigate('/admin/dashboard')} className="btn btn-outline">
                                ← Back to Dashboard
                            </button>
                            <button onClick={handleLogout} className="btn btn-secondary">
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="manage-users-main">
                <div className="container">
                    {/* Stats Cards */}
                    <div className="user-stats">
                        <div className="stat-card">
                            <h3>👥 Total Users</h3>
                            <p className="stat-value">{users.length}</p>
                        </div>
                        <div className="stat-card">
                            <h3>🛍️ Buyers</h3>
                            <p className="stat-value">{buyerCount}</p>
                        </div>
                        <div className="stat-card">
                            <h3>🏪 Sellers</h3>
                            <p className="stat-value">{sellerCount}</p>
                        </div>
                    </div>

                    {/* Filter Buttons */}
                    <div className="filter-buttons">
                        <button
                            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                            onClick={() => setFilter('all')}
                        >
                            All Users
                        </button>
                        <button
                            className={`filter-btn ${filter === 'buyer' ? 'active' : ''}`}
                            onClick={() => setFilter('buyer')}
                        >
                            Buyers Only
                        </button>
                        <button
                            className={`filter-btn ${filter === 'seller' ? 'active' : ''}`}
                            onClick={() => setFilter('seller')}
                        >
                            Sellers Only
                        </button>
                    </div>

                    {/* Users Table */}
                    {loading ? (
                        <div className="loading-container">
                            <div className="spinner"></div>
                        </div>
                    ) : (
                        <div className="users-table-container">
                            <table className="users-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Role</th>
                                        <th>Joined</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredUsers.length === 0 ? (
                                        <tr>
                                            <td colSpan="5" className="no-data">No users found</td>
                                        </tr>
                                    ) : (
                                        filteredUsers.map((u) => (
                                            <tr key={u._id}>
                                                <td>{u.name}</td>
                                                <td>{u.email}</td>
                                                <td>{u.phone}</td>
                                                <td>
                                                    <span className={`role-badge ${u.role}`}>
                                                        {u.role === 'buyer' ? '🛍️' : '🏪'} {u.role}
                                                    </span>
                                                </td>
                                                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default ManageUsers;
