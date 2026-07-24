export interface User { id: number; name: string; email: string; role: 'USER' | 'ADMIN'; createdAt: string; }
export interface AuthResponse { accessToken: string; refreshToken: string; user: User; }
export interface Room { id: number; roomNumber: string; roomTypes: string[]; cost: number; capacity: number; description: string; isActive: boolean; images: string[]; createdAt: string; }
export interface BookingCustomizations { extraBed: boolean; breakfast: boolean; airportPickup: boolean; lateCheckout: boolean; roomDecoration: boolean; }
export interface Booking { id: number; room: Room; user: User; startTime: string; endTime: string; durationHours: number; totalCost: number; paymentMethod: string; phoneNumber: string; customizations: BookingCustomizations; status: 'CONFIRMED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'CANCELLED'; createdAt: string; }
export interface Feedback { id: number; room: Room; user: User; rating: number; comment: string; createdAt: string; }
export interface ApiResponse<T> { status: number; message: string; data: T; timestamp: string; }
export interface PagedResponse<T> { content: T[]; pageNumber: number; pageSize: number; totalElements: number; totalPages: number; isLast: boolean; }
export interface ChatResponse { reply: string; success: boolean; }