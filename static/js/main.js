// AssetGrid Crypto Demo Portal - Main JavaScript

// API Base URL
const API_BASE_URL = 'http://localhost:8000/api/v1';

// API Client
class APIClient {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            ...options,
        };

        try {
            const response = await fetch(url, config);
            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('API Request failed:', error);
            throw error;
        }
    }

    async get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    }

    async post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }
}

// Initialize API client
const api = new APIClient(API_BASE_URL);

// Health check on page load
document.addEventListener('DOMContentLoaded', async () => {
    try {
        const health = await api.get('/health');
        console.log('API Health:', health);
    } catch (error) {
        console.warn('API not available:', error);
    }
});

// Export for use in demo pages
window.AssetGridAPI = api;

