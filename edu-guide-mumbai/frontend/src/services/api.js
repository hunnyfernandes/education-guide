import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Clear token and redirect to login
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    getMe: () => api.get('/auth/me'),
    updateProfile: (data) => api.put('/auth/profile', data),
    changePassword: (data) => api.put('/auth/change-password', data),
};

// College API
export const collegeAPI = {
    getColleges: (params) => api.get('/colleges', { params }),
    getCollegeById: (id) => api.get(`/colleges/${id}`),
    getFeatured: () => api.get('/colleges/featured'),
    compare: (collegeIds) => api.post('/colleges/compare', { college_ids: collegeIds }),
    autocomplete: (query) => api.get('/colleges/search/autocomplete', { params: { q: query } }),
};

// Review API
export const reviewAPI = {
    getCollegeReviews: (collegeId, params) => api.get(`/reviews/college/${collegeId}`, { params }),
    createReview: (data) => api.post('/reviews', data),
    updateReview: (id, data) => api.put(`/reviews/${id}`, data),
    deleteReview: (id) => api.delete(`/reviews/${id}`),
    markHelpful: (id) => api.put(`/reviews/${id}/helpful`),
    getMyReviews: () => api.get('/reviews/my-reviews'),
};

// User API
export const userAPI = {
    getDashboard: () => api.get('/user/dashboard'),
    saveCollege: (collegeId) => api.post('/user/saved-colleges', { college_id: collegeId }),
    getSavedColleges: () => api.get('/user/saved-colleges'),
    removeSavedCollege: (collegeId) => api.delete(`/user/saved-colleges/${collegeId}`),
    checkSavedCollege: (collegeId) => api.get(`/user/saved-colleges/check/${collegeId}`),
};

// Admin API
export const adminAPI = {
    getDashboard: () => api.get('/admin/dashboard'),
    getPendingReviews: () => api.get('/admin/reviews/pending'),
    updateReviewStatus: (id, status) => api.put(`/admin/reviews/${id}/status`, { status }),
    createCollege: (data) => api.post('/admin/colleges', data),
    updateCollege: (id, data) => api.put(`/admin/colleges/${id}`, data),
    deleteCollege: (id) => api.delete(`/admin/colleges/${id}`),
    getUsers: (params) => api.get('/admin/users', { params }),
    getStreams: () => api.get('/admin/streams'),
};

export default api;
