import axios from 'axios';

const BASE_URL = "http://localhost:8080/api/categories";

// Helper to get the token from the browser's memory
const getAuthHeaders = () => ({
    headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
    }
});

// GET is public (No headers needed)
export const getAllCategories = () => axios.get(BASE_URL);

// POST and DELETE are protected (Headers REQUIRED)
export const addCategory = (categoryData) => 
    axios.post(BASE_URL, categoryData, getAuthHeaders());

export const deleteCategory = (id) => 
    axios.delete(`${BASE_URL}/${id}`, getAuthHeaders());