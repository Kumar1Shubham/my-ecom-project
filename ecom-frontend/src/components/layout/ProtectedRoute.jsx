import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children, allowedRole }) => {
    const { user, loading } = useAuth();

    if (loading) return <div>Loading...</div>;

    // 1. Not logged in? Send to login
    if (!user) {
        return <Navigate to="/login" />;
    }

    // 2. Wrong role? (User trying to access Admin) Send to shop
    if (allowedRole && user.role !== allowedRole) {
        return <Navigate to="/" />;
    }

    return children;
};

export default ProtectedRoute;