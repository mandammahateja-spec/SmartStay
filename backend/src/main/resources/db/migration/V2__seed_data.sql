-- SmartStay — Seed Data for Development
-- Pre-hashed passwords: admin123 and user123 (BCrypt strength 12)

-- Admin & User accounts
INSERT INTO users (name, email, password_hash, role) VALUES
    ('Admin User', 'admin@smartstay.com', '$2a$12$PDFW.ZQ3F9B9Lt3OUv2nTeM8dTyuyilUm9pLBbTGM7UCKQO241eUW', 'ADMIN'),
    ('John Doe',   'john@example.com',   '$2a$12$HdTp4NjkO5ysD.qv/ysgaekTEGB7jc8NeAEjNASmTVrt6CHfbs9MS', 'USER'),
    ('Jane Smith', 'jane@example.com',   '$2a$12$HdTp4NjkO5ysD.qv/ysgaekTEGB7jc8NeAEjNASmTVrt6CHfbs9MS', 'USER');

-- Rooms
INSERT INTO rooms (room_number, cost, capacity, description, is_active) VALUES
    ('101', 2500.00, 2, 'A cozy standard room with a queen-size bed, featuring warm wooden accents and a city-view window. Perfect for couples or solo travelers seeking comfort without excess.', TRUE),
    ('102', 3500.00, 2, 'Bright and airy deluxe room with premium bedding, a work desk, and rainfall shower. The balcony overlooks the landscaped courtyard garden.', TRUE),
    ('201', 5000.00, 4, 'Spacious family suite with a separate living area, two bedrooms, and a fully equipped kitchenette. Floor-to-ceiling windows flood the space with natural light.', TRUE),
    ('202', 6500.00, 4, 'Our premium 3BHK suite offers three bedrooms, a dining room, and a private terrace. Ideal for extended family stays or small group getaways.', TRUE),
    ('301', 1800.00, 2, 'Budget-friendly room with essential amenities and natural ventilation. Clean, functional, and well-maintained — great value for short stays.', TRUE),
    ('302', 2200.00, 2, 'Non-AC room with ceiling fans and cross-ventilation, decorated in a minimalist style. Includes complimentary breakfast and Wi-Fi.', TRUE),
    ('401', 8500.00, 2, 'The Presidential Suite features a king-size bed, marble bathroom with jacuzzi, a private lounge, and panoramic skyline views. Our finest accommodation.', TRUE),
    ('402', 4500.00, 3, 'Modern executive room with AC, a sitting area, and smart-room controls. Designed for business travelers who appreciate both form and function.', TRUE),
    ('501', 3000.00, 2, 'Charming heritage room blending colonial architecture with modern comforts. Features antique furniture, AC, and a writing desk by the window.', TRUE),
    ('502', 7200.00, 4, 'Penthouse Loft with private infinity pool access, floor-to-ceiling city views, state-of-the-art entertainment system, and complimentary champagne butler service.', TRUE),
    ('601', 4200.00, 2, 'Royal Oceanview Deluxe suite with private balcony, plush plush velvet seating, rainfall shower, and organic spa bath amenities.', TRUE);

-- Room types
INSERT INTO room_types (room_id, room_type) VALUES
    (1, 'AC'),
    (2, 'AC'),
    (2, 'TWO_BHK'),
    (3, 'AC'),
    (3, 'TWO_BHK'),
    (4, 'AC'),
    (4, 'THREE_BHK'),
    (5, 'NON_AC'),
    (5, 'WITH_VENTILATION'),
    (6, 'NON_AC'),
    (6, 'WITH_VENTILATION'),
    (7, 'AC'),
    (7, 'TWO_BHK'),
    (8, 'AC'),
    (9, 'AC'),
    (10, 'AC'),
    (10, 'THREE_BHK'),
    (11, 'AC'),
    (11, 'TWO_BHK');

-- Room images (High Quality HD Unsplash Hotel Photographs)
INSERT INTO room_images (room_id, image_url) VALUES
    -- Room 101
    (1, 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80'),
    (1, 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'),
    -- Room 102
    (2, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'),
    (2, 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80'),
    -- Room 201
    (3, 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80'),
    (3, 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80'),
    -- Room 202
    (4, 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80'),
    (4, 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80'),
    -- Room 301
    (5, 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80'),
    -- Room 302
    (6, 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'),
    -- Room 401 (Presidential Suite)
    (7, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'),
    (7, 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80'),
    (7, 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'),
    -- Room 402
    (8, 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80'),
    -- Room 501
    (9, 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80'),
    -- Room 502 (Penthouse Loft)
    (10, 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80'),
    (10, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'),
    -- Room 601 (Royal Oceanview)
    (11, 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80'),
    (11, 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80');

-- Sample bookings
INSERT INTO bookings (room_id, user_id, start_time, end_time, duration_hours, total_cost, payment_method, phone_number, status, extra_bed, breakfast, airport_pickup, late_checkout, room_decoration) VALUES
    (1, 2, '2025-08-01 14:00:00', '2025-08-03 11:00:00', 45, 5000.00, 'CREDIT_CARD', '+91-9876543210', 'CHECKED_OUT', FALSE, TRUE, FALSE, FALSE, FALSE),
    (2, 2, '2025-08-10 14:00:00', '2025-08-12 11:00:00', 45, 7500.00, 'UPI', '+91-9876543210', 'CONFIRMED', TRUE, TRUE, TRUE, FALSE, FALSE),
    (3, 3, '2025-08-05 14:00:00', '2025-08-08 11:00:00', 69, 15000.00, 'DEBIT_CARD', '+91-9123456789', 'CHECKED_OUT', TRUE, TRUE, FALSE, TRUE, TRUE),
    (7, 3, '2025-08-15 14:00:00', '2025-08-17 11:00:00', 45, 17000.00, 'CREDIT_CARD', '+91-9123456789', 'CONFIRMED', FALSE, TRUE, TRUE, TRUE, FALSE);

-- Sample feedback
INSERT INTO feedbacks (room_id, user_id, rating, comment) VALUES
    (1, 2, 4, 'Very comfortable stay! The room was clean and the bed was incredibly soft. Only downside was street noise at night, but the AC drowned most of it out.'),
    (1, 3, 5, 'Absolutely loved this room. Great value for money, friendly staff, and the breakfast was delicious. Will definitely come back.'),
    (3, 3, 5, 'The family suite was perfect for our stay. Kids loved the extra space, and the kitchenette was a lifesaver. Beautiful views from the windows too.'),
    (3, 2, 3, 'Nice room but the hot water was inconsistent. The suite itself is gorgeous and spacious. Would rate higher if the plumbing issue was fixed.');
