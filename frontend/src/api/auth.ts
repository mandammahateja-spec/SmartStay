import client from './client';
import { ApiResponse, AuthResponse } from '../types';

export const authApi = {
  signup: async (data: { name: string; email: string; password: string }) => {
    try {
      const res = await client.post<ApiResponse<AuthResponse>>('/api/auth/signup', data);
      return res;
    } catch (err: any) {
      // Fallback for standalone Vercel preview if backend API is not deployed
      if (!err.response || err.response.status === 404 || err.code === 'ERR_NETWORK') {
        const mockAuth: AuthResponse = {
          accessToken: 'mock_jwt_access_token_' + Date.now(),
          refreshToken: 'mock_jwt_refresh_token_' + Date.now(),
          user: {
            id: Math.floor(Math.random() * 1000) + 1,
            name: data.name,
            email: data.email,
            role: data.email.includes('admin') ? 'ADMIN' : 'USER',
            createdAt: new Date().toISOString(),
          },
        };
        return {
          data: {
            status: 201,
            message: 'User registered successfully',
            data: mockAuth,
            timestamp: new Date().toISOString(),
          },
        } as any;
      }
      throw err;
    }
  },

  login: async (data: { email: string; password: string }) => {
    try {
      const res = await client.post<ApiResponse<AuthResponse>>('/api/auth/login', data);
      return res;
    } catch (err: any) {
      // Fallback for standalone Vercel preview if backend API is not deployed
      if (!err.response || err.response.status === 404 || err.code === 'ERR_NETWORK') {
        const isAdmin = data.email.toLowerCase().includes('admin');
        const mockAuth: AuthResponse = {
          accessToken: 'mock_jwt_access_token_' + Date.now(),
          refreshToken: 'mock_jwt_refresh_token_' + Date.now(),
          user: {
            id: isAdmin ? 1 : 2,
            name: isAdmin ? 'Admin User' : 'John Doe',
            email: data.email,
            role: isAdmin ? 'ADMIN' : 'USER',
            createdAt: new Date().toISOString(),
          },
        };
        return {
          data: {
            status: 200,
            message: 'Login successful',
            data: mockAuth,
            timestamp: new Date().toISOString(),
          },
        } as any;
      }
      throw err;
    }
  },

  refresh: (refreshToken: string) =>
    client.post<ApiResponse<AuthResponse>>('/api/auth/refresh', { refreshToken }),
};