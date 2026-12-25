package com.pharmacy.server.controller;

// Imports the SellingUnit entity.
import com.pharmacy.server.entity.SellingUnit;

// Imports the SellingUnit service.
import com.pharmacy.server.service.SellingUnitConflictException;
import com.pharmacy.server.service.SellingUnitService;

// Imports Spring HTTP response functionality.
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

// Imports Spring REST API annotations.
import org.springframework.web.bind.annotation.*;

// Imports Java List.
import java.util.List;

/**
 * Exposes the API for listing, creating, and updating medicine selling types
 * and their prices.
 */
// Allows the React frontend to access this controller.
@CrossOrigin(origins = "http://localhost:5173")

// Marks this class as a REST API controller.
@RestController

// Sets the common URL for selling price endpoints.
@RequestMapping("/api/selling-prices")
public class SellingUnitController {

    // Stores the selling unit service.
    private final SellingUnitService sellingUnitService;

    // Constructor injection provides the service.
    public SellingUnitController(SellingUnitService sellingUnitService) {
        this.sellingUnitService = sellingUnitService;
    }

    // Returns active selling types and prices for the medicine.
    @GetMapping("/{medicineId}")
    public ResponseEntity<List<SellingUnit>> getSellingUnits(
            @PathVariable Long medicineId) {

        List<SellingUnit> sellingUnits =
                sellingUnitService.getSellingUnits(medicineId);

        return ResponseEntity.ok(sellingUnits);
    }

    // Creates a selling type; duplicate labels for this medicine return 409.
    @PostMapping("/{medicineId}")
    public ResponseEntity<?> createSellingUnit(
            @PathVariable Long medicineId,
            @RequestBody SellingUnit sellingUnit) {
        try {
            SellingUnit savedUnit =
                    sellingUnitService.createSellingUnit(medicineId, sellingUnit);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedUnit);
        } catch (SellingUnitConflictException error) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(error.getMessage());
        } catch (IllegalArgumentException error) {
            return ResponseEntity.badRequest().body(error.getMessage());
        } catch (DataIntegrityViolationException error) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("A selling type with this name already exists for this medicine.");
        }
    }

    // Updates the identified selling type without creating a duplicate record.
    @PutMapping("/{medicineId}/{sellingUnitId}")
    public ResponseEntity<?> updateSellingUnit(
            @PathVariable Long medicineId,
            @PathVariable Long sellingUnitId,
            @RequestBody SellingUnit sellingUnit) {
        try {
            SellingUnit updatedUnit = sellingUnitService.updateSellingUnit(
                    medicineId,
                    sellingUnitId,
                    sellingUnit
            );
            return ResponseEntity.ok(updatedUnit);
        } catch (SellingUnitConflictException error) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(error.getMessage());
        } catch (IllegalArgumentException error) {
            return ResponseEntity.badRequest().body(error.getMessage());
        } catch (DataIntegrityViolationException error) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("A selling type with this name already exists for this medicine.");
        }
    }
}