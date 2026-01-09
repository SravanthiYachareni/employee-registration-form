import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080/api',
    withCredentials: true, // Important for sessions if we used them, or CORS
});

// Add a request interceptor to include Basic Auth credentials if stored
api.interceptors.request.use(
    (config) => {
        const user = localStorage.getItem('user');
        if (user) {
            const parsedUser = JSON.parse(user);
            if (parsedUser.authdata) {
                config.headers.Authorization = 'Basic ' + parsedUser.authdata;
            }
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
