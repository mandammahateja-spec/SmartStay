package com.smartstay.room;

import com.smartstay.common.ApiResponse;
import com.smartstay.common.PagedResponse;
import com.smartstay.feedback.FeedbackService;
import com.smartstay.feedback.dto.FeedbackDto;
import com.smartstay.room.dto.CreateRoomRequest;
import com.smartstay.room.dto.RoomDto;
import com.smartstay.room.dto.UpdateRoomRequest;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/rooms")
@Tag(name = "Rooms")
@RequiredArgsConstructor
public class RoomController {

    private final RoomService roomService;
    private final FeedbackService feedbackService;

    @GetMapping
    public ApiResponse<PagedResponse<RoomDto>> getAllRooms(
            Pageable pageable, 
            @RequestParam(defaultValue = "false") boolean showInactive) {
        return ApiResponse.success("Rooms retrieved successfully", roomService.getAllRooms(pageable, showInactive));
    }

    @GetMapping("/{id}")
    public ApiResponse<RoomDto> getRoomById(@PathVariable Long id) {
        return ApiResponse.success("Room retrieved successfully", roomService.getRoomById(id));
    }

    @GetMapping("/{id}/feedback")
    public ApiResponse<PagedResponse<FeedbackDto>> getRoomFeedback(@PathVariable Long id, Pageable pageable) {
        return ApiResponse.success("Feedback retrieved successfully", feedbackService.getFeedbackByRoomId(id, pageable));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<RoomDto> createRoom(@Valid @RequestBody CreateRoomRequest request) {
        return ApiResponse.success("Room created successfully", roomService.createRoom(request));
    }

    @PatchMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<RoomDto> updateRoom(@PathVariable Long id, @Valid @RequestBody UpdateRoomRequest request) {
        return ApiResponse.success("Room updated successfully", roomService.updateRoom(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<Void> deleteRoom(@PathVariable Long id) {
        roomService.deleteRoom(id);
        return ApiResponse.success("Room soft-deleted successfully", null);
    }
}
