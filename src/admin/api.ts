import axios from 'axios';

const BASE_URL = 'http://192.168.0.100:5000/api/v1/admin';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Redirect to login on 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_user');
      window.location.href = '/admin';
    }
    return Promise.reject(err);
  }
);

// Auth
export const adminLogin = (username: string, password: string) =>
  api.post('/auth/login', { username, password }).then((r) => r.data);

export const getAdminProfile = () =>
  api.get('/auth/me').then((r) => r.data);

// Dashboard Stats
export const getAdminStats = () =>
  api.get('/stats').then((r) => r.data);

export const getDetailedStats = () =>
  api.get('/stats/detailed').then((r) => r.data);

// Users
export const getAdminUsers = (params?: any) =>
  api.get('/users', { params }).then((r) => r.data);

export const updateUserStatus = (userId: string, status: string) =>
  api.put(`/users/${userId}/status`, { status }).then((r) => r.data);

// Tasks
export const getAdminTasks = (params?: any) =>
  api.get('/tasks', { params }).then((r) => r.data);

export const createAdminTask = (data: any) =>
  api.post('/tasks', data).then((r) => r.data);

export const updateAdminTask = (id: string, data: any) =>
  api.put(`/tasks/${id}`, data).then((r) => r.data);

export const deleteAdminTask = (id: string) =>
  api.delete(`/tasks/${id}`).then((r) => r.data);

// Ads Settings
export const getAdsSettings = () =>
  api.get('/ads/settings').then((r) => r.data);

export const updateAdsSettings = (data: any) =>
  api.put('/ads/settings', data).then((r) => r.data);

// Withdrawals
export const getAdminWithdrawals = (params?: any) =>
  api.get('/withdrawals', { params }).then((r) => r.data);

export const processWithdrawal = (data: { withdrawalId: string; action: string; adminNote?: string }) =>
  api.post('/withdrawal-action', data).then((r) => r.data);

export const getWithdrawalStats = () =>
  api.post('/withdrawals', { action: 'get-stats' }).then((r) => r.data);

// Deposits
export const getAdminDeposits = (params?: any) =>
  api.get('/deposits', { params }).then((r) => r.data);

export const getDepositStats = () =>
  api.post('/deposits', { action: 'get-stats' }).then((r) => r.data);

// Spin Config
export const getSpinConfig = () =>
  api.get('/spin-config').then((r) => r.data);

export const updateSpinConfig = (data: any) =>
  api.put('/spin-config', data).then((r) => r.data);

// Activities
export const getAdminActivities = (params?: any) =>
  api.get('/activities', { params }).then((r) => r.data);

// Admins
export const getAdmins = (params?: any) =>
  api.get('/admins', { params }).then((r) => r.data);

export const createAdmin = (data: any) =>
  api.post('/admins', data).then((r) => r.data);

export const updateAdmin = (id: string, data: any) =>
  api.put(`/admins/${id}`, data).then((r) => r.data);

export const deleteAdmin = (id: string) =>
  api.delete(`/admins/${id}`).then((r) => r.data);

export const toggleAdminStatus = (id: string, status: string) =>
  api.patch(`/admins/${id}/status`, { status }).then((r) => r.data);

export default api;
