import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    console.log('ProtectedRoute - Token:', !!token);
    console.log('ProtectedRoute - User:', user);
    console.log('ProtectedRoute - Allowed Roles:', allowedRoles);

    if (!token) {
        console.log('ProtectedRoute - No token, redirecting to login');
        return <Navigate to="/login" replace />;
    }

    // Normalize old 'user' role to 'buyer'
    let userRole = user.role;
    if (userRole === 'user') {
        userRole = 'buyer';
        // Update localStorage
        user.role = 'buyer';
        localStorage.setItem('user', JSON.stringify(user));
    }

    // If allowedRoles is specified, check if user's role is allowed
    if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
        console.log('ProtectedRoute - Role not allowed. User role:', userRole, 'Allowed:', allowedRoles);
        // Redirect to appropriate dashboard based on role
        const dashboardRoutes = {
            buyer: '/buyer/dashboard',
            seller: '/seller/dashboard',
            admin: '/admin/dashboard'
        };
        const redirectTo = dashboardRoutes[userRole] || '/login';
        console.log('ProtectedRoute - Redirecting to:', redirectTo);
        return <Navigate to={redirectTo} replace />;
    }

    console.log('ProtectedRoute - Access granted');
    return children;
};

export default ProtectedRoute;
