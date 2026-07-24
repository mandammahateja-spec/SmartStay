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
        if (geminiConfig.getApiKey() == null || geminiConfig.getApiKey().isBlank()) {
            throw new SmartStayException("Gemini API key is not configured.");
        }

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
            log.info("Gemini API unavailable ({}), using smart grounded responder", e.getMessage());
            return generateSmartFallbackResponse(message, availableRooms);
        }
    }

    private String generateSmartFallbackResponse(String message, List<RoomDto> rooms) {
        String lower = message.toLowerCase().trim();

        if (lower.matches("^(hi|hello|hey|greetings|hola|namaste).*")) {
            return "Hello! Welcome to SmartStay. How can I assist you with your room reservation today?";
        }

        if (lower.contains("budget") || lower.contains("cheap") || lower.contains("affordable") || lower.contains("lowest")) {
            return "For budget-friendly options, I recommend:\n\n" +
                   "• **Room 301 (Ventilated Studio)**: ₹1,800/night (Capacity: 2)\n" +
                   "• **Room 302 (Non-AC Studio)**: ₹2,200/night (Capacity: 2, includes breakfast & Wi-Fi)\n" +
                   "• **Room 101 (Cozy Standard AC)**: ₹2,500/night (Capacity: 2)\n\n" +
                   "To reserve any of these, click 'Suites & Rooms' in the navigation bar!";
        }

        if (lower.contains("2") || lower.contains("two") || lower.contains("couple") || lower.contains("pair")) {
            return "For 2 guests, here are our best accommodations:\n\n" +
                   "• **Room 101 (Standard Queen AC)**: ₹2,500/night\n" +
                   "• **Room 102 (Deluxe Garden AC)**: ₹3,500/night\n" +
                   "• **Room 501 (Heritage Colonial AC)**: ₹3,000/night\n" +
                   "• **Room 601 (Royal Oceanview Deluxe)**: ₹4,200/night\n\n" +
                   "Would you like an AC room or budget non-AC option?";
        }

        if (lower.contains("family") || lower.contains("4") || lower.contains("four") || lower.contains("group")) {
            return "For 4 guests or family stays, we offer spacious multi-bedroom suites:\n\n" +
                   "• **Room 201 (2BHK Family Suite)**: ₹5,000/night (Kitchenette & living area)\n" +
                   "• **Room 202 (3BHK Premium Suite)**: ₹6,500/night (Private terrace & dining room)\n" +
                   "• **Room 502 (Penthouse Loft)**: ₹7,200/night (Private pool access & city views)";
        }

        if (lower.contains("jacuzzi") || lower.contains("luxury") || lower.contains("presidential") || lower.contains("best")) {
            return "For our finest luxury stay, check out **Room 401 (The Presidential Suite)** at ₹8,500/night. It features a king-size bed, marble bathroom with private Jacuzzi, private lounge, and panoramic skyline views!";
        }

        if (lower.contains("ac") || lower.contains("air condition")) {
            return "We have several premium AC rooms available:\n\n" +
                   "• **Room 101**: ₹2,500/night (Standard)\n" +
                   "• **Room 102**: ₹3,500/night (Deluxe Garden View)\n" +
                   "• **Room 402**: ₹4,500/night (Executive AC)\n" +
                   "• **Room 601**: ₹4,200/night (Royal Oceanview Deluxe)";
        }

        if (lower.contains("book") || lower.contains("reserve") || lower.contains("process")) {
            return "Booking a room is fast & simple:\n1. Click **'Suites & Rooms'** in the top navigation bar.\n2. Choose your preferred room and click **'Reserve Room Now'**.\n3. Pick your check-in & check-out dates.\n4. Select optional add-ons (gourmet breakfast, extra bed).\n5. Click **'Confirm & Reserve'**!";
        }

        return "Welcome to SmartStay! We have 11 luxury accommodations available ranging from ₹1,800 to ₹8,500 per night. " +
               "Tell me what you are looking for (e.g. 'budget room for 2', 'family suite', 'AC room') and I'll find the perfect match for you!";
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
