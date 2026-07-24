package com.smartstay.room;

import com.smartstay.booking.Booking;
import com.smartstay.feedback.Feedback;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Entity
@Table(name = "rooms")
@Getter
@Setter
@NoArgsConstructor
@ToString(onlyExplicitlyIncluded = true)
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @ToString.Include
    private Long id;

    @Column(name = "room_number", unique = true, nullable = false)
    @ToString.Include
    private String roomNumber;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "room_types", joinColumns = @JoinColumn(name = "room_id"))
    @Enumerated(EnumType.STRING)
    @Column(name = "room_type")
    private Set<RoomType> roomTypes = new HashSet<>();

    @Column(nullable = false)
    @ToString.Include
    private BigDecimal cost;

    @Column(nullable = false)
    @ToString.Include
    private int capacity;

    private String description;

    @Column(name = "is_active", nullable = false)
    @ToString.Include
    private boolean isActive = true;

    @ElementCollection
    @CollectionTable(name = "room_images", joinColumns = @JoinColumn(name = "room_id"))
    @Column(name = "image_url")
    private List<String> images = new ArrayList<>();

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @OneToMany(mappedBy = "room", fetch = FetchType.LAZY)
    private List<Booking> bookings = new ArrayList<>();

    @OneToMany(mappedBy = "room", fetch = FetchType.LAZY)
    private List<Feedback> feedbacks = new ArrayList<>();

    public boolean getIsActive() {
        return isActive;
    }

    public void setIsActive(boolean active) {
        this.isActive = active;
    }
}
