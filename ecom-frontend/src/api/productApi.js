import axios from 'axios';

const BASE_URL = "http://localhost:8080/api/products";

// Helper function to get headers with the JWT token
const getAuthHeaders = () => ({
    headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
    }
});

// 1. PUBLIC: Get all products (Used by both Admin and User)
export const getAllProducts = () => axios.get(BASE_URL);

// 2. PUBLIC: Get product by ID
export const getProductById = (id) => axios.get(`${BASE_URL}/${id}`);

// 3. ADMIN ONLY: Add a new product
export const addProduct = (productData) => 
    axios.post(BASE_URL, productData, getAuthHeaders());

// 4. ADMIN ONLY: Update a product
export const updateProduct = (id, productData) => 
    axios.put(`${BASE_URL}/${id}`, productData, getAuthHeaders());

// 5. ADMIN ONLY: Delete a product
export const deleteProduct = (id) => 
    axios.delete(`${BASE_URL}/${id}`, getAuthHeaders());