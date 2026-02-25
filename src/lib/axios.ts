import axios from 'axios';

// Create a configured Axios instance
export const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_API_GATEWAY_URL || 'https://localhost:7122/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 30000,
});

axiosClient.interceptors.request.use((config) => {
    // Logic to add JWT Token here
    const token = localStorage.getItem('token');
    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

axiosClient.interceptors.response.use((response) => {
    return response;
}, (error) => {
    // Centralized Error Handling
    if (error.response?.status === 401) {
        // Handle unauthorized
        console.warn("Unauthorized! Redirecting to login...");
    }
    return Promise.reject(error);
});
