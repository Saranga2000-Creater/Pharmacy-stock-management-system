package com.pharmacy.server.service;

// Imports the Medicine and SellingUnit entities.
import com.pharmacy.server.entity.Medicine;
import com.pharmacy.server.entity.SellingUnit;

// Imports the required repositories.
import com.pharmacy.server.repository.MedicineRepository;
import com.pharmacy.server.repository.SellingUnitRepository;

// Imports Spring service annotation.
import org.springframework.stereotype.Service;

// Imports Java classes.
import java.math.BigDecimal;
import java.util.List;

// Handles the business logic for selling units.
@Service
public class SellingUnitService {

    // Stores the required repositories.
    private final SellingUnitRepository sellingUnitRepository;
    private final MedicineRepository medicineRepository;

    // Constructor injection provides the repositories.
    public SellingUnitService(
            SellingUnitRepository sellingUnitRepository,
            MedicineRepository medicineRepository) {

        this.sellingUnitRepository = sellingUnitRepository;
        this.medicineRepository = medicineRepository;
    }

    // Gets all active selling units for one medicine.
    public List<SellingUnit> getSellingUnits(Long medicineId) {

        // Checks whether the medicine exists.
        if (!medicineRepository.existsById(medicineId)) {
            throw new IllegalArgumentException("Medicine not found.");
        }

        // Returns the active selling units.
        return sellingUnitRepository.findByMedicineIdAndIsActiveTrue(medicineId);
    }

    // Saves a new selling unit or updates an existing one.
    public SellingUnit saveSellingUnit(
            Long medicineId,
            SellingUnit sellingUnit) {

        // Checks whether the medicine exists.
        Medicine medicine = medicineRepository.findById(medicineId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Medicine not found."));

        // Checks that the selling unit name is provided.
        if (sellingUnit.getLabel() == null ||
                sellingUnit.getLabel().trim().isEmpty()) {
            throw new IllegalArgumentException(
                    "Selling unit name is required.");
        }

        // Checks that the quantity is greater than zero.
        if (sellingUnit.getUnitsPerSale() == null ||
                sellingUnit.getUnitsPerSale() <= 0) {
            throw new IllegalArgumentException(
                    "Units per sale must be greater than zero.");
        }

        // Checks that the selling price is greater than zero.
        if (sellingUnit.getPrice() == null ||
                sellingUnit.getPrice().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException(
                    "Selling price must be greater than zero.");
        }

        // Connects the selling unit to the selected medicine.
        sellingUnit.setMedicine(medicine);

        // Makes the selling unit active when first saved.
        if (sellingUnit.getIsActive() == null) {
            sellingUnit.setIsActive(true);
        }

        // Saves the selling unit in the database.
        return sellingUnitRepository.save(sellingUnit);
    }
}