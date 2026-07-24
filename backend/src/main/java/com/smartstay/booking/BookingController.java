package com.smartstay.booking;

import com.smartstay.booking.dto.BookingDto;
import com.smartstay.booking.dto.CreateBookingRequest;
import com.smartstay.booking.dto.UpdateBookingStatusRequest;
import com.smartstay.common.ApiResponse;
import com.smartstay.common.PagedResponse;
import com.smartstay.security.SecurityUserDetails;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookings")
@Tag(name = "Bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @GetMapping
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    public ApiResponse<PagedResponse<BookingDto>> getBookings(
            @AuthenticationPrincipal SecurityUserDetails userDetails,
            Pageable pageable,
            @RequestParam(required = false) BookingStatus status) {
            
        boolean isAdmin = userDetails.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
                
        PagedResponse<BookingDto> response = isAdmin 
                ? bookingService.getAllBookings(pageable, status) 
                : bookingService.getUserBookings(userDetails.getId(), pageable);
                
        return ApiResponse.success("Bookings retrieved successfully", response);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    public ApiResponse<BookingDto> createBooking(
            @AuthenticationPrincipal SecurityUserDetails userDetails,
            @Valid @RequestBody CreateBookingRequest request) {
        return ApiResponse.success("Booking created successfully", bookingService.createBooking(request, userDetails.getId()));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<BookingDto> updateBookingStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateBookingStatusRequest request) {
        return ApiResponse.success("Booking status updated successfully", bookingService.updateBookingStatus(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    public ApiResponse<Void> cancelBooking(
            @AuthenticationPrincipal SecurityUserDetails userDetails,
            @PathVariable Long id) {
            
        boolean isAdmin = userDetails.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
                
        bookingService.cancelBooking(id, userDetails.getId(), isAdmin);
        return ApiResponse.success("Booking cancelled successfully", null);
    }
}
