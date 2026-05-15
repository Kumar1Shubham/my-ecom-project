package com.example.ecom.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.ecom.model.CartItem; // Ensure this is imported
import com.example.ecom.model.CartProductId;

public interface CartItemRepository extends JpaRepository<CartItem, CartProductId> {

    // This will find all rows in the cart_item table for a specific cart
    List<CartItem> findByCart_Id(Long cartId);
}