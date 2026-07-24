package com.smartstay.feedback.dto;

import com.smartstay.room.dto.RoomDto;
import com.smartstay.user.dto.UserDto;
import java.time.LocalDateTime;

public record FeedbackDto(
    Long id,
    RoomDto room,
    UserDto user,
    int rating,
    String comment,
    LocalDateTime createdAt
) {}
