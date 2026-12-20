
package com.pharmacy.server.repository;

// Imports the Category entity.
import com.pharmacy.server.entity.Category;

// Imports Spring Data JPA repository support.
import org.springframework.data.jpa.repository.JpaRepository;

// Allows the application to access and manage medicine categories.
public interface CategoryRepository extends JpaRepository<Category, Long> {

    // Finds a category using its exact name.
    Category findByName(String name);
}
