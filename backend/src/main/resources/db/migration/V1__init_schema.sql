-- SmartStay Hotel Booking Platform — Baseline Schema
-- Flyway V1: Core tables for users, rooms, bookings, and feedback

CREATE TABLE users (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100)  NOT NULL,
    email      VARCHAR(255)  NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role       VARCHAR(20)   NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT uk_users_email UNIQUE (email),
    INDEX idx_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE rooms (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    room_number VARCHAR(20)    NOT NULL,
    cost        DECIMAL(10, 2) NOT NULL,
    capacity    INT            NOT NULL,
    description TEXT,
    is_active   BOOLEAN        NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT uk_rooms_room_number UNIQUE (room_number),
    INDEX idx_rooms_room_number (room_number),
    INDEX idx_rooms_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Element collection: a room can have multiple type tags (AC, NON_AC, etc.)
CREATE TABLE room_types (
    room_id   BIGINT      NOT NULL,
    room_type VARCHAR(30) NOT NULL,

    PRIMARY KEY (room_id, room_type),
    CONSTRAINT fk_room_types_room FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Element collection: image URLs for each room
CREATE TABLE room_images (
    room_id   BIGINT       NOT NULL,
    image_url VARCHAR(500) NOT NULL,

    CONSTRAINT fk_room_images_room FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE,
    INDEX idx_room_images_room_id (room_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE bookings (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    room_id         BIGINT         NOT NULL,
    user_id         BIGINT         NOT NULL,
    start_time      TIMESTAMP      NOT NULL,
    end_time        TIMESTAMP      NOT NULL,
    duration_hours  INT            NOT NULL,
    total_cost      DECIMAL(12, 2) NOT NULL,
    payment_method  VARCHAR(30)    NOT NULL,
    phone_number    VARCHAR(20),
    status          VARCHAR(20)    NOT NULL DEFAULT 'CONFIRMED',

    -- Booking customizations (embedded as flat columns)
    extra_bed       BOOLEAN NOT NULL DEFAULT FALSE,
    breakfast       BOOLEAN NOT NULL DEFAULT FALSE,
    airport_pickup  BOOLEAN NOT NULL DEFAULT FALSE,
    late_checkout   BOOLEAN NOT NULL DEFAULT FALSE,
    room_decoration BOOLEAN NOT NULL DEFAULT FALSE,

    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_bookings_room FOREIGN KEY (room_id) REFERENCES rooms(id),
    CONSTRAINT fk_bookings_user FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_bookings_room_id (room_id),
    INDEX idx_bookings_user_id (user_id),
    INDEX idx_bookings_start_time (start_time),
    INDEX idx_bookings_end_time (end_time),
    INDEX idx_bookings_status (status),

    -- Partial overlap prevention: while a DB-level constraint can't fully enforce
    -- "no overlapping confirmed bookings", this composite index supports the
    -- overlap-check query in the service layer efficiently.
    INDEX idx_bookings_room_dates (room_id, start_time, end_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


CREATE TABLE feedbacks (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    room_id    BIGINT    NOT NULL,
    user_id    BIGINT    NOT NULL,
    rating     INT       NOT NULL,
    comment    TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_feedbacks_room FOREIGN KEY (room_id) REFERENCES rooms(id),
    CONSTRAINT fk_feedbacks_user FOREIGN KEY (user_id) REFERENCES users(id),
    CONSTRAINT chk_feedbacks_rating CHECK (rating >= 1 AND rating <= 5),
    INDEX idx_feedbacks_room_id (room_id),
    INDEX idx_feedbacks_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
