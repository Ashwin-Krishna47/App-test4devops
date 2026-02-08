import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authAPI = {
  login: (credentials) => api.post('/api/auth/login', credentials),
  register: (userData) => api.post('/api/auth/register', userData)
};

export const booksAPI = {
  getAll: () => api.get('/api/books'),
  getById: (id) => api.get(`/api/books/${id}`),
  search: (keyword) => api.get(`/api/books/search?keyword=${keyword}`),
  create: (bookData) => api.post('/api/books', bookData)
};

export const categoriesAPI = {
  getAll: () => api.get('/api/categories')
};

export const cartAPI = {
  get: () => api.get('/api/cart'),
  add: (bookId, quantity) => api.post(`/api/cart/add?bookId=${bookId}&quantity=${quantity}`),
  clear: () => api.delete('/api/cart/clear')
};

export const ordersAPI = {
  create: (orderData) => api.post('/api/orders', orderData),
  getMy: () => api.get('/api/orders')
};

export default api;