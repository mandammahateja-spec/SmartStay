import client from './client';
import { ApiResponse, AuthResponse } from '../types';

export const authApi = {
  signup: (data: { name: string; email: string; password: string }) =>
    client.post<ApiResponse<AuthResponse>>('/api/auth/signup', data),
  
  login: (data: { email: string; password: string }) =>
    client.post<ApiResponse<AuthResponse>>('/api/auth/login', data),
  
  refresh: (refreshToken: string) =>
    client.post<ApiResponse<AuthResponse>>('/api/auth/refresh', { refreshToken }),
};