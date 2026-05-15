import axios from 'axios';

// Create an Axios instance with the base URL of your Spring Boot server
const API = axios.create({
    baseURL: "http://localhost:8080/api/auth"
});

export const registerUser = (userData) => API.post('/register', userData);
export const loginUser = (credentials) => API.post('/login', credentials);