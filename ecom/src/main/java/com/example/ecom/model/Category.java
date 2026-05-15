package com.example.ecom.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "category")
public class Category {
    @Id
    @Column(name = "category_id")
    @GeneratedValue(strategy=GenerationType.IDENTITY) // Changed from AUTO to match others
    private long id; // Changed from int to long
    
    private String name;

    // MANDATORY for Hibernate
    public Category() {}
    
    public long getId() { // Updated type
        return id;
    }

    public void setId(long id) { // Updated type
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}