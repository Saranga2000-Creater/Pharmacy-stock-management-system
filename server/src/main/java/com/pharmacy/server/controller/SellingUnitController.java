package com.pharmacy.server.controller;

// Imports the SellingUnit entity.
import com.pharmacy.server.entity.SellingUnit;

// Imports the SellingUnit service.
import com.pharmacy.server.service.SellingUnitService;

// Imports Spring HTTP response functionality.
import org.springframework.http.ResponseEntity;

// Imports Spring REST API annotations.
import org.springframework.web.bind.annotation.*;

// Imports Java List.
import java.util.List;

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

    // Gets all active selling units for a selected medicine.
    @GetMapping("/{medicineId}")
    public ResponseEntity<List<SellingUnit>> getSellingUnits(
            @PathVariable Long medicineId) {

        List<SellingUnit> sellingUnits =
                sellingUnitService.getSellingUnits(medicineId);

        return ResponseEntity.ok(sellingUnits);
    }

    // Saves a new selling unit or updates an existing unit.
    @PostMapping("/{medicineId}")
    public ResponseEntity<SellingUnit> saveSellingUnit(
            @PathVariable Long medicineId,
            @RequestBody SellingUnit sellingUnit) {

        SellingUnit savedUnit =
                sellingUnitService.saveSellingUnit(medicineId, sellingUnit);

        return ResponseEntity.ok(savedUnit);
    }
}