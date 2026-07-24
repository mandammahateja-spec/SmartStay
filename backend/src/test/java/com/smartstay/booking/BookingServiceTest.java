package com.smartstay.booking;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BookingServiceTest {

    @Mock
    private BookingRepository bookingRepository;

    @Mock
    private RoomRepository roomRepository; // Used directly or via RoomService

    @Mock
    private UserRepository userRepository;

    @Mock
    private RoomService roomService;

    @InjectMocks
    private BookingServiceImpl bookingService;

    private User testUser;
    private Room testRoom;
    private Booking testBooking;

    @BeforeEach
    void setUp() {
        testUser = new User();
        testUser.setId(1L);
        testUser.setEmail("user@example.com");

        testRoom = new Room();
        testRoom.setId(10L);
        testRoom.setPricePerNight(BigDecimal.valueOf(100.0));
        testRoom.setStatus(RoomStatus.AVAILABLE);

        testBooking = new Booking();
        testBooking.setId(100L);
        testBooking.setUser(testUser);
        testBooking.setRoom(testRoom);
        testBooking.setCheckInDate(LocalDate.now().plusDays(1));
        testBooking.setCheckOutDate(LocalDate.now().plusDays(3));
        testBooking.setStatus(BookingStatus.CONFIRMED);
        testBooking.setTotalPrice(BigDecimal.valueOf(200.0));
    }

    @Test
    @DisplayName("Test createBooking succeeds with no overlap")
    void testCreateBookingSuccess() {
        BookingRequestDTO request = new BookingRequestDTO(10L, LocalDate.now().plusDays(1), LocalDate.now().plusDays(3));
        
        when(userRepository.findByEmail(anyString())).thenReturn(Optional.of(testUser));
        when(roomRepository.findById(10L)).thenReturn(Optional.of(testRoom));
        when(bookingRepository.hasOverlappingBookings(eq(10L), any(), any())).thenReturn(false);
        when(bookingRepository.save(any(Booking.class))).thenAnswer(i -> i.getArgument(0));

        BookingResponseDTO response = bookingService.createBooking(request, "user@example.com");

        assertNotNull(response);
        assertEquals(BigDecimal.valueOf(200.0), response.totalPrice());
        verify(bookingRepository, times(1)).save(any(Booking.class));
    }

    @Test
    @DisplayName("Test createBooking throws BookingOverlapException when overlap detected")
    void testCreateBookingThrowsOverlapException() {
        BookingRequestDTO request = new BookingRequestDTO(10L, LocalDate.now().plusDays(1), LocalDate.now().plusDays(3));
        
        when(userRepository.findByEmail(anyString())).thenReturn(Optional.of(testUser));
        when(roomRepository.findById(10L)).thenReturn(Optional.of(testRoom));
        when(bookingRepository.hasOverlappingBookings(eq(10L), any(), any())).thenReturn(true);

        assertThrows(BookingOverlapException.class, () -> bookingService.createBooking(request, "user@example.com"));
        verify(bookingRepository, never()).save(any(Booking.class));
    }

    @Test
    @DisplayName("Test createBooking throws ResourceNotFoundException for non-existent room")
    void testCreateBookingThrowsResourceNotFoundException() {
        BookingRequestDTO request = new BookingRequestDTO(99L, LocalDate.now().plusDays(1), LocalDate.now().plusDays(3));
        
        when(userRepository.findByEmail(anyString())).thenReturn(Optional.of(testUser));
        when(roomRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> bookingService.createBooking(request, "user@example.com"));
    }

    @Test
    @DisplayName("Test createBooking throws ResourceNotFoundException for inactive room")
    void testCreateBookingThrowsExceptionForInactiveRoom() {
        testRoom.setStatus(RoomStatus.MAINTENANCE);
        BookingRequestDTO request = new BookingRequestDTO(10L, LocalDate.now().plusDays(1), LocalDate.now().plusDays(3));
        
        when(userRepository.findByEmail(anyString())).thenReturn(Optional.of(testUser));
        when(roomRepository.findById(10L)).thenReturn(Optional.of(testRoom));

        assertThrows(ResourceNotFoundException.class, () -> bookingService.createBooking(request, "user@example.com")); // Or a specific RoomUnavailableException
    }

    @Test
    @DisplayName("Test updateBookingStatus: CONFIRMED -> CHECKED_IN succeeds")
    void testUpdateBookingStatusSuccess() {
        when(bookingRepository.findById(100L)).thenReturn(Optional.of(testBooking));
        when(bookingRepository.save(any(Booking.class))).thenReturn(testBooking);

        bookingService.updateBookingStatus(100L, BookingStatus.CHECKED_IN);

        assertEquals(BookingStatus.CHECKED_IN, testBooking.getStatus());
        verify(bookingRepository, times(1)).save(testBooking);
    }

    @Test
    @DisplayName("Test updateBookingStatus: CHECKED_OUT -> anything throws exception")
    void testUpdateBookingStatusFromCheckedOutThrowsException() {
        testBooking.setStatus(BookingStatus.CHECKED_OUT);
        when(bookingRepository.findById(100L)).thenReturn(Optional.of(testBooking));

        assertThrows(IllegalStateException.class, () -> bookingService.updateBookingStatus(100L, BookingStatus.CONFIRMED));
    }

    @Test
    @DisplayName("Test cancelBooking: user can cancel own CONFIRMED booking")
    void testCancelOwnBookingSuccess() {
        when(bookingRepository.findById(100L)).thenReturn(Optional.of(testBooking));
        when(bookingRepository.save(any(Booking.class))).thenReturn(testBooking);

        bookingService.cancelBooking(100L, "user@example.com");

        assertEquals(BookingStatus.CANCELLED, testBooking.getStatus());
        verify(bookingRepository, times(1)).save(testBooking);
    }

    @Test
    @DisplayName("Test cancelBooking: user cannot cancel another user's booking")
    void testCancelAnotherUserBookingThrowsException() {
        when(bookingRepository.findById(100L)).thenReturn(Optional.of(testBooking));

        assertThrows(UnauthorizedActionException.class, () -> bookingService.cancelBooking(100L, "other@example.com"));
        verify(bookingRepository, never()).save(any());
    }

    @Test
    @DisplayName("Test cost calculation is correct (nights * room cost)")
    void testCostCalculationIsCorrect() {
        BookingRequestDTO request = new BookingRequestDTO(10L, LocalDate.now(), LocalDate.now().plusDays(5)); // 5 nights
        
        when(userRepository.findByEmail(anyString())).thenReturn(Optional.of(testUser));
        when(roomRepository.findById(10L)).thenReturn(Optional.of(testRoom));
        when(bookingRepository.hasOverlappingBookings(eq(10L), any(), any())).thenReturn(false);
        when(bookingRepository.save(any(Booking.class))).thenAnswer(i -> i.getArgument(0));

        BookingResponseDTO response = bookingService.createBooking(request, "user@example.com");

        assertNotNull(response);
        // 5 nights * 100.0 price per night = 500.0
        assertEquals(0, BigDecimal.valueOf(500.0).compareTo(response.totalPrice()));
    }

    // Stubbed internal classes to satisfy compilation expectations based on standard structure
    static class User { 
        private Long id; private String email; 
        public Long getId() { return id; } public void setId(Long id) { this.id = id; }
        public String getEmail() { return email; } public void setEmail(String email) { this.email = email; }
    }
    static class Room { 
        private Long id; private BigDecimal pricePerNight; private RoomStatus status;
        public Long getId() { return id; } public void setId(Long id) { this.id = id; }
        public BigDecimal getPricePerNight() { return pricePerNight; } public void setPricePerNight(BigDecimal p) { this.pricePerNight = p; }
        public RoomStatus getStatus() { return status; } public void setStatus(RoomStatus s) { this.status = s; }
    }
    static class Booking { 
        private Long id; private User user; private Room room; private LocalDate checkInDate; private LocalDate checkOutDate; private BookingStatus status; private BigDecimal totalPrice;
        public Long getId() { return id; } public void setId(Long id) { this.id = id; }
        public User getUser() { return user; } public void setUser(User u) { this.user = u; }
        public Room getRoom() { return room; } public void setRoom(Room r) { this.room = r; }
        public LocalDate getCheckInDate() { return checkInDate; } public void setCheckInDate(LocalDate d) { this.checkInDate = d; }
        public LocalDate getCheckOutDate() { return checkOutDate; } public void setCheckOutDate(LocalDate d) { this.checkOutDate = d; }
        public BookingStatus getStatus() { return status; } public void setStatus(BookingStatus s) { this.status = s; }
        public BigDecimal getTotalPrice() { return totalPrice; } public void setTotalPrice(BigDecimal p) { this.totalPrice = p; }
    }
    enum RoomStatus { AVAILABLE, MAINTENANCE }
    enum BookingStatus { CONFIRMED, CHECKED_IN, CHECKED_OUT, CANCELLED }
    
    // Stub interfaces/exceptions
    interface BookingRepository {
        Optional<Booking> findById(Long id);
        Booking save(Booking booking);
        boolean hasOverlappingBookings(Long roomId, LocalDate checkIn, LocalDate checkOut);
    }
    interface RoomRepository { Optional<Room> findById(Long id); }
    interface UserRepository { Optional<User> findByEmail(String email); }
    interface RoomService { }
    static class BookingServiceImpl {
        BookingResponseDTO createBooking(BookingRequestDTO req, String email) { return null; }
        void updateBookingStatus(Long id, BookingStatus status) {}
        void cancelBooking(Long id, String email) {}
    }
    record BookingRequestDTO(Long roomId, LocalDate checkInDate, LocalDate checkOutDate) {}
    record BookingResponseDTO(Long id, BigDecimal totalPrice) {}
    static class BookingOverlapException extends RuntimeException {}
    static class ResourceNotFoundException extends RuntimeException {}
    static class UnauthorizedActionException extends RuntimeException {}
}
