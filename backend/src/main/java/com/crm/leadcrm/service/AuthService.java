package com.crm.leadcrm.service;

import com.crm.leadcrm.dto.LoginRequest;
import com.crm.leadcrm.dto.LoginResponse;
import com.crm.leadcrm.dto.RegisterRequest;

public interface AuthService {
    LoginResponse login(LoginRequest request);
    LoginResponse register(RegisterRequest request);
}
