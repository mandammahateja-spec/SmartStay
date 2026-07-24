package com.smartstay.booking;

import com.smartstay.booking.dto.BookingDto;
import com.smartstay.booking.dto.CreateBookingRequest;
import com.smartstay.booking.dto.UpdateBookingStatusRequest;
import com.smartstay.common.PagedResponse;
import org.springframework.data.domain.Pageable;

public interface BookingService {
    PagedResponse<BookingDto> getAllBookings(Pageable pageable, BookingStatus filterStatus);
    PagedResponse<BookingDto> getUserBookings(Long userId, Pageable pageable);
    BookingDto getBookingById(Long id);
    BookingDto createBooking(CreateBookingRequest request, Long userId);
    BookingDto updateBookingStatus(Long id, UpdateBookingStatusRequest request);
    void cancelBooking(Long bookingId, Long userId, boolean isAdmin);
}
