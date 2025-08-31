import axios from 'axios';

export const apiClient = axios.create({
    baseURL: process.env.API_BASE_URL || 'https://reqres.in/api',
    timeout: 1000,
    headers: {
        'Content-Type': 'application/json',
    }
})