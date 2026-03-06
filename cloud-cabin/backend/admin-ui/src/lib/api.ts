import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '../stores/authStore';

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: '/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Get token from store
    const { token } = useAuthStore.getState();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.response) {
      const { status, data } = error.response;

      // Handle 401 Unauthorized
      if (status === 401) {
        const { logout } = useAuthStore.getState();
        logout();
        window.location.href = '/login';
      }

      // Handle 403 Forbidden
      if (status === 403) {
        console.error('Access forbidden');
      }

      return Promise.reject({
        status,
        message: (data as any)?.error || 'An error occurred',
        data,
      });
    }

    if (error.request) {
      // Network error
      return Promise.reject({
        message: 'Network error. Please check your connection.',
      });
    }

    return Promise.reject({
      message: error.message || 'An unexpected error occurred',
    });
  }
);

// API endpoints
export const adminApi = {
  login: (username: string, password: string) =>
    api.post('/admin/login', { username, password }),

  me: () => api.get('/admin/me'),

  logout: () => api.post('/admin/logout'),

  dashboard: () => api.get('/admin/dashboard'),
};

export const statusApi = {
  get: () => api.get('/status'),
  update: (data: any) => api.put('/status', data),
};

export const memoriesApi = {
  getAll: (params?: any) => api.get('/memories', { params }),
  get: (id: number) => api.get(`/memories/${id}`),
  create: (data: any) => api.post('/memories', data),
  update: (id: number, data: any) => api.put(`/memories/${id}`, data),
  delete: (id: number) => api.delete(`/memories/${id}`),
};

export const uploadApi = {
  image: (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  audio: (file: File) => {
    const formData = new FormData();
    formData.append('audio', file);
    return api.post('/upload/audio', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  presigned: (filename: string, contentType: string, folder?: string) =>
    api.post('/upload/presigned', { filename, contentType, folder }),

  delete: (key: string) => api.delete(`/upload/${encodeURIComponent(key)}`),
};

export default api;