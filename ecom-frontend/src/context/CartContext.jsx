import { createContext, useState, useContext, useEffect } from 'react';
// FIX: Import the new getMyCart function
import { getMyCart } from '../api/cartApi'; 
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(null); // Stores the full cart object
    const [cartItems, setCartItems] = useState([]); // Stores just the items list
    const { user } = useAuth();

    const refreshCart = async () => {
        // Only fetch if user is logged in (has a token)
        if (user || localStorage.getItem('token')) {
            try {
                const res = await getMyCart();
                
                // res.data is the Cart object: { id: 1, items: [...], user: {...} }
                setCart(res.data);
                
                // Extract items and set them to state
                setCartItems(res.data.items || []);
            } catch (err) {
                console.error("Cart fetch failed:", err.response?.data || err.message);
                // If it's a 403 or 401, clear items because the session might be dead
                setCartItems([]);
            }
        } else {
            setCartItems([]);
        }
    };

    // Automatically refresh cart when user changes (login/logout)
    useEffect(() => {
        refreshCart();
    }, [user]);

    return (
        <CartContext.Provider value={{ cart, cartItems, refreshCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);