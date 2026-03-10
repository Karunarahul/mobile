import axios from 'axios';
import { CONFIG } from '../constants/config';

const api = axios.create({
    baseURL: CONFIG.API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const AuthService = {
    login: async (email, password) => {
        // return api.post('/token', { username: email, password });
        // Mock login for MVP
        return { data: { access_token: 'mock_token' } };
    },
    register: async (userData) => {
        return api.post('/users/', userData);
    },
};

export const AIService = {
    generatePlan: async (userId) => {
        return api.post(`/ai/generate-plan/${userId}`);
    },
};

export const UserService = {
    getProfile: async (userId) => {
        return api.get(`/users/${userId}`);
    },
};

export default api;
