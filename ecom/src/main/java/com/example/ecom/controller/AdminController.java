package com.example.ecom.controller;

import com.example.ecom.model.User;
import com.example.ecom.services.UserService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin("http://localhost:5173")
public class AdminController {

    private final UserService userService;

    public AdminController(UserService userService) {
        this.userService = userService;
    }

    // View all users (To see who to promote or manage)
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.getUsers(); // Ensure this method exists in UserService
    }

    // Promote a user to Admin
    @PutMapping("/users/{id}/role")
    public User changeUserRole(@PathVariable long id, @RequestParam String role) {
        return userService.updateRole(id, role);
    }
}