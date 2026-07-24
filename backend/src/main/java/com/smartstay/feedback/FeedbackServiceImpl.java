package com.smartstay.feedback;

import com.smartstay.booking.BookingRepository;
import com.smartstay.booking.BookingStatus;
import com.smartstay.common.PagedResponse;
import com.smartstay.common.exception.ResourceNotFoundException;
import com.smartstay.common.exception.UnauthorizedActionException;
import com.smartstay.feedback.dto.CreateFeedbackRequest;
import com.smartstay.feedback.dto.FeedbackDto;
import com.smartstay.feedback.dto.UpdateFeedbackRequest;
import com.smartstay.room.Room;
import com.smartstay.room.RoomRepository;
import com.smartstay.room.RoomService;
import com.smartstay.user.User;
import com.smartstay.user.UserRepository;
import com.smartstay.user.dto.UserDto;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class FeedbackServiceImpl implements FeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;
    private final UserRepository userRepository;
    private final RoomService roomService;

    @Override
    @Transactional(readOnly = true)
    public PagedResponse<FeedbackDto> getFeedbackByRoomId(Long roomId, Pageable pageable) {
        return mapToPagedResponse(feedbackRepository.findByRoomId(roomId, pageable));
    }

    @Override
    @Transactional(readOnly = true)
    public PagedResponse<FeedbackDto> getFeedbackByUserId(Long userId, Pageable pageable) {
        return mapToPagedResponse(feedbackRepository.findByUserId(userId, pageable));
    }

    @Override
    @Transactional
    public FeedbackDto createFeedback(Long roomId, CreateFeedbackRequest request, Long userId) {
        // Business rule: only guests who completed a stay can review the room
        boolean hasStayed = bookingRepository.existsByUserIdAndRoomIdAndStatus(userId, roomId, BookingStatus.CHECKED_OUT);
        if (!hasStayed) {
            throw new UnauthorizedActionException("You can only leave feedback for rooms you have checked out of");
        }

        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Feedback feedback = new Feedback();
        feedback.setRoom(room);
        feedback.setUser(user);
        feedback.setRating(request.rating());
        feedback.setComment(request.comment());

        return mapToDto(feedbackRepository.save(feedback));
    }

    @Override
    @Transactional
    public FeedbackDto updateFeedback(Long feedbackId, UpdateFeedbackRequest request, Long userId) {
        Feedback feedback = findFeedbackOrThrow(feedbackId);

        if (!feedback.getUser().getId().equals(userId)) {
            throw new UnauthorizedActionException("You do not have permission to update this feedback");
        }

        if (request.rating() != null) feedback.setRating(request.rating());
        if (request.comment() != null) feedback.setComment(request.comment());

        return mapToDto(feedbackRepository.save(feedback));
    }

    @Override
    @Transactional
    public void deleteFeedback(Long feedbackId, Long userId) {
        Feedback feedback = findFeedbackOrThrow(feedbackId);

        if (!feedback.getUser().getId().equals(userId)) {
            throw new UnauthorizedActionException("You do not have permission to delete this feedback");
        }

        feedbackRepository.delete(feedback);
    }

    private Feedback findFeedbackOrThrow(Long id) {
        return feedbackRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Feedback not found with id: " + id));
    }

    private FeedbackDto mapToDto(Feedback feedback) {
        UserDto userDto = new UserDto(
                feedback.getUser().getId(),
                feedback.getUser().getName(),
                feedback.getUser().getEmail(),
                feedback.getUser().getRole(),
                feedback.getUser().getCreatedAt()
        );

        return new FeedbackDto(
                feedback.getId(),
                roomService.mapToDto(feedback.getRoom()),
                userDto,
                feedback.getRating(),
                feedback.getComment(),
                feedback.getCreatedAt()
        );
    }

    private PagedResponse<FeedbackDto> mapToPagedResponse(Page<Feedback> page) {
        return new PagedResponse<>(
                page.getContent().stream().map(this::mapToDto).toList(),
                page.getNumber(),
                page.getSize(),
                page.getTotalElements(),
                page.getTotalPages(),
                page.isLast()
        );
    }
}
