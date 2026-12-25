package com.pharmacy.server.service;

// Imports the Medicine and SellingUnit entities.
import com.pharmacy.server.entity.Medicine;
import com.pharmacy.server.entity.SellingUnit;

// Imports the required repositories.
import com.pharmacy.server.repository.MedicineRepository;
import com.pharmacy.server.repository.SellingUnitRepository;

// Imports Spring service annotation.
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

// Imports Java classes.
import java.math.BigDecimal;
import java.util.List;

/**
 * Applies selling-unit rules: each medicine has at most one record per label,
 * each sale maps to a positive count of base units, and prices must be positive.
 */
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

    // Creates a new selling type only when its label is unique for the medicine.
    @Transactional
    public SellingUnit createSellingUnit(
            Long medicineId,
            SellingUnit sellingUnit) {
        Medicine medicine = getMedicine(medicineId);
        String label = validateSellingUnit(sellingUnit);

        if (sellingUnitRepository
                .findByMedicineIdAndLabelIgnoreCase(medicineId, label)
                .isPresent()) {
            throw new SellingUnitConflictException(
                    "A selling type with this name already exists for this medicine."
            );
        }

        SellingUnit newUnit = new SellingUnit();
        newUnit.setMedicine(medicine);
        newUnit.setLabel(label);
        newUnit.setUnitsPerSale(sellingUnit.getUnitsPerSale());
        newUnit.setPrice(sellingUnit.getPrice());
        newUnit.setIsActive(
                sellingUnit.getIsActive() == null
                        ? true
                        : sellingUnit.getIsActive()
        );

        return sellingUnitRepository.save(newUnit);
    }

    // Updates the managed record so its creation timestamp remains unchanged.
    @Transactional
    public SellingUnit updateSellingUnit(
            Long medicineId,
            Long sellingUnitId,
            SellingUnit sellingUnit) {
        Medicine medicine = getMedicine(medicineId);
        String label = validateSellingUnit(sellingUnit);

        SellingUnit existingUnit = sellingUnitRepository.findById(sellingUnitId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Selling unit not found."));

        if (existingUnit.getMedicine() == null ||
                !medicineId.equals(existingUnit.getMedicine().getId())) {
            throw new IllegalArgumentException(
                    "Selling unit does not belong to this medicine."
            );
        }

        SellingUnit sameLabelUnit = sellingUnitRepository
                .findByMedicineIdAndLabelIgnoreCase(medicineId, label)
                .orElse(null);
        if (sameLabelUnit != null &&
                !sellingUnitId.equals(sameLabelUnit.getId())) {
            throw new SellingUnitConflictException(
                    "A selling type with this name already exists for this medicine."
            );
        }

        existingUnit.setMedicine(medicine);
        existingUnit.setLabel(label);
        existingUnit.setUnitsPerSale(sellingUnit.getUnitsPerSale());
        existingUnit.setPrice(sellingUnit.getPrice());
        if (sellingUnit.getIsActive() != null) {
            existingUnit.setIsActive(sellingUnit.getIsActive());
        }

        return sellingUnitRepository.save(existingUnit);
    }

    private Medicine getMedicine(Long medicineId) {
        return medicineRepository.findById(medicineId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Medicine not found."));
    }

    private String validateSellingUnit(SellingUnit sellingUnit) {
        if (sellingUnit == null) {
            throw new IllegalArgumentException("Selling unit details are required.");
        }

        String label = sellingUnit.getLabel() == null
                ? ""
                : sellingUnit.getLabel().trim();
        if (label.isEmpty()) {
            throw new IllegalArgumentException(
                    "Selling unit name is required.");
        }
        if (sellingUnit.getUnitsPerSale() == null ||
                sellingUnit.getUnitsPerSale() <= 0) {
            throw new IllegalArgumentException(
                    "Units per sale must be greater than zero.");
        }
        if (sellingUnit.getPrice() == null ||
                sellingUnit.getPrice().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException(
                    "Selling price must be greater than zero.");
        }

        return label;
    }
}