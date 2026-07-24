package com.smartstay.ai.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record GeminiRequest(
    List<Content> contents,
    SystemInstruction systemInstruction,
    GenerationConfig generationConfig
) {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    public record Content(String role, List<Part> parts) {
        public static Content user(String text) {
            return new Content("user", List.of(new Part(text)));
        }
    }

    public record SystemInstruction(List<Part> parts) {
        public static SystemInstruction of(String text) {
            return new SystemInstruction(List.of(new Part(text)));
        }
    }

    public record Part(String text) {}

    public record GenerationConfig(Double temperature, Integer maxOutputTokens, Double topP) {
        public static GenerationConfig defaults() {
            return new GenerationConfig(0.7, 2048, 0.95);
        }
    }

    public static GeminiRequest of(String userMessage, String systemPrompt) {
        return new GeminiRequest(
            List.of(Content.user(userMessage)),
            systemPrompt != null ? SystemInstruction.of(systemPrompt) : null,
            GenerationConfig.defaults()
        );
    }
}
