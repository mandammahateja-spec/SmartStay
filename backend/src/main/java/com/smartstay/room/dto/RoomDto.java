package com.smartstay.room.dto;

import com.smartstay.room.RoomType;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

public record RoomDto(
    Long id,
    String roomNumber,
    Set<RoomType> roomTypes,
    BigDecimal cost,
    int capacity,
    String description,
    boolean isActive,
    List<String> images,
    LocalDateTime createdAt
) {}
