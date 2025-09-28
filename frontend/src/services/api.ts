// services/api.ts
import axios from 'axios';
import { LoginRequest, RegisterRequest, LoginResponse, ApiResponse, User, LoginLog } from '../types';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터 - 토큰 추가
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

// 응답 인터셉터 - 토큰 만료 처리
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  // 회원가입
  register: async (data: RegisterRequest): Promise<ApiResponse<User>> => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  // 로그인
  login: async (data: LoginRequest): Promise<ApiResponse<LoginResponse>> => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  // 로그아웃
  logout: async (): Promise<ApiResponse<string>> => {
    const response = await api.post('/auth/logout');
    return response.data;
  },

  // 세션 검증
  verify: async (): Promise<ApiResponse<User>> => {
    const response = await api.get('/auth/verify');
    return response.data;
  },

  // 로그인 기록 조회
  getLoginHistory: async (limit: number = 10): Promise<ApiResponse<LoginLog[]>> => {
    const response = await api.get(`/auth/login-history?limit=${limit}`);
    return response.data;
  },

  // 사용자 정보 조회
  getProfile: async (id: number): Promise<ApiResponse<User>> => {
    const response = await api.get(`/auth/profile/${id}`);
    return response.data;
  },

  // 모든 사용자 조회
  getAllUsers: async (): Promise<ApiResponse<User[]>> => {
    const response = await api.get('/auth/users');
    return response.data;
  },
};

export const infoService = {
  // API 정보 조회
  getInfo: async (): Promise<string> => {
    const response = await api.get('/info');
    return response.data;
  },
};

export default api;
