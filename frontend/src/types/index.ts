// types/index.ts
export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role: string;
  isActive: boolean;
  emailVerified: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  phone?: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  count?: number;
}

export interface LoginLog {
  id: number;
  userId?: number;
  username?: string;
  email?: string;
  loginType: 'SUCCESS' | 'FAILED' | 'LOGOUT';
  ipAddress?: string;
  userAgent?: string;
  failureReason?: string;
  loginAt: string;
}
