package com.smartstay.user;

import com.smartstay.user.dto.AuthResponse;
import com.smartstay.user.dto.LoginRequest;
import com.smartstay.user.dto.RefreshTokenRequest;
import com.smartstay.user.dto.SignupRequest;

public interface AuthService {
    AuthResponse register(SignupRequest request);
    AuthResponse login(LoginRequest request);
    AuthResponse refresh(RefreshTokenRequest request);
}
