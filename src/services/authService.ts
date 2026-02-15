import axios from 'axios';
import { API_URL, STORAGE_KEYS } from '@/config';

const USERS_ENDPOINT = '/api/users';

// إنشاء نسخة من axios مع الإعدادات الافتراضية
const api = axios.create({
  baseURL: 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// إضافة معترض للطلبات لإرفاق التوكن إذا كان موجودًا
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

// تسجيل مستخدم جديد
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
      throw new Error(error.response.data.message || 'حدث خطأ أثناء التسجيل');
    }
    throw new Error('حدث خطأ في الاتصال بالخادم');
  }
};

// تسجيل دخول المستخدم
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
      throw new Error(error.response.data.message || 'البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
    throw new Error('حدث خطأ في الاتصال بالخادم');
  }
};

// تسجيل خروج المستخدم
export const logout = () => {
  localStorage.removeItem(STORAGE_KEYS.USER);
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
};

// الحصول على المستخدم الحالي
export const getCurrentUser = () => {
  const userStr = localStorage.getItem(STORAGE_KEYS.USER);
  if (userStr) {
    return JSON.parse(userStr);
  }
  return null;
};

// التحقق مما إذا كان المستخدم مسجل الدخول
export const isAuthenticated = () => {
  return localStorage.getItem(STORAGE_KEYS.TOKEN) !== null;
};

// تحديث ملف المستخدم
export const updateProfile = async (userData: { name?: string; email?: string; password?: string; avatar?: string }) => {
  try {
    const response = await api.put(`${USERS_ENDPOINT}/profile`, userData);
    if (response.data) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data));
    }
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || 'حدث خطأ أثناء تحديث الملف الشخصي');
    }
    throw new Error('حدث خطأ في الاتصال بالخادم');
  }
};

// تغيير كلمة المرور
export const changePassword = async (passwords: { currentPassword: string; newPassword: string }) => {
  try {
    const response = await api.put(`${USERS_ENDPOINT}/password`, passwords);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message || 'حدث خطأ أثناء تغيير كلمة المرور');
    }
    throw new Error('حدث خطأ في الاتصال بالخادم');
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