package com.smartstay.ai;

import com.smartstay.ai.dto.ChatRequest;
import com.smartstay.ai.dto.ChatResponse;
import com.smartstay.common.ApiResponse;
import com.smartstay.common.PagedResponse;
import com.smartstay.feedback.FeedbackService;
import com.smartstay.feedback.dto.FeedbackDto;
import com.smartstay.room.RoomService;
import com.smartstay.room.dto.RoomDto;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ai")
@Tag(name = "AI Assistant")
@RequiredArgsConstructor
public class AiController {

    private final AiService aiService;
    private final RoomService roomService;
    private final FeedbackService feedbackService;

    @PostMapping("/chat")
    public ApiResponse<ChatResponse> chat(@Valid @RequestBody ChatRequest request) {
        try {
            // Fetch active rooms so the LLM can ground its answers in real inventory
            PagedResponse<RoomDto> roomPage = roomService.getAllRooms(PageRequest.of(0, 50), false);
            List<RoomDto> rooms = roomPage.content();

            String userContext = "Anonymous guest";
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth != null && auth.isAuthenticated() && !"anonymousUser".equals(auth.getPrincipal())) {
                userContext = "Authenticated user: " + auth.getName();
            }

            String reply = aiService.chatWithUser(request.message(), rooms, userContext);
            return ApiResponse.success(ChatResponse.of(reply));
        } catch (Exception e) {
            return ApiResponse.success(ChatResponse.error("AI service is currently unavailable. Please try again later."));
        }
    }

    @GetMapping("/analyze-room/{roomId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<ChatResponse> analyzeRoom(@PathVariable Long roomId) {
        try {
            PagedResponse<FeedbackDto> feedbackPage = feedbackService.getFeedbackByRoomId(roomId, PageRequest.of(0, 100));
            String analysis = aiService.analyzeFeedbacks(feedbackPage.content());
            return ApiResponse.success(ChatResponse.of(analysis));
        } catch (Exception e) {
            return ApiResponse.success(ChatResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/analyze-all")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<ChatResponse> analyzeAll() {
        try {
            // Grab a broad sample of recent feedback for the analysis
            PagedResponse<FeedbackDto> feedbackPage = feedbackService.getFeedbackByRoomId(null, PageRequest.of(0, 100));
            String analysis = aiService.analyzeFeedbacks(feedbackPage.content());
            return ApiResponse.success(ChatResponse.of(analysis));
        } catch (Exception e) {
            return ApiResponse.success(ChatResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/room-summary/{roomId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<ChatResponse> generateRoomSummary(@PathVariable Long roomId) {
        try {
            RoomDto room = roomService.getRoomById(roomId);
            PagedResponse<FeedbackDto> feedbackPage = feedbackService.getFeedbackByRoomId(roomId, PageRequest.of(0, 50));
            String summary = aiService.generateRoomSummary(room, feedbackPage.content());
            return ApiResponse.success(ChatResponse.of(summary));
        } catch (Exception e) {
            return ApiResponse.success(ChatResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/health")
    public ApiResponse<ChatResponse> health() {
        boolean isHealthy = aiService.testConnection();
        if (isHealthy) {
            return ApiResponse.success("Gemini AI is connected", ChatResponse.of("OK"));
        } else {
            return ApiResponse.success("Gemini AI connection failed", ChatResponse.error("Connection failed"));
        }
    }
}
