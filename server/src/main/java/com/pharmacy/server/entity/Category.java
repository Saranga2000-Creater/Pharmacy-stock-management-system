
package com.pharmacy.server.entity;

// Imports JPA annotations for database mapping.
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

// Imports Java date and time classes.
import java.time.LocalDateTime;

// Marks this class as a database entity.
@Entity

// Connects this class to the existing categories table.
@Table(name = "categories")
public class Category {

    // Primary key of the category table.
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Stores the category name. It must be unique and cannot be empty.
    @Column(nullable = false, unique = true, length = 100)
    private String name;

    // Stores an optional description of the category.
    @Column(length = 500)
    private String description;

    // Stores when the category was first created.
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    // Stores when the category was last updated.
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    // Empty constructor required by JPA.
    public Category() {
    }

    // Runs automatically before a new category is saved.
    @PrePersist
    protected void onCreate() {

        // Gets the current date and time.
        LocalDateTime now = LocalDateTime.now();

        // Sets the creation and update timestamps.
        createdAt = now;
        updatedAt = now;
    }

    // Runs automatically before an existing category is updated.
    @PreUpdate
    protected void onUpdate() {

        // Updates the last modified date and time.
        updatedAt = LocalDateTime.now();
    }

    // Returns the category ID.
    public Long getId() {
        return id;
    }

    // Returns the category name.
    public String getName() {
        return name;
    }

    // Updates the category name.
    public void setName(String name) {
        this.name = name;
    }

    // Returns the category description.
    public String getDescription() {
        return description;
    }

    // Updates the category description.
    public void setDescription(String description) {
        this.description = description;
    }

    // Returns the creation timestamp.
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    // Returns the last update timestamp.
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}
