package com.smartstay.room.dto;

import com.smartstay.room.RoomType;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.util.List;
import java.util.Set;

public record CreateRoomRequest(
    @NotBlank String roomNumber,
    @NotEmpty Set<RoomType> roomTypes,
    @NotNull @DecimalMin("0.01") BigDecimal cost,
    @Min(1) int capacity,
    String description,
    List<String> images
) {}
