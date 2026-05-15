import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartItems } = useCart();
    const navigate = useNavigate();
    
    // 1. Local state for the search input
    const [searchTerm, setSearchTerm] = useState("");

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            // 2. Navigate to Home with search query
            navigate(`/?search=${searchTerm.trim()}`);
        } else {
            navigate('/');
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const cartCount = cartItems?.reduce((total, item) => total + item.quantity, 0) || 0;

    return (
        <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center gap-4">
                    
                    {/* Brand */}
                    <Link to="/" className="text-2xl font-black tracking-tighter text-blue-600 flex-shrink-0">
                        E-COM
                    </Link>

                    {/* SEARCH BAR - NEW SECTION */}
                    <form onSubmit={handleSearch} className="flex-grow max-w-2xl hidden md:flex relative">
                        <input
                            type="text"
                            placeholder="Search for products, brands and more"
                            className="w-full bg-gray-100 border-none focus:ring-2 focus:ring-blue-500 rounded-md py-2 px-4 pl-10 text-sm transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <div className="absolute left-3 top-2.5 text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <button type="submit" className="hidden">Search</button>
                    </form>

                    {/* Right Side Actions */}
                    <div className="flex items-center space-x-5 flex-shrink-0">
                        {user ? (
                            <>
                                <div className="hidden sm:flex flex-col items-end leading-tight">
                                    <span className="text-[10px] text-gray-400 uppercase font-bold">Welcome</span>
                                    <span className="text-sm font-semibold text-gray-700">{user.username}</span>
                                </div>

                                {user.role === 'ROLE_USER' && (
                                    <Link to="/cart" className="relative p-2 bg-gray-50 rounded-full hover:bg-blue-50 transition">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                        {cartCount > 0 && (
                                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                                                {cartCount}
                                            </span>
                                        )}
                                    </Link>
                                )}

                                <button onClick={handleLogout} className="text-gray-500 text-sm font-medium hover:text-red-600">
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link to="/login" className="bg-blue-600 text-white px-5 py-2 rounded-lg font-bold hover:bg-blue-700 transition">
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;