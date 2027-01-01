
package com.pharmacy.server.repository;

// Imports the MedicineBatch entity.
import com.pharmacy.server.entity.MedicineBatch;

// Imports Spring Data JPA repository functionality.
import org.springframework.data.jpa.repository.JpaRepository;

// Imports List to return multiple medicine batches.
import java.time.LocalDate;
import java.util.List;

// Provides database operations for medicine batches.
public interface MedicineBatchRepository extends JpaRepository<MedicineBatch, Long> {

    // Finds all batches belonging to a particular medicine.
    List<MedicineBatch> findByMedicineId(Long medicineId);

    List<MedicineBatch>
            findByMedicineIdAndQuantityAvailableGreaterThanAndExpiryDateGreaterThanEqual(
                    Long medicineId,
                    Integer quantityAvailable,
                    LocalDate expiryDate
            );

    List<MedicineBatch>
            findByQuantityAvailableGreaterThanAndExpiryDateLessThanEqualOrderByExpiryDateAsc(
                    Integer quantityAvailable,
                    LocalDate expiryDate
            );

    // Finds batches using the medicine ID and batch number.
    List<MedicineBatch> findByMedicineIdAndBatchNumberContainingIgnoreCase(
            Long medicineId, String batchNumber);

}
