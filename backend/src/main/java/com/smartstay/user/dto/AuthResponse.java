package com.smartstay.user.dto;

public record AuthResponse(
    String accessToken,
    String refreshToken,
    UserDto user
) {}
