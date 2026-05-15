package com.example.ecom.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.ecom.model.Category;
import com.example.ecom.services.CategoryService;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin("http://localhost:5173")
public class CategoryController {

    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    // GET ALL CATEGORIES
    @GetMapping
    public List<Category> getCategories() {
        return categoryService.getCategories();
    }

    // GET CATEGORY BY ID - Updated to long
    @GetMapping("/{id}")
    public Category getCategory(@PathVariable long id) {
        return categoryService.getCategory(id);
    }

    // ADD CATEGORY
    @PostMapping
    public Category addCategory(@RequestBody Category category) {
        return categoryService.addCategory(category.getName());
    }

    // UPDATE CATEGORY - Updated to long
    @PutMapping("/{id}")
    public Category updateCategory(@PathVariable long id, @RequestBody Category category) {
        return categoryService.updateCategory(id, category.getName());
    }

    // DELETE CATEGORY - Updated to long and returning JSON
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteCategory(@PathVariable long id) {
        boolean deleted = categoryService.deleteCategory(id);
        Map<String, String> response = new HashMap<>();

        if (deleted) {
            response.put("message", "Category deleted successfully");
            return ResponseEntity.ok(response);
        }

        response.put("message", "Category not found");
        return ResponseEntity.status(404).body(response);
    }
}