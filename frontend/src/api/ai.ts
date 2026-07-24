import client from './client';
import { ApiResponse, ChatResponse } from '../types';

export const aiApi = {
  chat: (message: string) =>
    client.post<ApiResponse<ChatResponse>>('/api/ai/chat', { message }),
  
  analyzeRoom: (roomId: number) =>
    client.get<ApiResponse<ChatResponse>>(`/api/ai/analyze-room/${roomId}`),
  
  analyzeAll: () =>
    client.get<ApiResponse<ChatResponse>>('/api/ai/analyze-all'),
  
  roomSummary: (roomId: number) =>
    client.get<ApiResponse<ChatResponse>>(`/api/ai/room-summary/${roomId}`),
  
  health: () =>
    client.get<ApiResponse<ChatResponse>>('/api/ai/health'),
};