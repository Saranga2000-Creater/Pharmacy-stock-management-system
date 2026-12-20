
package com.pharmacy.server.repository;

// Imports the StockMovement entity.
import com.pharmacy.server.entity.StockMovement;

// Imports Spring Data JPA repository functionality.
import org.springframework.data.jpa.repository.JpaRepository;

// Imports List to return multiple stock movement records.
import java.util.List;

// Provides database operations for stock movements.
public interface StockMovementRepository extends JpaRepository<StockMovement, Long> {

    // Retrieves stock movement records for a particular medicine batch.
    List<StockMovement> findByBatchId(Long batchId);

    // Retrieves stock movement records performed by a particular user.
    List<StockMovement> findByPerformedById(Long userId);

}
