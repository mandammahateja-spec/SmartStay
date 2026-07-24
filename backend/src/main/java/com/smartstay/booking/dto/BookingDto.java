package com.smartstay.booking.dto;

import com.smartstay.booking.BookingCustomizations;
import com.smartstay.booking.BookingStatus;
import com.smartstay.booking.PaymentMethod;
import com.smartstay.room.dto.RoomDto;
import com.smartstay.user.dto.UserDto;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record BookingDto(
    Long id,
    RoomDto room,
    UserDto user,
    LocalDateTime startTime,
    LocalDateTime endTime,
    long durationHours,
    BigDecimal totalCost,
    PaymentMethod paymentMethod,
    String phoneNumber,
    BookingCustomizations customizations,
    BookingStatus status,
    LocalDateTime createdAt
) {}
