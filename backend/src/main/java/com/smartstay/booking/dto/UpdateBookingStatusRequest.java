package com.smartstay.booking.dto;

import com.smartstay.booking.BookingStatus;
import jakarta.validation.constraints.NotNull;

public record UpdateBookingStatusRequest(
    @NotNull BookingStatus status
) {}
