package com.example.ecom.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.example.ecom.model.User;
import com.example.ecom.services.UserService;

@RestController
@RequestMapping("/api/users")
@CrossOrigin("http://localhost:5173")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // GET ALL USERS (Admin only usually)
    @GetMapping
    public List<User> getUsers() {
        return userService.getUsers();
    }

    // GET USER BY ID (Updated to long)
    @GetMapping("/{id}")
    public User getUserById(@PathVariable long id) {
        return userService.getUserById(id);
    }

    // GET USER BY USERNAME
    @GetMapping("/username/{username}")
    public User getUserByUsername(@PathVariable String username) {
        return userService.getUserByUsername(username);
    }

    // UPDATE USER PROFILE (Updated to long)
    @PutMapping("/{id}")
    public User updateUserProfile(
            @PathVariable long id,
            @RequestBody User user) {
        return userService.updateUserProfile(
                id,
                user.getUsername(),
                user.getEmail(),
                user.getPassword(),
                user.getAddress()
        );
    }
}