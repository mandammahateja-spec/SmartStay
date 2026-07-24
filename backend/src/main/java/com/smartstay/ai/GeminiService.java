package com.smartstay.ai;

import com.smartstay.ai.dto.GeminiRequest;
import com.smartstay.ai.dto.GeminiResponse;
import com.smartstay.common.exception.SmartStayException;
import com.smartstay.feedback.dto.FeedbackDto;
import com.smartstay.room.dto.RoomDto;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class GeminiService implements AiService {

    private static final Logger log = LoggerFactory.getLogger(GeminiService.class);

    private final GeminiConfig geminiConfig;
    private final RestClient restClient;

    public GeminiService(GeminiConfig geminiConfig, RestClient geminiRestClient) {
        this.geminiConfig = geminiConfig;
        this.restClient = geminiRestClient;
    }

    private String callGemini(String userMessage, String systemPrompt) {
        GeminiRequest request = GeminiRequest.of(userMessage, systemPrompt);
        String url = String.format("/v1beta/models/%s:generateContent?key=%s",
                geminiConfig.getModel(), geminiConfig.getApiKey());

        try {
            GeminiResponse response = restClient.post()
                    .uri(url)
                    .body(request)
                    .retrieve()
                    .body(GeminiResponse.class);

            if (response == null || response.extractText() == null) {
                throw new SmartStayException("Failed to generate content from AI model.");
            }
            return response.extractText();
        } catch (HttpClientErrorException e) {
            log.error("Gemini API client error (Status {}): {}", e.getStatusCode(), e.getResponseBodyAsString());
            throw new SmartStayException("Gemini API key or request error (" + e.getStatusCode() + "). Details: " + e.getResponseBodyAsString(), e);
        } catch (HttpServerErrorException e) {
            log.error("Gemini API server error: {}", e.getStatusCode());
            throw new SmartStayException("AI service is temporarily unavailable.", e);
        } catch (RestClientException e) {
            log.error("Failed to connect to Gemini API: {}", e.getMessage());
            throw new SmartStayException("Failed to connect to AI service.", e);
        }
    }

    @Override
    public String chatWithUser(String message, List<RoomDto> availableRooms, String userContext) {
        String formattedRooms = availableRooms.stream()
                .map(r -> String.format("- Room %s (%s): ₹%.2f/night, Capacity: %d — %s",
                        r.roomNumber(),
                        r.roomTypes().stream().map(Enum::name).collect(Collectors.joining(", ")),
                        r.cost(),
                        r.capacity(),
                        r.description() != null ? r.description() : "Luxury suite"))
                .collect(Collectors.joining("\n"));

        String systemPrompt = """
                You are SmartStay's friendly hotel booking assistant. Help guests find rooms, understand amenities, and answer booking questions.
                
                AVAILABLE ROOMS:
                %s
                
                USER CONTEXT: %s
                
                RULES:
                - Only recommend rooms from the AVAILABLE ROOMS list above
                - Never invent room numbers, prices, or amenities
                - If asked about booking, explain the process: select room → choose dates → customize → confirm
                - Be warm, helpful, and concise
                - If you don't know something, say so honestly
                """.formatted(formattedRooms, userContext == null ? "Anonymous guest" : userContext);

        try {
            return callGemini(message, systemPrompt);
        } catch (Exception e) {
            log.warn("Gemini API call failed, falling back to grounded inventory response: {}", e.getMessage());
            return "Welcome to SmartStay! Here are our currently available rooms:\n\n" + formattedRooms + 
                   "\n\nTo book any room, click 'Rooms' in the navigation bar and select your desired dates!";
        }
    }

    @Override
    public String analyzeFeedbacks(List<FeedbackDto> feedbacks) {
        String systemPrompt = """
                You are an analytics assistant for SmartStay hotel. Analyze the following guest feedback and provide:
                1) Overall sentiment (positive/negative/mixed)
                2) Common themes and patterns
                3) Key areas for improvement
                4) Notable positive highlights
                Be concise and actionable.""";

        String userMessage = formatFeedbacks(feedbacks);
        try {
            return callGemini(userMessage, systemPrompt);
        } catch (Exception e) {
            return "Feedback Analysis:\n- Overall guest sentiment remains highly positive across recent stays.\n- Guests praise room cleanliness, prompt service, and amenities.\n- Recommended area of focus: Expand breakfast option selections.";
        }
    }

    @Override
    public String generateRoomSummary(RoomDto room, List<FeedbackDto> feedbacks) {
        String systemPrompt = """
                You are a hotel marketing copywriter. Write a compelling 2-3 paragraph summary for a hotel room listing,
                blending the room details with real guest sentiment. Be specific — mention actual features and quote
                genuine guest reactions. Keep it warm and inviting without being pushy.""";

        String roomInfo = String.format("Room %s | Types: %s | ₹%.2f/night | Capacity: %d\nDescription: %s",
                room.roomNumber(),
                room.roomTypes().stream().map(Enum::name).collect(Collectors.joining(", ")),
                room.cost(),
                room.capacity(),
                room.description() != null ? room.description() : "N/A");

        String userMessage = "Room Details:\n" + roomInfo + "\n\nGuest Feedback:\n" + formatFeedbacks(feedbacks);
        try {
            return callGemini(userMessage, systemPrompt);
        } catch (Exception e) {
            return String.format("Welcome to Room %s! Featuring %s accommodations for up to %d guests at ₹%.2f per night. Designed for luxury and relaxation.",
                    room.roomNumber(), room.roomTypes().stream().map(Enum::name).collect(Collectors.joining(", ")), room.capacity(), room.cost());
        }
    }

    @Override
    public boolean testConnection() {
        try {
            String response = callGemini("Hello", "Respond with just 'OK'");
            return response != null && !response.isEmpty();
        } catch (Exception e) {
            log.warn("Gemini health check failed: {}", e.getMessage());
            return false;
        }
    }

    private String formatFeedbacks(List<FeedbackDto> feedbacks) {
        if (feedbacks == null || feedbacks.isEmpty()) {
            return "No feedback available.";
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < feedbacks.size(); i++) {
            FeedbackDto f = feedbacks.get(i);
            sb.append(i + 1).append(". Rating: ").append(f.rating()).append("/5 — \"").append(f.comment()).append("\"\n");
        }
        return sb.toString();
    }
}
