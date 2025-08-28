import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Passengers API
export const passengerAPI = {
  getAll: () => api.get('/passengers'),
  getById: (id) => api.get(`/passengers/${id}`),
  downloadInvoice: (id) => api.post(`/passengers/${id}/download`),
  parseInvoice: (id) => api.post(`/passengers/${id}/parse`),
  toggleReview: (id, needsReview) => api.patch(`/passengers/${id}`, { needsReview }),
};

// Invoices API
export const invoiceAPI = {
  getAll: () => api.get('/invoices'),
  getSummary: () => api.get('/invoices/summary'),
  getHighValue: (threshold) => api.get(`/invoices/high-value?threshold=${threshold}`),
};

export default api;