import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api/',
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const loginUser = async (username, password) => {
    const response = await api.post('token/', {
        username,
        password,
    });
    localStorage.setItem('access_token', response.data.access);
    localStorage.setItem('refresh_token', response.data.refresh);
    return response.data;
};

export const logoutUser = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
};

export const fetchPlans = async () => {
    try {
        const response = await api.get('screens/');
        return response.data;
    } catch (error) {
        console.error("Error fetching plans:", error);
        return [];
    }
};

export const fetchAdvertisingPlans = async () => {
    try {
        const response = await api.get('screens/plans/');
        return response.data;
    } catch (error) {
        console.error("Error fetching advertising plans:", error);
        return [];
    }
};

export const createLead = async (leadData) => {
    const response = await api.post('leads/', leadData);
    return response.data;
};

export const fetchLeads = async () => {
    try {
        const response = await api.get('leads/list/');
        return response.data;
    } catch (error) {
        console.error("Error fetching leads:", error);
        return [];
    }
};

export default api;
