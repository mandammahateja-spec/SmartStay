package com.smartstay.room.dto;

import com.smartstay.room.RoomType;
import java.math.BigDecimal;
import java.util.List;
import java.util.Set;

public record UpdateRoomRequest(
    String roomNumber,
    Set<RoomType> roomTypes,
    BigDecimal cost,
    Integer capacity,
    String description,
    Boolean isActive,
    List<String> images
) {}
