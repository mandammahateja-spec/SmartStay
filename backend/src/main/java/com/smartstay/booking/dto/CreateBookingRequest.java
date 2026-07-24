package com.smartstay.booking.dto;

import com.smartstay.booking.BookingCustomizations;
import com.smartstay.booking.PaymentMethod;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

public record CreateBookingRequest(
    @NotNull Long roomId,
    @NotNull LocalDateTime startTime,
    @NotNull LocalDateTime endTime,
    @NotNull PaymentMethod paymentMethod,
    @NotBlank String phoneNumber,
    BookingCustomizations customizations
) {}
