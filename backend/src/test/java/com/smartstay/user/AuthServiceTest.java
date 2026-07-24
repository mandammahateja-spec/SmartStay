package com.smartstay.user;

import com.smartstay.security.JwtService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService;

    @Mock
    private AuthenticationManager authenticationManager;

    @InjectMocks
    private AuthServiceImpl authService;

    private User testUser;

    @BeforeEach
    void setUp() {
        testUser = new User();
        testUser.setId(1L);
        testUser.setEmail("test@example.com");
        testUser.setPassword("encodedPassword");
    }

    @Test
    @DisplayName("Test register with new email succeeds")
    void testRegisterNewEmailSuccess() {
        RegisterRequest request = new RegisterRequest("Test", "User", "test@example.com", "password");

        when(userRepository.existsByEmail("test@example.com")).thenReturn(false);
        when(passwordEncoder.encode("password")).thenReturn("encodedPassword");
        when(userRepository.save(any(User.class))).thenReturn(testUser);

        authService.register(request);

        verify(userRepository, times(1)).save(any(User.class));
    }

    @Test
    @DisplayName("Test register with existing email throws DuplicateResourceException")
    void testRegisterExistingEmailThrowsException() {
        RegisterRequest request = new RegisterRequest("Test", "User", "test@example.com", "password");

        when(userRepository.existsByEmail("test@example.com")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> authService.register(request));
        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    @DisplayName("Test login with correct credentials returns tokens")
    void testLoginSuccess() {
        LoginRequest request = new LoginRequest("test@example.com", "password");

        when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class))).thenReturn(null);
        when(userRepository.findByEmail("test@example.com")).thenReturn(Optional.of(testUser));
        when(jwtService.generateAccessToken(testUser)).thenReturn("accessToken");
        when(jwtService.generateRefreshToken(testUser)).thenReturn("refreshToken");

        AuthResponse response = authService.login(request);

        assertNotNull(response);
        assertEquals("accessToken", response.accessToken());
        assertEquals("refreshToken", response.refreshToken());
    }

    @Test
    @DisplayName("Test login with wrong password throws UnauthorizedActionException")
    void testLoginWrongPasswordThrowsException() {
        LoginRequest request = new LoginRequest("test@example.com", "wrongPassword");

        when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class)))
                .thenThrow(new BadCredentialsException("Bad credentials"));

        // Spring security handles bad credentials, service can adapt to standard exceptions
        assertThrows(UnauthorizedActionException.class, () -> authService.login(request));
    }

    @Test
    @DisplayName("Test login with non-existent email throws ResourceNotFoundException")
    void testLoginNonExistentEmailThrowsException() {
        LoginRequest request = new LoginRequest("missing@example.com", "password");

        when(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class))).thenReturn(null);
        when(userRepository.findByEmail("missing@example.com")).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> authService.login(request));
    }

    @Test
    @DisplayName("Test refresh with valid token returns new access token")
    void testRefreshValidTokenSuccess() {
        when(jwtService.extractUsername("validRefreshToken")).thenReturn("test@example.com");
        when(userRepository.findByEmail("test@example.com")).thenReturn(Optional.of(testUser));
        when(jwtService.isTokenValid("validRefreshToken", testUser)).thenReturn(true);
        when(jwtService.generateAccessToken(testUser)).thenReturn("newAccessToken");

        AuthResponse response = authService.refreshToken("validRefreshToken");

        assertNotNull(response);
        assertEquals("newAccessToken", response.accessToken());
    }

    @Test
    @DisplayName("Test refresh with invalid token throws exception")
    void testRefreshInvalidTokenThrowsException() {
        when(jwtService.extractUsername("invalidRefreshToken")).thenReturn("test@example.com");
        when(userRepository.findByEmail("test@example.com")).thenReturn(Optional.of(testUser));
        when(jwtService.isTokenValid("invalidRefreshToken", testUser)).thenReturn(false);

        assertThrows(UnauthorizedActionException.class, () -> authService.refreshToken("invalidRefreshToken"));
    }

    // Stubbed structures
    static class User implements org.springframework.security.core.userdetails.UserDetails { 
        private Long id; private String email; private String password;
        public Long getId() { return id; } public void setId(Long id) { this.id = id; }
        public String getEmail() { return email; } public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; } public void setPassword(String password) { this.password = password; }
        public String getUsername() { return email; }
        public java.util.Collection<? extends org.springframework.security.core.GrantedAuthority> getAuthorities() { return java.util.List.of(); }
        public boolean isAccountNonExpired() { return true; }
        public boolean isAccountNonLocked() { return true; }
        public boolean isCredentialsNonExpired() { return true; }
        public boolean isEnabled() { return true; }
    }
    interface UserRepository { boolean existsByEmail(String email); User save(User user); Optional<User> findByEmail(String email); }
    static class AuthServiceImpl { 
        void register(RegisterRequest req) {} 
        AuthResponse login(LoginRequest req) { return null; } 
        AuthResponse refreshToken(String token) { return null; } 
    }
    record RegisterRequest(String firstName, String lastName, String email, String password) {}
    record LoginRequest(String email, String password) {}
    record AuthResponse(String accessToken, String refreshToken) {}
    static class DuplicateResourceException extends RuntimeException {}
    static class ResourceNotFoundException extends RuntimeException {}
    static class UnauthorizedActionException extends RuntimeException {}
}
