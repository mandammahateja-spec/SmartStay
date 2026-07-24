package com.smartstay.ai.dto;

public record ChatResponse(String reply, boolean success) {
    public static ChatResponse of(String reply) { return new ChatResponse(reply, true); }
    public static ChatResponse error(String message) { return new ChatResponse(message, false); }
}
