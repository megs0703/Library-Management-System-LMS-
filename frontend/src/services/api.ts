import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers['x-auth-token'] = token;
  }
  return config;
});

export const authAPI = {
  login: (credentials: { username: string; password: string }) =>
    api.post('/auth/login', credentials),
  register: (userData: { username: string; password: string; role: string }) =>
    api.post('/auth/register', userData),
};

export const booksAPI = {
  getAll: () => api.get('/books'),
  create: (book: any) => api.post('/books', book),
  update: (id: number, book: any) => api.put(`/books/${id}`, book),
  delete: (id: number) => api.delete(`/books/${id}`),
  search: (query: string) => api.get(`/books/search?q=${query}`),
};

export const membersAPI = {
  getAll: () => api.get('/members'),
  create: (member: any) => api.post('/members', member),
  update: (id: number, member: any) => api.put(`/members/${id}`, member),
  delete: (id: number) => api.delete(`/members/${id}`),
};

export const transactionsAPI = {
  issue: (data: { book_id: number; member_id: number }) =>
    api.post('/transactions/issue', data),
  return: (data: { transaction_id: number; fine?: number }) =>
    api.post('/transactions/return', data),
  getActive: () => api.get('/transactions/active'),
  getOverdue: () => api.get('/transactions/overdue'),
};

export default api;