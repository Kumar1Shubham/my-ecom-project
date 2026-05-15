import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Register from './pages/auth/Register';
import Login from './pages/auth/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProductList from './pages/shop/ProductList';
import Cart from './pages/shop/Cart'; // Add this import
import Navbar from './components/common/Navbar';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <Router>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="min-h-screen bg-gray-50">
        <Navbar /> 

        <Routes>
          {/* 1. Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* 2. User Shop - Protected */}
          <Route path="/" element={
            <ProtectedRoute allowedRole="ROLE_USER">
              <ProductList /> 
            </ProtectedRoute>
          } />

          {/* 3. User Cart - Protected */}
          <Route path="/cart" element={
            <ProtectedRoute allowedRole="ROLE_USER">
              <Cart /> 
            </ProtectedRoute>
          } />

          {/* 4. Admin Dashboard - Protected */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRole="ROLE_ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;