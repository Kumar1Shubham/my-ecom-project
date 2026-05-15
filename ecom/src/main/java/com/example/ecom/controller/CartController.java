package com.example.ecom.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.example.ecom.model.Cart;
import com.example.ecom.model.User;
import com.example.ecom.repository.UserRepository; // Add this
import com.example.ecom.services.CartService;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin("http://localhost:5173")
public class CartController {

    private final CartService cartService;
    private final UserRepository userRepository; // Added for safety

    public CartController(CartService cartService, UserRepository userRepository) {
        this.cartService = cartService;
        this.userRepository = userRepository;
    }

    /**
     * GET CURRENT USER CART
     * Safe version: fetches user from database by username from the token
     */
    @GetMapping("/my-cart")
    public ResponseEntity<?> getMyCart() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String username = authentication.getName(); // Extracts username from JWT

            User currentUser = userRepository.findByUsername(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            Cart cart = cartService.getCartByUser(currentUser);

            return ResponseEntity.ok(cart);

        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch cart: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    /**
     * GET ALL CARTS (Admin access)
     */
    @GetMapping("/all")
    public ResponseEntity<List<Cart>> getCarts() {
        return ResponseEntity.ok(cartService.getCarts());
    }

    /**
     * GET CART BY ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getCartById(@PathVariable long id) {
        Cart cart = cartService.getCartById(id);
        if (cart == null) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Cart not found");
            return ResponseEntity.status(404).body(error);
        }
        return ResponseEntity.ok(cart);
    }

    /**
     * DELETE CART
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCart(@PathVariable long id) {
        try {
            cartService.deleteCart(id);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Cart deleted successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to delete cart: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }
}