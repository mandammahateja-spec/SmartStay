package com.smartstay.booking;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    @Query("SELECT COUNT(b) > 0 FROM Booking b WHERE b.room.id = :roomId " +
           "AND b.status <> com.smartstay.booking.BookingStatus.CANCELLED " +
           "AND b.startTime < :endTime AND b.endTime > :startTime")
    boolean hasOverlappingBookings(@Param("roomId") Long roomId,
                                   @Param("startTime") LocalDateTime startTime,
                                   @Param("endTime") LocalDateTime endTime);

    Page<Booking> findByUserId(Long userId, Pageable pageable);
    Page<Booking> findByStatus(BookingStatus status, Pageable pageable);
    Page<Booking> findByRoomId(Long roomId, Pageable pageable);

    boolean existsByUserIdAndRoomIdAndStatus(Long userId, Long roomId, BookingStatus status);
}
