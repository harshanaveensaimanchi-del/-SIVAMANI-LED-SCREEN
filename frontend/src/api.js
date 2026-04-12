import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api/',
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const fetchPlans = async () => {
    try {
        const response = await api.get('screens/');
        return response.data;
    } catch (error) {
        console.error("Error fetching plans:", error);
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
