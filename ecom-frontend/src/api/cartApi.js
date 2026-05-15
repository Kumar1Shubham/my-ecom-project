import axios from 'axios';

const CART_BASE_URL = "http://localhost:8080/api/cart";
const ITEMS_BASE_URL = "http://localhost:8080/api/cart-products";

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    };
};

/**
 * 1. GET FULL CART (Flipkart Style)
 * This returns the Cart object PLUS the list of items inside it.
 */
export const getMyCart = () => {
    return axios.get(`${CART_BASE_URL}/my-cart`, getAuthHeaders());
};

/**
 * 2. ADD PRODUCT TO CART (Smart Logic)
 * Uses the /add/{productId} endpoint we built.
 * No need to pass cartId anymore!
 */
export const addToCart = (productId, quantity = 1) => {
    // Matches: @PostMapping("/add/{productId}")
    return axios.post(`${ITEMS_BASE_URL}/add/${productId}?quantity=${quantity}`, {}, getAuthHeaders());
};

/**
 * 3. REMOVE PRODUCT FROM CART
 */
export const removeFromCart = (cartId, productId) => {
    // Matches: @DeleteMapping with @RequestParam Long cartId, Long productId
    return axios.delete(`${ITEMS_BASE_URL}?cartId=${cartId}&productId=${productId}`, getAuthHeaders());
};

/**
 * 4. UPDATE QUANTITY (Optional)
 * If you have a plus/minus button in the cart UI
 */
export const updateItemQuantity = (cartItem) => {
    // Matches: @PutMapping 
    return axios.put(ITEMS_BASE_URL, cartItem, getAuthHeaders());
};