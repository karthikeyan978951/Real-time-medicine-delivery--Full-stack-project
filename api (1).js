import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (email, password) => api.post('/auth/login', { email, password }),
  getMe: () => api.get('/auth/me')
};

export const medicineAPI = {
  getAll: (params) => api.get('/medicines', { params }),
  getById: (id) => api.get(`/medicines/${id}`),
  add: (medicineData) => api.post('/medicines', medicineData),
  update: (id, medicineData) => api.put(`/medicines/${id}`, medicineData)
};

export const orderAPI = {
  getMyOrders: () => api.get('/orders/my-orders'),
  create: (orderData) => api.post('/orders', orderData),
  getById: (id) => api.get(`/orders/${id}`),
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
  rate: (id, rating, review) => api.post(`/orders/${id}/rate`, { rating, review })
};

export const deliveryAPI = {
  getTracking: (orderId) => api.get(`/delivery/${orderId}`),
  startDelivery: (orderId) => api.post(`/delivery/start/${orderId}`),
  updateLocation: (orderId, location) => api.post(`/delivery/update-location/${orderId}`, location),
  verifyOTP: (orderId, otp) => api.post(`/delivery/verify-otp/${orderId}`, { otp })
};

export default api;
