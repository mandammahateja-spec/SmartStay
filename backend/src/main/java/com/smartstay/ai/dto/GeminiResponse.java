package com.smartstay.ai.dto;

import java.util.List;

public record GeminiResponse(
    List<Candidate> candidates,
    UsageMetadata usageMetadata
) {
    public record Candidate(Content content, String finishReason) {
        public record Content(String role, List<Part> parts) {}
        public record Part(String text) {}
    }

    public record UsageMetadata(Integer promptTokenCount, Integer candidatesTokenCount, Integer totalTokenCount) {}

    public String extractText() {
        if (candidates != null && !candidates.isEmpty()) {
            var candidate = candidates.get(0);
            if (candidate.content() != null && candidate.content().parts() != null && !candidate.content().parts().isEmpty()) {
                return candidate.content().parts().get(0).text();
            }
        }
        return null;
    }
}
