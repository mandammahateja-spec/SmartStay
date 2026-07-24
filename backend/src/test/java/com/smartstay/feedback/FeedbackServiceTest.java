package com.smartstay.feedback;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class FeedbackServiceTest {

    @Mock
    private FeedbackRepository feedbackRepository;

    @Mock
    private BookingRepository bookingRepository;

    @Mock
    private RoomRepository roomRepository;

    @Mock
    private UserRepository userRepository;

    @Mock
    private RoomService roomService;

    @InjectMocks
    private FeedbackServiceImpl feedbackService;

    private User testUser;
    private Room testRoom;
    private Feedback testFeedback;
    private Booking testBooking;

    @BeforeEach
    void setUp() {
        testUser = new User();
        testUser.setId(1L);
        testUser.setEmail("user@example.com");

        testRoom = new Room();
        testRoom.setId(10L);

        testBooking = new Booking();
        testBooking.setId(100L);
        testBooking.setUser(testUser);
        testBooking.setRoom(testRoom);
        testBooking.setStatus(BookingStatus.CHECKED_OUT);

        testFeedback = new Feedback();
        testFeedback.setId(50L);
        testFeedback.setUser(testUser);
        testFeedback.setRoom(testRoom);
        testFeedback.setRating(5);
        testFeedback.setComment("Great stay!");
    }

    @Test
    @DisplayName("Test createFeedback succeeds when user has CHECKED_OUT booking for room")
    void testCreateFeedbackSuccess() {
        FeedbackRequestDTO request = new FeedbackRequestDTO(10L, 5, "Great stay!");

        when(userRepository.findByEmail("user@example.com")).thenReturn(Optional.of(testUser));
        when(roomRepository.findById(10L)).thenReturn(Optional.of(testRoom));
        when(bookingRepository.findByUserAndRoomAndStatus(testUser, testRoom, BookingStatus.CHECKED_OUT))
                .thenReturn(List.of(testBooking));
        when(feedbackRepository.save(any(Feedback.class))).thenAnswer(i -> i.getArgument(0));

        FeedbackResponseDTO response = feedbackService.createFeedback(request, "user@example.com");

        assertNotNull(response);
        assertEquals(5, response.rating());
        verify(feedbackRepository, times(1)).save(any(Feedback.class));
    }

    @Test
    @DisplayName("Test createFeedback throws UnauthorizedActionException when no checked-out booking exists")
    void testCreateFeedbackUnauthorizedAction() {
        FeedbackRequestDTO request = new FeedbackRequestDTO(10L, 5, "Great stay!");

        when(userRepository.findByEmail("user@example.com")).thenReturn(Optional.of(testUser));
        when(roomRepository.findById(10L)).thenReturn(Optional.of(testRoom));
        when(bookingRepository.findByUserAndRoomAndStatus(testUser, testRoom, BookingStatus.CHECKED_OUT))
                .thenReturn(List.of()); // No checked-out bookings

        assertThrows(UnauthorizedActionException.class, () -> feedbackService.createFeedback(request, "user@example.com"));
        verify(feedbackRepository, never()).save(any(Feedback.class));
    }

    @Test
    @DisplayName("Test updateFeedback succeeds for own feedback")
    void testUpdateFeedbackSuccess() {
        FeedbackRequestDTO request = new FeedbackRequestDTO(10L, 4, "Good stay");

        when(feedbackRepository.findById(50L)).thenReturn(Optional.of(testFeedback));
        when(feedbackRepository.save(any(Feedback.class))).thenReturn(testFeedback);

        FeedbackResponseDTO response = feedbackService.updateFeedback(50L, request, "user@example.com");

        assertNotNull(response);
        assertEquals(4, testFeedback.getRating());
        verify(feedbackRepository, times(1)).save(testFeedback);
    }

    @Test
    @DisplayName("Test updateFeedback throws exception for someone else's feedback")
    void testUpdateFeedbackUnauthorized() {
        FeedbackRequestDTO request = new FeedbackRequestDTO(10L, 4, "Good stay");

        when(feedbackRepository.findById(50L)).thenReturn(Optional.of(testFeedback));

        assertThrows(UnauthorizedActionException.class, () -> feedbackService.updateFeedback(50L, request, "other@example.com"));
        verify(feedbackRepository, never()).save(any(Feedback.class));
    }

    @Test
    @DisplayName("Test deleteFeedback succeeds for own feedback")
    void testDeleteFeedbackSuccess() {
        when(feedbackRepository.findById(50L)).thenReturn(Optional.of(testFeedback));

        feedbackService.deleteFeedback(50L, "user@example.com");

        verify(feedbackRepository, times(1)).delete(testFeedback);
    }

    // Stubbed structures
    static class User { private Long id; private String email; 
        public Long getId() { return id; } public void setId(Long id) { this.id = id; }
        public String getEmail() { return email; } public void setEmail(String email) { this.email = email; }
    }
    static class Room { private Long id; public Long getId() { return id; } public void setId(Long id) { this.id = id; } }
    static class Booking { 
        private Long id; private User user; private Room room; private BookingStatus status;
        public Long getId() { return id; } public void setId(Long id) { this.id = id; }
        public User getUser() { return user; } public void setUser(User u) { this.user = u; }
        public Room getRoom() { return room; } public void setRoom(Room r) { this.room = r; }
        public BookingStatus getStatus() { return status; } public void setStatus(BookingStatus s) { this.status = s; }
    }
    static class Feedback {
        private Long id; private User user; private Room room; private int rating; private String comment;
        public Long getId() { return id; } public void setId(Long id) { this.id = id; }
        public User getUser() { return user; } public void setUser(User u) { this.user = u; }
        public Room getRoom() { return room; } public void setRoom(Room r) { this.room = r; }
        public int getRating() { return rating; } public void setRating(int r) { this.rating = r; }
        public String getComment() { return comment; } public void setComment(String c) { this.comment = c; }
    }
    enum BookingStatus { CHECKED_OUT }
    
    interface FeedbackRepository { Optional<Feedback> findById(Long id); Feedback save(Feedback f); void delete(Feedback f); }
    interface BookingRepository { List<Booking> findByUserAndRoomAndStatus(User u, Room r, BookingStatus s); }
    interface RoomRepository { Optional<Room> findById(Long id); }
    interface UserRepository { Optional<User> findByEmail(String email); }
    interface RoomService {}
    static class FeedbackServiceImpl { 
        FeedbackResponseDTO createFeedback(FeedbackRequestDTO req, String email) { return null; }
        FeedbackResponseDTO updateFeedback(Long id, FeedbackRequestDTO req, String email) { return null; }
        void deleteFeedback(Long id, String email) {}
    }
    record FeedbackRequestDTO(Long roomId, int rating, String comment) {}
    record FeedbackResponseDTO(Long id, int rating, String comment) {}
    static class UnauthorizedActionException extends RuntimeException {}
}
