package com.example.ecom.model;

import jakarta.persistence.*;

@Entity
@Table(name = "products")
public class Product {
    @Id
    @Column(name = "product_id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id; // Changed to long for consistency

    private String name;
    private String imageUrl; // Stores the URL or path

    @ManyToOne // Removed CascadeType.ALL to prevent accidental category deletion
    @JoinColumn(name = "category_id", referencedColumnName = "category_id")
    private Category category;

    private int quantity;
    private int price;
    private int weight;
    private String description;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private User customer;

    // MANDATORY: No-args constructor
    public Product() {}

    // GETTERS AND SETTERS
    public long getId() { return id; }
    public void setId(long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public Category getCategory() { return category; }
    public void setCategory(Category category) { this.category = category; }

    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }

    public int getPrice() { return price; }
    public void setPrice(int price) { this.price = price; }

    public int getWeight() { return weight; }
    public void setWeight(int weight) { this.weight = weight; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    // Added missing Getter and Setter for Customer
    public User getCustomer() { return customer; }
    public void setCustomer(User customer) { this.customer = customer; }
}