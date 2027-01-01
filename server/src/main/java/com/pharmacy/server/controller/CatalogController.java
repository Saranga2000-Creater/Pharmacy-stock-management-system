
package com.pharmacy.server.controller;

// Imports the inventory response object.
import com.pharmacy.server.dto.ExpiryAlertResponse;
import com.pharmacy.server.dto.InventoryItemResponse;

// Imports the category entity.
import com.pharmacy.server.entity.Category;

// Imports the inventory service.
import com.pharmacy.server.service.CatalogService;

// Imports the category repository.
import com.pharmacy.server.repository.CategoryRepository;

// Imports Spring HTTP response functionality.
import org.springframework.http.ResponseEntity;

// Imports Spring REST API annotations.
import org.springframework.web.bind.annotation.*;

// Imports Java classes used by the API.
import java.math.BigDecimal;
import java.util.List;

// Allows the React frontend running on port 5173 to access this controller.
@CrossOrigin(origins = "http://localhost:5173")

// Marks this class as a REST API controller.
@RestController

// Sets the common URL for all inventory endpoints.
@RequestMapping("/api/inventory")

// Handles requests from the Admin Update Inventory page.
public class CatalogController {

    // Stores the inventory service.
    private final CatalogService catalogService;

    // Stores the category repository.
    private final CategoryRepository categoryRepository;

    // Constructor injection provides the required dependencies.
    public CatalogController(
            CatalogService catalogService,
            CategoryRepository categoryRepository) {

        this.catalogService = catalogService;
        this.categoryRepository = categoryRepository;
    }

    // Returns all inventory items.
    @GetMapping
    public ResponseEntity<List<InventoryItemResponse>> getAllInventory() {

        // Gets inventory information from the service.
        List<InventoryItemResponse> inventory =
                catalogService.getAllInventory();

        // Returns the inventory list with HTTP 200.
        return ResponseEntity.ok(inventory);
    }

    @GetMapping("/expiry-alerts")
    public ResponseEntity<List<ExpiryAlertResponse>> getExpiryAlerts() {
        return ResponseEntity.ok(catalogService.getExpiryAlerts());
    }

    // Returns all available categories for the React dropdown.
    @GetMapping("/categories")
    public ResponseEntity<List<Category>> getAllCategories() {

        // Reads all categories from the database.
        List<Category> categories = categoryRepository.findAll();

        // Returns the category IDs and names.
        return ResponseEntity.ok(categories);
    }

    // Searches products using their name or SKU.
    @GetMapping("/search")
    public ResponseEntity<List<InventoryItemResponse>> searchInventory(
            @RequestParam String query) {

        // Searches the inventory using the provided text.
        List<InventoryItemResponse> results =
                catalogService.searchInventory(query);

        // Returns the matching products.
        return ResponseEntity.ok(results);
    }

    // Filters products using their category ID.
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<InventoryItemResponse>> getInventoryByCategory(
            @PathVariable Long categoryId) {

        // Gets products belonging to the selected category.
        List<InventoryItemResponse> results =
                catalogService.getInventoryByCategory(categoryId);

        // Returns the filtered products.
        return ResponseEntity.ok(results);
    }

    // Updates the reorder point of a medicine.
    @PutMapping("/{medicineId}/reorder-point")
    public ResponseEntity<String> updateReorderPoint(
            @PathVariable Long medicineId,
            @RequestParam Integer reorderPoint) {

        // Updates the reorder point.
        catalogService.updateReorderPoint(medicineId, reorderPoint);

        // Confirms that the update was completed.
        return ResponseEntity.ok("Reorder point updated successfully.");
    }

    // Updates the category of a medicine.
    @PutMapping("/{medicineId}/category")
    public ResponseEntity<String> updateCategory(
            @PathVariable Long medicineId,
            @RequestParam Long categoryId) {

        // Updates the selected category.
        catalogService.updateCategory(medicineId, categoryId);

        // Confirms the category update.
        return ResponseEntity.ok("Category updated successfully.");
    }

    // Updates the retail price of a medicine.
    @PutMapping("/{medicineId}/price")
    public ResponseEntity<String> updateRetailPrice(
            @PathVariable Long medicineId,
            @RequestParam BigDecimal newPrice) {

        // Updates the selling price of the medicine batches.
        catalogService.updateRetailPrice(medicineId, newPrice);

        // Confirms that the price update was completed.
        return ResponseEntity.ok("Retail price updated successfully.");
    }

    // Adjusts the available quantity of a specific batch.
    @PutMapping("/batches/{batchId}/stock")
    public ResponseEntity<String> adjustBatchStock(
            @PathVariable Long batchId,
            @RequestParam Integer newQuantity,
            @RequestParam Long performedById,
            @RequestParam(required = false) String reason) {

        // Records the stock adjustment through the service.
        catalogService.adjustBatchStock(
                batchId,
                newQuantity,
                performedById,
                reason
        );

        // Confirms that the stock adjustment was completed.
        return ResponseEntity.ok("Stock updated successfully.");
    }
}
