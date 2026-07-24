import client from './client';
import { ApiResponse, Feedback } from '../types';

export const feedbackApi = {
  create: (roomId: number, data: { rating: number; comment: string }) =>
    client.post<ApiResponse<Feedback>>(`/api/rooms/${roomId}/feedback`, data),
  
  update: (id: number, data: { rating?: number; comment?: string }) =>
    client.put<ApiResponse<Feedback>>(`/api/feedback/${id}`, data),
  
  delete: (id: number) =>
    client.delete<ApiResponse<void>>(`/api/feedback/${id}`),
};