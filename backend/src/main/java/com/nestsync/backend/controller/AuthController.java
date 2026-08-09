package com.nestsync.backend.controller;

import com.nestsync.backend.model.User;
import com.nestsync.backend.repository.UserRepository;
import com.nestsync.backend.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil; // <-- Bring in the Wristband Printer!

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody User newAccount) {
        if (userRepository.existsByEmail(newAccount.getEmail())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Email already exists");
        }
        
        userRepository.save(newAccount);
        return ResponseEntity.ok().body(Map.of("message", "Account created successfully"));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        Optional<User> foundUser = userRepository.findByEmail(email);

       if (foundUser.isPresent() && foundUser.get().getPassword().equals(password)) {
            String token = jwtUtil.generateToken(email);
            
            return ResponseEntity.ok().body(Map.of(
                "message", "Login successful",
                "token", token,
                "name", foundUser.get().getName() // <-- ADD THIS LINE!
            ));
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid email or password");
        }
    }
}