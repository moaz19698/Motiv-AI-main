import axios from 'axios';
import { API_URL, STORAGE_KEYS } from '@/config';
import { tFromStorage } from '@/i18n/serviceTranslator';

const USERS_ENDPOINT = '/api/users';

// Create axios instance with default settings
const api = axios.create({
  baseURL: 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach token to outgoing requests (if available)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Register
export const register = async (userData: { name: string; email: string; password: string }) => {
  try {
    const response = await api.post(`${USERS_ENDPOINT}`, userData);
    if (response.data) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data));
      localStorage.setItem(STORAGE_KEYS.TOKEN, response.data.token);
    }
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || tFromStorage('errors.service.auth.register'));
    }
    throw new Error(tFromStorage('errors.service.serverConnection'));
  }
};

// Login
export const login = async (userData: { email: string; password: string }) => {
  try {
    const response = await api.post(`${USERS_ENDPOINT}/login`, userData);
    if (response.data) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data));
      localStorage.setItem(STORAGE_KEYS.TOKEN, response.data.token);
    }
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || tFromStorage('errors.service.auth.invalidCredentials'));
    }
    throw new Error(tFromStorage('errors.service.serverConnection'));
  }
};

// Logout
export const logout = () => {
  localStorage.removeItem(STORAGE_KEYS.USER);
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
};

// Get current user
export const getCurrentUser = () => {
  const userStr = localStorage.getItem(STORAGE_KEYS.USER);
  if (userStr) {
    return JSON.parse(userStr);
  }
  return null;
};

// Check authentication
export const isAuthenticated = () => {
  return localStorage.getItem(STORAGE_KEYS.TOKEN) !== null;
};

// Update profile
export const updateProfile = async (userData: { name?: string; email?: string; password?: string; avatar?: string }) => {
  try {
    const response = await api.put(`${USERS_ENDPOINT}/profile`, userData);
    if (response.data) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data));
    }
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || tFromStorage('errors.service.auth.updateProfile'));
    }
    throw new Error(tFromStorage('errors.service.serverConnection'));
  }
};

// Change password
export const changePassword = async (passwords: { currentPassword: string; newPassword: string }) => {
  try {
    const response = await api.put(`${USERS_ENDPOINT}/password`, passwords);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || tFromStorage('errors.service.auth.changePassword'));
    }
    throw new Error(tFromStorage('errors.service.serverConnection'));
  }
};

const authService = {
  register,
  login,
  logout,
  getCurrentUser,
  isAuthenticated,
  updateProfile,
  changePassword,
};

export default authService;