import axios from "axios";
import { toast } from 'react-toastify';

const BASE_URL = "https://8080-afaeafbdbbbebeaaefdabaaeaedaacebfbabbcbebecf.premiumproject.examly.io/api";

// Create axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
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
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
      toast.error('Session expired. Please login again.');
    } else if (error.response?.status === 403) {
      toast.error('You do not have permission to perform this action.');
    } else if (error.response?.data?.message) {
      toast.error(error.response.data.message);
    } else {
      toast.error('An error occurred. Please try again.');
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData)
};

// Cookie APIs
export const cookieAPI = {
  getAllCookies: () => api.get('/cookies/allCookies'),
  getCookiesPaginated: (page = 0, size = 12, sortBy = 'id', sortDir = 'asc') => 
    api.get(`/cookies/paginated?page=${page}&size=${size}&sortBy=${sortBy}&sortDir=${sortDir}`),
  searchCookies: (keyword, page = 0, size = 12) => 
    api.get(`/cookies/search?keyword=${keyword}&page=${page}&size=${size}`),
  getCookieById: (id) => api.get(`/cookies/${id}`),
  getCookiesByFlavor: (flavor) => api.get('/cookies/byFlavor', { params: { flavor } }),
  getCookiesSortedByPrice: () => api.get('/cookies/sortedByPrice'),
  addCookie: (cookie) => api.post('/cookies/addCookie', cookie),
  updateCookie: (id, cookie) => api.put(`/cookies/${id}`, cookie),
  deleteCookie: (id) => api.delete(`/cookies/${id}`)
};

// Order APIs
export const orderAPI = {
  createOrder: (orderData) => api.post('/orders', orderData),
  getAllOrders: (page = 0, size = 10) => api.get(`/orders?page=${page}&size=${size}`),
  getMyOrders: (page = 0, size = 10) => api.get(`/orders/my-orders?page=${page}&size=${size}`),
  getOrderById: (id) => api.get(`/orders/${id}`),
  updateOrderStatus: (id, status) => api.put(`/orders/${id}/status?status=${status}`),
  cancelOrder: (id) => api.delete(`/orders/${id}`)
};

// Inventory APIs
export const inventoryAPI = {
  getAllInventory: () => api.get('/inventory'),
  getInventoryById: (id) => api.get(`/inventory/${id}`),
  addInventoryItem: (item) => api.post('/inventory', item),
  updateInventoryItem: (id, item) => api.put(`/inventory/${id}`, item),
  deleteInventoryItem: (id) => api.delete(`/inventory/${id}`),
  getLowStockItems: () => api.get('/inventory/low-stock'),
  restockItem: (id, quantity) => api.post(`/inventory/${id}/restock?quantity=${quantity}`)
};

// Production APIs
export const productionAPI = {
  getAllProductions: (page = 0, size = 10) => api.get(`/production?page=${page}&size=${size}`),
  getProductionById: (id) => api.get(`/production/${id}`),
  scheduleProduction: (production, cookieId) => api.post(`/production?cookieId=${cookieId}`, production),
  updateProductionStatus: (id, status) => api.put(`/production/${id}/status?status=${status}`),
  deleteProduction: (id) => api.delete(`/production/${id}`),
  getProductionsByStatus: (status, page = 0, size = 10) => 
    api.get(`/production/status/${status}?page=${page}&size=${size}`)
};

export default api;