package com.onestore.service;

import com.onestore.dto.request.LoginRequest;
import com.onestore.dto.request.RegisterRequest;
import com.onestore.dto.response.AuthResponse;
import com.onestore.dto.response.UserResponse;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    UserResponse getCurrentUser();
}
