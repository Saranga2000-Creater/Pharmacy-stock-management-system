
package com.pharmacy.server.repository;

// Imports the Medicine entity.
import com.pharmacy.server.entity.Medicine;

// Imports Spring Data JPA repository functionality.
import org.springframework.data.jpa.repository.JpaRepository;

// Imports List to return multiple medicine records.
import java.util.List;

// Allows database operations for Medicine records.
public interface MedicineRepository extends JpaRepository<Medicine, Long> {

    boolean existsBySku(String sku);

    boolean existsByBarcode(String barcode);

    // Searches medicines by name, ignoring uppercase and lowercase differences.
    List<Medicine> findByNameContainingIgnoreCase(String name);

    // Searches medicines by SKU, ignoring uppercase and lowercase differences.
    List<Medicine> findBySkuContainingIgnoreCase(String sku);

    // Searches medicines by name OR SKU.
    List<Medicine> findByNameContainingIgnoreCaseOrSkuContainingIgnoreCase(
            String name, String sku);
}
