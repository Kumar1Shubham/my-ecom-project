package com.example.ecom.services;

import java.util.List;
import java.util.Optional;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;
import com.example.ecom.model.Cart;
import com.example.ecom.model.CartItem;
import com.example.ecom.model.CartProductId;
import com.example.ecom.model.Product;
import com.example.ecom.model.User;
import com.example.ecom.repository.CartItemRepository;
import com.example.ecom.repository.CartRepository;
import com.example.ecom.repository.ProductRepository;

@Service
public class CartItemService {

    // FIXED: Must be CartItemRepository, not CartItem
    private final CartItemRepository cartItemRepository; 
    private final CartRepository cartRepository;
    private final ProductRepository productRepository;

    public CartItemService(
            CartItemRepository cartItemRepository,
            CartRepository cartRepository,
            ProductRepository productRepository) {

        this.cartItemRepository = cartItemRepository;
        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
    }

    public CartItem addCartProduct(@NonNull CartItem cartItem) {
        return cartItemRepository.save(cartItem);
    }

    public List<CartItem> getCartProducts() {
        return cartItemRepository.findAll();
    }

    public List<CartItem> getProductsByCartId(Long cartId) {
        return cartItemRepository.findByCart_Id(cartId);
    }

    public void deleteCartProduct(@NonNull CartProductId id) {
        cartItemRepository.deleteById(id);
    }

    public CartItem updateCartProduct(@NonNull CartItem cartItem) {
        return cartItemRepository.save(cartItem);
    }

    /**
     * AMAZON STYLE: Add Product to User Cart
     */
    public CartItem saveProductToUserCart(User user, @NonNull Long productId, int quantity) {

        // 1. Find or Create Cart
        Cart cart = cartRepository.findByUser(user)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setUser(user);
                    return cartRepository.save(newCart);
                });

        // 2. Find Product
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        // 3. Create Composite Key
        CartProductId cartProductId = new CartProductId(cart.getId(), productId);

        // 4. Check if Product already in cart
        Optional<CartItem> existingItem = cartItemRepository.findById(cartProductId);

        CartItem item;
        if (existingItem.isPresent()) {
            item = existingItem.get();
            item.setQuantity(item.getQuantity() + quantity);
        } else {
            item = new CartItem(cart, product, quantity);
            // The constructor we wrote in CartItem.java handles the ID creation
        }

        return cartItemRepository.save(item);
    }
}