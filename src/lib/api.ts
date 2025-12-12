import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3000/api', // Adjust if backend port differs
});

// Add interceptor to include wallet signature/auth if needed
// For now, we'll assume the backend might need a custom header or just the wallet address
// But the current backend uses 'x-goog-api-key' or 'key' query param for proxy,
// and likely a different auth for management.
// Based on backend analysis, it uses `x-goog-api-key` for proxy auth.
// For admin/management, we might need to implement a proper JWT flow or signature auth.
// For this demo, we'll assume public or simple auth.

export default api;
