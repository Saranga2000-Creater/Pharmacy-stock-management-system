package com.pharmacy.server.repository;

// Imports the SellingUnit entity.
import com.pharmacy.server.entity.SellingUnit;

// Imports Spring Data JPA.
import org.springframework.data.jpa.repository.JpaRepository;

// Imports List for returning multiple selling units.
import java.util.List;

// Provides database operations for selling units.
public interface SellingUnitRepository extends JpaRepository<SellingUnit, Long> {

    // Finds all selling units belonging to one medicine.
    List<SellingUnit> findByMedicineId(Long medicineId);

    // Finds active selling units belonging to one medicine.
    List<SellingUnit> findByMedicineIdAndIsActiveTrue(Long medicineId);
}