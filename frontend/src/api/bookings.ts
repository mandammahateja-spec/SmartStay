import client from './client';
import { ApiResponse, PagedResponse, Booking, BookingCustomizations } from '../types';

export interface CreateBookingData {
  roomId: number;
  startTime: string;
  endTime: string;
  paymentMethod: string;
  phoneNumber: string;
  customizations?: BookingCustomizations;
}

export const bookingsApi = {
  getAll: (page = 0, size = 10, status?: string) =>
    client.get<ApiResponse<PagedResponse<Booking>>>('/api/bookings', { params: { page, size, status } }),
  
  create: (data: CreateBookingData) =>
    client.post<ApiResponse<Booking>>('/api/bookings', data),
  
  updateStatus: (id: number, status: string) =>
    client.patch<ApiResponse<Booking>>(`/api/bookings/${id}/status`, { status }),
  
  cancel: (id: number) =>
    client.delete<ApiResponse<void>>(`/api/bookings/${id}`),
};