
package com.pharmacy.server.controller;

import com.pharmacy.server.entity.PharmacySettings;
import com.pharmacy.server.service.PharmacySettingsService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// Provides API endpoints for managing pharmacy settings.
@RestController
@RequestMapping("/api/settings")
@CrossOrigin(origins = "*")
public class PharmacySettingsController {

    private final PharmacySettingsService settingsService;

    // Connects the controller to the settings service.
    public PharmacySettingsController(PharmacySettingsService settingsService) {
        this.settingsService = settingsService;
    }

    // Returns the saved pharmacy settings.
    @GetMapping
    public PharmacySettings getSettings() {
        return settingsService.getSettings();
    }

    // Saves updated pharmacy settings.
    @PutMapping
    public PharmacySettings updateSettings(@RequestBody PharmacySettings settings) {
        return settingsService.updateSettings(settings);
    }
}
