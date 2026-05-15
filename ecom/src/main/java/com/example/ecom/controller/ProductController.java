package com.example.ecom.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.lang.NonNull;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.ecom.model.Product;
import com.example.ecom.services.ProductService;

@RestController
@RequestMapping("/api/products")
@CrossOrigin("http://localhost:5173")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // 1. GET ALL PRODUCTS (Public)
    @GetMapping
    public ResponseEntity<List<Product>> getProducts() {
        return ResponseEntity.ok(productService.getProducts());
    }

    // 2. GET PRODUCT BY ID (Public)
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProduct(@PathVariable long id) {
        Product product = productService.getProduct(id);
        return product != null ? ResponseEntity.ok(product) : ResponseEntity.notFound().build();
    }

    // 3. ADD PRODUCT (Admin Only)
    // Wrap in ResponseEntity to return 201 Created status
    @PostMapping
    public ResponseEntity<Product> addProduct(@RequestBody @NonNull Product product) {
        Product savedProduct = productService.addProduct(product);
        return ResponseEntity.status(201).body(savedProduct);
    }

    // 4. UPDATE PRODUCT (Admin Only)
    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable long id, @RequestBody Product product) {
        Product updated = productService.updateProduct(id, product);
        if (updated != null) {
            return ResponseEntity.ok(updated);
        }
        return ResponseEntity.notFound().build();
    }

    // 5. DELETE PRODUCT (Admin Only)
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteProduct(@PathVariable long id) {
        boolean deleted = productService.deleteProduct(id);
        Map<String, String> response = new HashMap<>();
        
        if (deleted) {
            response.put("message", "Product deleted successfully");
            return ResponseEntity.ok(response);
        }

        response.put("error", "Product not found");
        return ResponseEntity.status(404).body(response);
    }
}