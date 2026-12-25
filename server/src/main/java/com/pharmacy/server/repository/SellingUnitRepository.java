package com.pharmacy.server.repository;

// Imports the SellingUnit entity.
import com.pharmacy.server.entity.SellingUnit;

// Imports Spring Data JPA.
import org.springframework.data.jpa.repository.JpaRepository;

// Imports List for returning multiple selling units.
import java.util.List;
import java.util.Optional;

// Provides lookups for active prices and for enforcing one label per medicine.
public interface SellingUnitRepository extends JpaRepository<SellingUnit, Long> {

    // Finds all selling units belonging to one medicine.
    List<SellingUnit> findByMedicineId(Long medicineId);

    // Finds active selling units belonging to one medicine.
    List<SellingUnit> findByMedicineIdAndIsActiveTrue(Long medicineId);

    // Finds a selling type by its medicine and label, including inactive types.
    Optional<SellingUnit> findByMedicineIdAndLabelIgnoreCase(
            Long medicineId,
            String label
    );
}