package com.example.ecom.services;

import java.util.List;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.ecom.model.User;
import com.example.ecom.repository.UserRepository;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<User> getUsers() {
        return userRepository.findAll();
    }

    public User addUser(User user) {
        try {
            if (user.getPassword() != null && !isPasswordEncoded(user.getPassword())) {
                user.setPassword(passwordEncoder.encode(user.getPassword()));
            }
            return userRepository.save(user);
        } catch (DataIntegrityViolationException e) {
            throw new IllegalStateException("User creation failed: Username or Email may already exist.", e);
        }
    }

    /**
     * FIX: Unwrapping the Optional returned by Repository
     */
    public User getUserByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElse(null); // Converts Optional<User> to User (returns null if not found)
    }

    public User getUserById(long id) {
        return userRepository.findById(id).orElse(null);
    }

    public User updateUserProfile(long userId, String username, String email, String password, String address) {
        User existingUser = userRepository.findById(userId).orElse(null);

        if (existingUser == null) return null;

        existingUser.setUsername(username);
        existingUser.setEmail(email);
        existingUser.setAddress(address);

        if (password != null && !password.trim().isEmpty()) {
            if (!isPasswordEncoded(password)) {
                existingUser.setPassword(passwordEncoder.encode(password));
            } else {
                existingUser.setPassword(password);
            }
        }

        return userRepository.save(existingUser);
    }

    private boolean isPasswordEncoded(String password) {
        return password != null && (password.startsWith("$2a$") || 
                                    password.startsWith("$2b$") || 
                                    password.startsWith("$2y$"));
    }

    public User updateRole(long userId, String newRole) {
        User user = userRepository.findById(userId).orElse(null);
        if (user != null) {
            user.setRole(newRole.startsWith("ROLE_") ? newRole : "ROLE_" + newRole);
            return userRepository.save(user);
        }
        return null;
    }
}