
package com.pharmacy.server.service;

// Imports the inventory response object.
import com.pharmacy.server.dto.ExpiryAlertResponse;
import com.pharmacy.server.dto.InventoryItemResponse;

// Imports the entities used by the inventory module.
import com.pharmacy.server.entity.Category;
import com.pharmacy.server.entity.Medicine;
import com.pharmacy.server.entity.MedicineBatch;
import com.pharmacy.server.entity.MovementType;
import com.pharmacy.server.entity.PharmacySettings;
import com.pharmacy.server.entity.StockMovement;

// Imports the repositories used to access the database.
import com.pharmacy.server.repository.CategoryRepository;
import com.pharmacy.server.repository.MedicineBatchRepository;
import com.pharmacy.server.repository.MedicineRepository;
import com.pharmacy.server.repository.PharmacySettingsRepository;
import com.pharmacy.server.repository.StockMovementRepository;

// Imports Spring service and transaction support.
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

// Imports Java classes for calculations and searching.
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;

// Marks this class as a Spring service.
@Service
public class CatalogService {

    // Stores the medicine repository.
    private final MedicineRepository medicineRepository;

    // Stores the medicine batch repository.
    private final MedicineBatchRepository batchRepository;

    // Stores the category repository.
    private final CategoryRepository categoryRepository;

    private final PharmacySettingsRepository settingsRepository;

    // Stores the stock movement repository.
    private final StockMovementRepository movementRepository;

    // Constructor injection provides the required repositories.
    public CatalogService(
            MedicineRepository medicineRepository,
            MedicineBatchRepository batchRepository,
            CategoryRepository categoryRepository,
            PharmacySettingsRepository settingsRepository,
            StockMovementRepository movementRepository) {

        this.medicineRepository = medicineRepository;
        this.batchRepository = batchRepository;
        this.categoryRepository = categoryRepository;
        this.settingsRepository = settingsRepository;
        this.movementRepository = movementRepository;
    }

    // Returns all inventory items.
    @Transactional(readOnly = true)
    public List<InventoryItemResponse> getAllInventory() {

        // Creates a list to hold the inventory responses.
        List<InventoryItemResponse> inventory = new ArrayList<>();

        // Reads all medicines from the database.
        List<Medicine> medicines = medicineRepository.findAll();

        // Converts each medicine into an inventory response.
        for (Medicine medicine : medicines) {
            inventory.add(convertToResponse(medicine));
        }

        return inventory;
    }

    // Searches medicines by name or SKU.
    @Transactional(readOnly = true)
    public List<InventoryItemResponse> searchInventory(String searchText) {

        // Prevents an empty search from causing unnecessary errors.
        if (searchText == null || searchText.trim().isEmpty()) {
            return getAllInventory();
        }

        // Searches using both the medicine name and SKU.
        List<Medicine> medicines =
                medicineRepository
                        .findByNameContainingIgnoreCaseOrSkuContainingIgnoreCase(
                                searchText.trim(),
                                searchText.trim()
                        );

        // Creates the response list.
        List<InventoryItemResponse> inventory = new ArrayList<>();

        // Converts the search results.
        for (Medicine medicine : medicines) {
            inventory.add(convertToResponse(medicine));
        }

        return inventory;
    }

    // Filters inventory using a category ID.
    @Transactional(readOnly = true)
    public List<InventoryItemResponse> getInventoryByCategory(Long categoryId) {

        // Checks whether the requested category exists.
        if (!categoryRepository.existsById(categoryId)) {
            throw new IllegalArgumentException("Category not found.");
        }

        // Creates the response list.
        List<InventoryItemResponse> inventory = new ArrayList<>();

        // Checks every medicine.
        for (Medicine medicine : medicineRepository.findAll()) {

            // Adds only medicines belonging to the selected category.
            if (medicine.getCategory() != null
                    && medicine.getCategory().getId().equals(categoryId)) {

                inventory.add(convertToResponse(medicine));
            }
        }

        return inventory;
    }

    // Converts a Medicine entity into the response sent to React.
    private InventoryItemResponse convertToResponse(Medicine medicine) {

        // Only current, unexpired stock is available for sale.
        List<MedicineBatch> batches =
                batchRepository
                        .findByMedicineIdAndQuantityAvailableGreaterThanAndExpiryDateGreaterThanEqual(
                                medicine.getId(),
                                0,
                                LocalDate.now()
                        );

        // Starts the total stock calculation at zero.
        int totalStock = 0;

        // Stores the retail price for display.
        BigDecimal retailPrice = BigDecimal.ZERO;

        // Adds the available quantity from every batch.
        for (MedicineBatch batch : batches) {

            // Adds this batch's available quantity.
            totalStock += batch.getQuantityAvailable();

            // Uses the first batch's selling price for display.
            if (retailPrice.compareTo(BigDecimal.ZERO) == 0) {
                retailPrice = batch.getSellingPrice();
            }
        }

        // Determines the stock status.
        String status;

        if (totalStock <= 0) {
            status = "Out of stock";
        } else if (totalStock <= medicine.getReorderLevel()) {
            status = "Low stock";
        } else {
            status = "In stock";
        }

        // Gets the category ID when a category is assigned.
        Long categoryId = medicine.getCategory() != null
                ? medicine.getCategory().getId()
                : null;

        // Gets the category name when a category is assigned.
        String categoryName = medicine.getCategory() != null
                ? medicine.getCategory().getName()
                : "Uncategorized";

        // Returns the complete inventory information.
        return new InventoryItemResponse(
                medicine.getId(),
                medicine.getName(),
                medicine.getSku(),
                totalStock,
                medicine.getReorderLevel(),
                retailPrice,
                categoryId,
                categoryName,
                status
        );
    }

    @Transactional(readOnly = true)
    public List<ExpiryAlertResponse> getExpiryAlerts() {
        PharmacySettings settings = settingsRepository.findFirstByOrderByIdAsc()
                .orElseGet(PharmacySettings::new);

        if (!Boolean.TRUE.equals(settings.getExpiryAlertsEnabled())) {
            return List.of();
        }

        Integer alertDays = settings.getExpiryAlertDays();
        if (alertDays == null || alertDays < 0) {
            throw new IllegalStateException(
                    "Expiry alert days must be zero or greater."
            );
        }

        LocalDate today = LocalDate.now();
        LocalDate alertThrough = today.plusDays(alertDays);
        List<MedicineBatch> batches =
                batchRepository
                        .findByQuantityAvailableGreaterThanAndExpiryDateLessThanEqualOrderByExpiryDateAsc(
                                0,
                                alertThrough
                        );

        return batches.stream()
                .map(batch -> {
                    long daysLeft = ChronoUnit.DAYS.between(
                            today,
                            batch.getExpiryDate()
                    );
                    return new ExpiryAlertResponse(
                            batch.getId(),
                            batch.getMedicine().getId(),
                            batch.getMedicine().getName(),
                            batch.getBatchNumber(),
                            batch.getExpiryDate(),
                            batch.getQuantityAvailable(),
                            daysLeft,
                            daysLeft < 0 ? "EXPIRED" : "EXPIRING_SOON"
                    );
                })
                .toList();
    }

    // Updates the reorder point of a medicine.
    @Transactional
    public void updateReorderPoint(Long medicineId, Integer reorderPoint) {

        // Prevents negative reorder values.
        if (reorderPoint == null || reorderPoint < 0) {
            throw new IllegalArgumentException(
                    "Reorder point cannot be negative."
            );
        }

        // Finds the medicine using its database ID.
        Medicine medicine = medicineRepository.findById(medicineId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Medicine not found.")
                );

        // Updates the reorder point.
        medicine.setReorderLevel(reorderPoint);

        // Saves the medicine changes.
        medicineRepository.save(medicine);
    }

    // Updates the category of a medicine.
    @Transactional
    public void updateCategory(Long medicineId, Long categoryId) {

        // Finds the medicine.
        Medicine medicine = medicineRepository.findById(medicineId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Medicine not found.")
                );

        // Finds the selected category.
        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Category not found.")
                );

        // Assigns the selected category to the medicine.
        medicine.setCategory(category);

        // Saves the updated medicine.
        medicineRepository.save(medicine);
    }

    // Updates the selling price of all batches for one medicine.
    @Transactional
    public void updateRetailPrice(Long medicineId, BigDecimal newPrice) {

        // Checks whether the new price is valid.
        if (newPrice == null || newPrice.compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException(
                    "Retail price cannot be negative."
            );
        }

        // Checks whether the medicine exists.
        medicineRepository.findById(medicineId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Medicine not found.")
                );

        // Loads all batches belonging to this medicine.
        List<MedicineBatch> batches =
                batchRepository.findByMedicineId(medicineId);

        // Prevents a price update when no batch exists.
        if (batches.isEmpty()) {
            throw new IllegalStateException(
                    "No medicine batches are available."
            );
        }

        // Updates the selling price of each batch.
        for (MedicineBatch batch : batches) {
            batch.setSellingPrice(newPrice);
        }

        // Saves the updated batch prices.
        batchRepository.saveAll(batches);
    }

    // Updates the stock quantity of a specific batch.
    // A valid user ID is required for the stock movement record.
    @Transactional
    public void adjustBatchStock(
            Long batchId,
            Integer newQuantity,
            Long performedById,
            String reason) {

        // Checks that the new stock quantity is valid.
        if (newQuantity == null || newQuantity < 0) {
            throw new IllegalArgumentException(
                    "Stock quantity cannot be negative."
            );
        }

        // Checks that a valid user ID was supplied.
        if (performedById == null || performedById <= 0) {
            throw new IllegalArgumentException(
                    "A valid user ID is required for stock adjustment."
            );
        }

        // Finds the selected batch.
        MedicineBatch batch = batchRepository.findById(batchId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Batch not found.")
                );

        // Calculates the difference between old and new quantities.
        int oldQuantity = batch.getQuantityAvailable();
        int quantityChange = newQuantity - oldQuantity;

        // Does not create a movement when the quantity is unchanged.
        if (quantityChange == 0) {
            return;
        }

        // Updates the available batch quantity.
        batch.setQuantityAvailable(newQuantity);

        // Saves the updated batch.
        batchRepository.save(batch);

        // Creates a stock movement history record.
        StockMovement movement = new StockMovement();

        // Records this as a manual adjustment.
        movement.setMovementType(MovementType.ADJUSTMENT);

        // Stores the quantity difference.
        movement.setQuantityChange(quantityChange);

        // Stores the reason for the adjustment.
        movement.setNotes(reason);

        // Connects the movement to the updated batch.
        movement.setBatch(batch);

        // Stores the ID of the user who performed the adjustment.
        movement.setPerformedById(performedById);

        // Saves the stock movement record.
        movementRepository.save(movement);
    }
}
