import client from './client';
import { ApiResponse, PagedResponse, Room } from '../types';

export const roomsApi = {
  getAll: (page = 0, size = 10, showInactive = false) =>
    client.get<ApiResponse<PagedResponse<Room>>>('/api/rooms', { params: { page, size, showInactive } }),
  
  getById: (id: number) =>
    client.get<ApiResponse<Room>>(`/api/rooms/${id}`),
  
  create: (data: FormData) =>
    client.post<ApiResponse<Room>>('/api/rooms', data),
  
  update: (id: number, data: Record<string, unknown>) =>
    client.patch<ApiResponse<Room>>(`/api/rooms/${id}`, data),
  
  delete: (id: number) =>
    client.delete<ApiResponse<void>>(`/api/rooms/${id}`),
  
  getFeedback: (id: number, page = 0, size = 10) =>
    client.get<ApiResponse<PagedResponse<import('../types').Feedback>>>(`/api/rooms/${id}/feedback`, { params: { page, size } }),
};