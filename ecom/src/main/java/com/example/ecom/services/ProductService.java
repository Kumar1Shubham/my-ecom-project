package com.example.ecom.services;

import java.util.List;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;
import com.example.ecom.model.Product;
import com.example.ecom.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getProducts() {
        return productRepository.findAll();
    }

    public Product addProduct(@NonNull Product product) {
        return productRepository.save(product);
    }

    public Product getProduct(long id) {
        return productRepository.findById(id).orElse(null);
    }

    public Product updateProduct(long id, Product product) {
        Product existingProduct = productRepository.findById(id).orElse(null);

        if (existingProduct == null) {
            return null;
        }

        // UPDATE logic using the new method names
        existingProduct.setName(product.getName());
        
        // FIX: Matches the getImageUrl/setImageUrl in your Model
        existingProduct.setImageUrl(product.getImageUrl()); 
        
        existingProduct.setCategory(product.getCategory());
        existingProduct.setQuantity(product.getQuantity());
        existingProduct.setPrice(product.getPrice());
        existingProduct.setWeight(product.getWeight());
        existingProduct.setDescription(product.getDescription());

        return productRepository.save(existingProduct);
    }

    public boolean deleteProduct(long id) {
        if (!productRepository.existsById(id)) {
            return false;
        }
        productRepository.deleteById(id);
        return true;
    }
}