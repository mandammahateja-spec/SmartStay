package com.smartstay.feedback;

import com.smartstay.common.PagedResponse;
import com.smartstay.feedback.dto.CreateFeedbackRequest;
import com.smartstay.feedback.dto.FeedbackDto;
import com.smartstay.feedback.dto.UpdateFeedbackRequest;
import org.springframework.data.domain.Pageable;

public interface FeedbackService {
    PagedResponse<FeedbackDto> getFeedbackByRoomId(Long roomId, Pageable pageable);
    PagedResponse<FeedbackDto> getFeedbackByUserId(Long userId, Pageable pageable);
    FeedbackDto createFeedback(Long roomId, CreateFeedbackRequest request, Long userId);
    FeedbackDto updateFeedback(Long feedbackId, UpdateFeedbackRequest request, Long userId);
    void deleteFeedback(Long feedbackId, Long userId);
}
