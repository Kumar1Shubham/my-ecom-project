package com.example.ecom.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.lang.NonNull;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.example.ecom.model.CartItem;
import com.example.ecom.model.CartProductId;
import com.example.ecom.model.User;
import com.example.ecom.repository.UserRepository; // Add this
import com.example.ecom.services.CartItemService;

@RestController
@RequestMapping("/api/cart-products")
@CrossOrigin("http://localhost:5173")
public class CartItemController {

    private final CartItemService cartProductService;
    private final UserRepository userRepository; // Added for safety

    public CartItemController(CartItemService cartProductService, UserRepository userRepository) {
        this.cartProductService = cartProductService;
        this.userRepository = userRepository;
    }

    /**
     * GET ALL CART PRODUCTS
     */
    @GetMapping
    public ResponseEntity<List<CartItem>> getCartProducts() {
        return ResponseEntity.ok(cartProductService.getCartProducts());
    }

    /**
     * GET PRODUCTS BY CART ID
     */
    @GetMapping("/cart/{cartId}")
    public ResponseEntity<List<CartItem>> getProductsByCartId(@PathVariable Long cartId) {
        return ResponseEntity.ok(cartProductService.getProductsByCartId(cartId));
    }

    /**
     * QUICK ADD PRODUCT TO CART
     * Matches React call: axios.post(`/api/cart-products/add/${productId}?quantity=1`)
     */
    @PostMapping("/add/{productId}")
    public ResponseEntity<?> quickAdd(
            @PathVariable @NonNull Long productId,
            @RequestParam(defaultValue = "1") int quantity) {

        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String username = authentication.getName(); 

            // Fetch actual User entity from DB to ensure it's not a generic principal
            User currentUser = userRepository.findByUsername(username)
                    .orElseThrow(() -> new RuntimeException("User not found"));

            CartItem savedCartProduct = cartProductService.saveProductToUserCart(
                            currentUser,
                            productId,
                            quantity
                    );

            return ResponseEntity.ok(savedCartProduct);

        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Could not add product to cart: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    /**
     * DELETE CART PRODUCT
     */
    @DeleteMapping
    public ResponseEntity<?> deleteCartProduct(
            @RequestParam Long cartId,
            @RequestParam Long productId) {

        try {
            CartProductId id = new CartProductId(cartId, productId);
            cartProductService.deleteCartProduct(id);

            Map<String, String> response = new HashMap<>();
            response.put("message", "Product removed from cart successfully");
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to remove product: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }
}