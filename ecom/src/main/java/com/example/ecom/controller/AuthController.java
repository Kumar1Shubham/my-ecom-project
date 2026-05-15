package com.example.ecom.controller;

import com.example.ecom.dto.LoginRequest;
import com.example.ecom.dto.RegisterRequest;
import com.example.ecom.jwt.JwtUtil;
import com.example.ecom.model.User;
import com.example.ecom.services.UserService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("http://localhost:5173") // Added CORS
public class AuthController {

    private final AuthenticationManager authManager;
    private final JwtUtil jwtUtil;
    private final UserService userService;
    private final PasswordEncoder passwordEncoder;

    public AuthController(
            AuthenticationManager authManager,
            JwtUtil jwtUtil,
            UserService userService,
            PasswordEncoder passwordEncoder
    ) {
        this.authManager = authManager;
        this.jwtUtil = jwtUtil;
        this.userService = userService;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        // Optional: Add check if username already exists
        if (userService.getUserByUsername(request.getUsername()) != null) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Username is already taken!");
            return ResponseEntity.badRequest().body(error);
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setAddress(request.getAddress());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        
        // Use ROLE_ prefix for Spring Security compatibility
        user.setRole("ROLE_USER"); 

        userService.addUser(user);

        Map<String, String> response = new HashMap<>();
        response.put("message", "User registered successfully");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        try {
            // 1. Authenticate username + password
            authManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getUsername(),
                            request.getPassword()
                    )
            );

            // 2. GET REAL USER FROM DB
            User user = userService.getUserByUsername(request.getUsername());
            if (user == null) {
                throw new UsernameNotFoundException("User not found");
            }

            String role = user.getRole();

            // 3. Generate JWT
            String token = jwtUtil.generateToken(user.getUsername(), role);

            // 4. Response
            Map<String, String> response = new HashMap<>();
            response.put("token", token);
            response.put("role", user.getRole()); // Sends "ROLE_USER" or "ROLE_ADMIN"
            response.put("username", user.getUsername());
            return ResponseEntity.ok(response);

        } catch (AuthenticationException e) {
            // Returns 401 Unauthorized instead of 500
            Map<String, String> error = new HashMap<>();
            error.put("message", "Invalid username or password");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }
    }
}