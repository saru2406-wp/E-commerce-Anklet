import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ProtectedRoute from './components/ProtectedRoute';
import Signup from './pages/Signup';
import Login from './pages/Login';
import TestRedirect from './pages/TestRedirect';
import Dashboard from './pages/Dashboard';
import SellerDashboard from './pages/SellerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AddProduct from './pages/AddProduct';
import ManageUsers from './pages/ManageUsers';
import ProductListing from './pages/ProductListing';
import Cart from './pages/Cart';
import OrderReview from './pages/OrderReview';
import Payment from './pages/Payment';
import OrderConfirmation from './pages/OrderConfirmation';

function App() {
    return (
        <Router>
            <div className="App">
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Navigate to="/signup" replace />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/test-redirect" element={<TestRedirect />} />

                    {/* Buyer Routes */}
                    <Route
                        path="/buyer/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={['buyer']}>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/products/:category"
                        element={
                            <ProtectedRoute allowedRoles={['buyer']}>
                                <ProductListing />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/cart"
                        element={
                            <ProtectedRoute allowedRoles={['buyer']}>
                                <Cart />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/order-review"
                        element={
                            <ProtectedRoute allowedRoles={['buyer']}>
                                <OrderReview />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/payment"
                        element={
                            <ProtectedRoute allowedRoles={['buyer']}>
                                <Payment />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/order-confirmation"
                        element={
                            <ProtectedRoute allowedRoles={['buyer']}>
                                <OrderConfirmation />
                            </ProtectedRoute>
                        }
                    />

                    {/* Seller Routes */}
                    <Route
                        path="/seller/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={['seller']}>
                                <SellerDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/seller/add-product"
                        element={
                            <ProtectedRoute allowedRoles={['seller']}>
                                <AddProduct />
                            </ProtectedRoute>
                        }
                    />

                    {/* Admin Routes */}
                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute allowedRoles={['admin']}>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin/manage-users"
                        element={
                            <ProtectedRoute allowedRoles={['admin']}>
                                <ManageUsers />
                            </ProtectedRoute>
                        }
                    />

                    {/* Legacy route redirect */}
                    <Route path="/dashboard" element={<Navigate to="/buyer/dashboard" replace />} />

                    {/* 404 Route */}
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>

                {/* Toast Notifications */}
                <ToastContainer
                    position="top-right"
                    autoClose={3000}
                    hideProgressBar={false}
                    newestOnTop
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="light"
                />
            </div>
        </Router>
    );
}

export default App;
