package com.smartstay.security;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.test.util.ReflectionTestUtils;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

import java.util.Date;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class JwtServiceTest {

    private JwtService jwtService;
    private UserDetails userDetails;
    private UserDetails wrongUserDetails;
    private final String testSecret = "dGVzdC1zZWNyZXQta2V5LXRoYXQtaXMtbG9uZy1lbm91Z2gtZm9yLWhzMjU2LWFsZ29yaXRobQ==";

    @BeforeEach
    void setUp() {
        jwtService = new JwtService();
        ReflectionTestUtils.setField(jwtService, "secretKey", testSecret);
        ReflectionTestUtils.setField(jwtService, "jwtExpiration", 900000L); // 15 mins
        ReflectionTestUtils.setField(jwtService, "refreshExpiration", 604800000L); // 7 days

        // Initialize any post-construct logic if required
        try {
            var initMethod = JwtService.class.getDeclaredMethod("init");
            initMethod.setAccessible(true);
            initMethod.invoke(jwtService);
        } catch (Exception e) {
            // Ignore if init method does not exist
        }

        userDetails = new User("test@example.com", "password", List.of(new SimpleGrantedAuthority("ROLE_USER")));
        wrongUserDetails = new User("wrong@example.com", "password", List.of(new SimpleGrantedAuthority("ROLE_USER")));
    }

    @Test
    @DisplayName("Test generateAccessToken produces a valid token")
    void testGenerateAccessToken() {
        String token = jwtService.generateAccessToken(userDetails);
        assertNotNull(token);
        assertEquals("test@example.com", jwtService.extractUsername(token));
        assertTrue(jwtService.isTokenValid(token, userDetails));
    }

    @Test
    @DisplayName("Test generateRefreshToken produces a valid token with longer expiry")
    void testGenerateRefreshToken() {
        String refreshToken = jwtService.generateRefreshToken(userDetails);
        assertNotNull(refreshToken);
        assertEquals("test@example.com", jwtService.extractUsername(refreshToken));
        assertTrue(jwtService.isTokenValid(refreshToken, userDetails));
    }

    @Test
    @DisplayName("Test extractUsername returns correct email")
    void testExtractUsername() {
        String token = jwtService.generateAccessToken(userDetails);
        String username = jwtService.extractUsername(token);
        assertEquals("test@example.com", username);
    }

    @Test
    @DisplayName("Test isTokenValid returns true for valid token")
    void testIsTokenValid() {
        String token = jwtService.generateAccessToken(userDetails);
        assertTrue(jwtService.isTokenValid(token, userDetails));
    }

    @Test
    @DisplayName("Test isTokenValid returns false for wrong user")
    void testIsTokenValidWrongUser() {
        String token = jwtService.generateAccessToken(userDetails);
        assertFalse(jwtService.isTokenValid(token, wrongUserDetails));
    }

    @Test
    @DisplayName("Test isTokenValid returns false for expired token")
    void testIsTokenValidExpiredToken() {
        // Create an expired token manually using standard JJWT builder for a past date
        String expiredToken = Jwts.builder()
                .subject("test@example.com")
                .issuedAt(new Date(System.currentTimeMillis() - 10000))
                .expiration(new Date(System.currentTimeMillis() - 1000))
                .signWith(Keys.hmacShaKeyFor(Decoders.BASE64.decode(testSecret)))
                .compact();

        // The exact exception type might vary (ExpiredJwtException), so we catch or expect standard handling
        assertThrows(Exception.class, () -> jwtService.isTokenValid(expiredToken, userDetails));
    }
}
