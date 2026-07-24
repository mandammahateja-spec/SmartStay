package com.smartstay.ai;

import com.smartstay.feedback.dto.FeedbackDto;
import com.smartstay.room.dto.RoomDto;
import java.util.List;

public interface AiService {
    String chatWithUser(String message, List<RoomDto> availableRooms, String userContext);
    String analyzeFeedbacks(List<FeedbackDto> feedbacks);
    String generateRoomSummary(RoomDto room, List<FeedbackDto> feedbacks);
    boolean testConnection();
}
