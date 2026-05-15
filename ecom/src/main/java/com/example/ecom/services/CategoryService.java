package com.example.ecom.services;

import java.util.List;
import org.springframework.stereotype.Service;
import com.example.ecom.model.Category;
import com.example.ecom.repository.CategoryRepository;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public Category addCategory(String name) {
        Category category = new Category();
        category.setName(name);
        return categoryRepository.save(category);
    }

    public List<Category> getCategories() {
        return categoryRepository.findAll();
    }

    // Changed int to long to match Repository
    public boolean deleteCategory(long id) {
        if (!categoryRepository.existsById(id)) {
            return false;
        }
        categoryRepository.deleteById(id);
        return true;
    }

    // Changed int to long to match Repository
    public Category updateCategory(long id, String name) {
        Category category = categoryRepository.findById(id).orElse(null);

        if (category == null) {
            return null;
        }

        category.setName(name);
        return categoryRepository.save(category);
    }

    // Changed int to long to match Repository
    public Category getCategory(long id) {
        return categoryRepository.findById(id).orElse(null);
    }
}