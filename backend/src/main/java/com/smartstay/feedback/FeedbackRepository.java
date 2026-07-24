package com.smartstay.feedback;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    Page<Feedback> findByRoomId(Long roomId, Pageable pageable);
    Page<Feedback> findByUserId(Long userId, Pageable pageable);
    Optional<Feedback> findByRoomIdAndUserId(Long roomId, Long userId);
    boolean existsByUserIdAndRoomId(Long userId, Long roomId);
}
