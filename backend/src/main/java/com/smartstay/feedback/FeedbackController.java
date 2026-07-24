package com.smartstay.feedback;

import com.smartstay.common.ApiResponse;
import com.smartstay.feedback.dto.CreateFeedbackRequest;
import com.smartstay.feedback.dto.FeedbackDto;
import com.smartstay.feedback.dto.UpdateFeedbackRequest;
import com.smartstay.security.SecurityUserDetails;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@Tag(name = "Feedback")
@RequiredArgsConstructor
public class FeedbackController {

    private final FeedbackService feedbackService;

    @PostMapping("/api/rooms/{roomId}/feedback")
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasRole('USER')")
    public ApiResponse<FeedbackDto> createFeedback(
            @PathVariable Long roomId,
            @Valid @RequestBody CreateFeedbackRequest request,
            @AuthenticationPrincipal SecurityUserDetails userDetails) {
        return ApiResponse.success("Feedback submitted successfully", feedbackService.createFeedback(roomId, request, userDetails.getId()));
    }

    @PutMapping("/api/feedback/{id}")
    @PreAuthorize("hasRole('USER')")
    public ApiResponse<FeedbackDto> updateFeedback(
            @PathVariable Long id,
            @Valid @RequestBody UpdateFeedbackRequest request,
            @AuthenticationPrincipal SecurityUserDetails userDetails) {
        return ApiResponse.success("Feedback updated successfully", feedbackService.updateFeedback(id, request, userDetails.getId()));
    }

    @DeleteMapping("/api/feedback/{id}")
    @PreAuthorize("hasRole('USER')")
    public ApiResponse<Void> deleteFeedback(
            @PathVariable Long id,
            @AuthenticationPrincipal SecurityUserDetails userDetails) {
        feedbackService.deleteFeedback(id, userDetails.getId());
        return ApiResponse.success("Feedback deleted successfully", null);
    }
}
