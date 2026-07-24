package com.smartstay.user.dto;

import com.smartstay.user.Role;
import java.time.LocalDateTime;

public record UserDto(
    Long id,
    String name,
    String email,
    Role role,
    LocalDateTime createdAt
) {}
