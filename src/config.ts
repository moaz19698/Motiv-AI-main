// تكوين التطبيق

// عنوان API الخاص بالخادم
export const API_URL = 'http://localhost:5000/api';

// إعدادات التخزين المحلي
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
};

// إعدادات الجلسة
export const SESSION_CONFIG = {
  // مدة صلاحية الجلسة بالمللي ثانية (7 أيام)
  EXPIRY: 7 * 24 * 60 * 60 * 1000,
};

// تم إزالة إعدادات الإشعارات