/**
 * API client for backend communication
 */
import axios from 'axios';
import type { User, Attendance, RecognitionResult, Stats, LoginCredentials, AuthToken } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * Auth API
 */
export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<AuthToken> => {
    const response = await apiClient.post<AuthToken>('/api/auth/login', credentials);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('admin_token');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('admin_token');
  },
};

/**
 * User API
 */
export const userAPI = {
  register: async (name: string, email: string | null, image: string): Promise<User> => {
    const response = await apiClient.post<User>('/api/register', null, {
      params: { name, email, image },
    });
    return response.data;
  },

  getAll: async (): Promise<User[]> => {
    const response = await apiClient.get<User[]>('/api/users');
    return response.data;
  },

  delete: async (userId: number): Promise<void> => {
    await apiClient.delete(`/api/users/${userId}`);
  },
};

/**
 * Face Recognition API
 */
export const recognitionAPI = {
  recognize: async (image: string): Promise<RecognitionResult> => {
    const response = await apiClient.post<RecognitionResult>('/api/recognize', { image });
    return response.data;
  },
};

/**
 * Attendance API
 */
export const attendanceAPI = {
  mark: async (userId: number, name: string): Promise<Attendance> => {
    const response = await apiClient.post<Attendance>('/api/attendance', null, {
      params: { user_id: userId, name },
    });
    return response.data;
  },

  getAll: async (date?: string, name?: string, limit: number = 100): Promise<Attendance[]> => {
    const response = await apiClient.get<Attendance[]>('/api/attendance', {
      params: { date, name, limit },
    });
    return response.data;
  },

  exportCSV: async (date?: string): Promise<Blob> => {
    const response = await apiClient.get('/api/attendance/export/csv', {
      params: { date },
      responseType: 'blob',
    });
    return response.data;
  },
};

/**
 * Stats API
 */
export const statsAPI = {
  get: async (): Promise<Stats> => {
    const response = await apiClient.get<Stats>('/api/stats');
    return response.data;
  },
};

export default apiClient;
