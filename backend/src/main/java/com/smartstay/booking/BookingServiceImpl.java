package com.smartstay.booking;

import com.smartstay.booking.dto.BookingDto;
import com.smartstay.booking.dto.CreateBookingRequest;
import com.smartstay.booking.dto.UpdateBookingStatusRequest;
import com.smartstay.common.PagedResponse;
import com.smartstay.common.exception.BookingOverlapException;
import com.smartstay.common.exception.ResourceNotFoundException;
import com.smartstay.common.exception.SmartStayException;
import com.smartstay.common.exception.UnauthorizedActionException;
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

import java.math.BigDecimal;
import java.time.temporal.ChronoUnit;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;
    private final UserRepository userRepository;
    private final RoomService roomService;

    @Override
    @Transactional(readOnly = true)
    public PagedResponse<BookingDto> getAllBookings(Pageable pageable, BookingStatus filterStatus) {
        Page<Booking> page = filterStatus != null
                ? bookingRepository.findByStatus(filterStatus, pageable)
                : bookingRepository.findAll(pageable);

        return mapToPagedResponse(page);
    }

    @Override
    @Transactional(readOnly = true)
    public PagedResponse<BookingDto> getUserBookings(Long userId, Pageable pageable) {
        return mapToPagedResponse(bookingRepository.findByUserId(userId, pageable));
    }

    @Override
    @Transactional(readOnly = true)
    public BookingDto getBookingById(Long id) {
        return mapToDto(findBookingOrThrow(id));
    }

    @Override
    @Transactional
    public BookingDto createBooking(CreateBookingRequest request, Long userId) {
        Room room = roomRepository.findById(request.roomId())
                .orElseThrow(() -> new ResourceNotFoundException("Room not found"));

        if (!room.getIsActive()) {
            throw new SmartStayException("Cannot book an inactive room");
        }

        if (!request.startTime().isBefore(request.endTime())) {
            throw new SmartStayException("Start time must be before end time");
        }

        if (bookingRepository.hasOverlappingBookings(room.getId(), request.startTime(), request.endTime())) {
            throw new BookingOverlapException("Room is not available for the selected dates");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Calculate cost: ceiling of hours/24 gives number of nights, multiplied by nightly rate
        long durationHours = ChronoUnit.HOURS.between(request.startTime(), request.endTime());
        long nights = (long) Math.ceil(durationHours / 24.0);
        BigDecimal totalCost = room.getCost().multiply(BigDecimal.valueOf(nights));

        Booking booking = new Booking();
        booking.setRoom(room);
        booking.setUser(user);
        booking.setStartTime(request.startTime());
        booking.setEndTime(request.endTime());
        booking.setDurationHours((int) durationHours);
        booking.setPaymentMethod(request.paymentMethod());
        booking.setPhoneNumber(request.phoneNumber());
        booking.setStatus(BookingStatus.CONFIRMED);
        booking.setTotalCost(totalCost);

        // Apply customizations, defaulting all to false if not provided
        BookingCustomizations customizations = new BookingCustomizations();
        if (request.customizations() != null) {
            customizations.setExtraBed(Boolean.TRUE.equals(request.customizations().isExtraBed()));
            customizations.setBreakfast(Boolean.TRUE.equals(request.customizations().isBreakfast()));
            customizations.setAirportPickup(Boolean.TRUE.equals(request.customizations().isAirportPickup()));
            customizations.setLateCheckout(Boolean.TRUE.equals(request.customizations().isLateCheckout()));
            customizations.setRoomDecoration(Boolean.TRUE.equals(request.customizations().isRoomDecoration()));
        }
        booking.setCustomizations(customizations);

        return mapToDto(bookingRepository.save(booking));
    }

    @Override
    @Transactional
    public BookingDto updateBookingStatus(Long id, UpdateBookingStatusRequest request) {
        Booking booking = findBookingOrThrow(id);

        BookingStatus currentStatus = booking.getStatus();
        BookingStatus targetStatus = request.status();

        // Enforce valid state machine transitions to prevent impossible status changes
        boolean validTransition = switch (currentStatus) {
            case CONFIRMED -> targetStatus == BookingStatus.CHECKED_IN || targetStatus == BookingStatus.CANCELLED;
            case CHECKED_IN -> targetStatus == BookingStatus.CHECKED_OUT;
            case CHECKED_OUT, CANCELLED -> false;
        };

        if (!validTransition) {
            throw new SmartStayException("Cannot transition booking from " + currentStatus + " to " + targetStatus);
        }

        booking.setStatus(targetStatus);
        return mapToDto(bookingRepository.save(booking));
    }

    @Override
    @Transactional
    public void cancelBooking(Long bookingId, Long userId, boolean isAdmin) {
        Booking booking = findBookingOrThrow(bookingId);

        if (!isAdmin && !booking.getUser().getId().equals(userId)) {
            throw new UnauthorizedActionException("You do not have permission to cancel this booking");
        }

        if (booking.getStatus() == BookingStatus.CHECKED_IN || booking.getStatus() == BookingStatus.CHECKED_OUT) {
            throw new SmartStayException("Cannot cancel a booking that is already checked in or checked out");
        }

        booking.setStatus(BookingStatus.CANCELLED);
        bookingRepository.save(booking);
    }

    private Booking findBookingOrThrow(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id: " + id));
    }

    private BookingDto mapToDto(Booking booking) {
        UserDto userDto = new UserDto(
                booking.getUser().getId(),
                booking.getUser().getName(),
                booking.getUser().getEmail(),
                booking.getUser().getRole(),
                booking.getUser().getCreatedAt()
        );

        return new BookingDto(
                booking.getId(),
                roomService.mapToDto(booking.getRoom()),
                userDto,
                booking.getStartTime(),
                booking.getEndTime(),
                booking.getDurationHours(),
                booking.getTotalCost(),
                booking.getPaymentMethod(),
                booking.getPhoneNumber(),
                booking.getCustomizations(),
                booking.getStatus(),
                booking.getCreatedAt()
        );
    }

    private PagedResponse<BookingDto> mapToPagedResponse(Page<Booking> page) {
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
