package com.crm.leadcrm.service.impl;

import com.crm.leadcrm.dto.LoginRequest;
import com.crm.leadcrm.dto.LoginResponse;
import com.crm.leadcrm.dto.RegisterRequest;
import com.crm.leadcrm.entity.User;
import com.crm.leadcrm.exception.UnauthorizedException;
import com.crm.leadcrm.repository.UserRepository;
import com.crm.leadcrm.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;

    @Override
    public LoginResponse login(LoginRequest request) {
        User user = userRepository
                .findByUsernameAndPassword(request.getUsername(), request.getPassword())
                .orElseThrow(() -> new UnauthorizedException("Invalid username or password"));

        return LoginResponse.builder()
                .id(user.getId())
                .username(user.getUsername())
                .fullName(user.getFullName())
                .build();
    }

    @Override
    public LoginResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new UnauthorizedException("Username already exists");
        }

        User user = User.builder()
                .username(request.getUsername())
                .password(request.getPassword())
                .fullName(request.getFullName())
                .build();

        User savedUser = userRepository.save(user);

        return LoginResponse.builder()
                .id(savedUser.getId())
                .username(savedUser.getUsername())
                .fullName(savedUser.getFullName())
                .build();
    }
}
