
package com.pharmacy.server.service;

import com.pharmacy.server.entity.PharmacySettings;
import com.pharmacy.server.repository.PharmacySettingsRepository;
import org.springframework.stereotype.Service;

import java.util.List;

// Handles the business logic for pharmacy settings.
@Service
public class PharmacySettingsService {

    private final PharmacySettingsRepository settingsRepository;

    // Connects the service to the database repository.
    public PharmacySettingsService(PharmacySettingsRepository settingsRepository) {
        this.settingsRepository = settingsRepository;
    }

    // Gets saved settings or creates default settings.
    public PharmacySettings getSettings() {
        List<PharmacySettings> settingsList = settingsRepository.findAll();

        if (settingsList.isEmpty()) {
            return settingsRepository.save(new PharmacySettings());
        }

        return settingsList.get(0);
    }

    // Updates the existing settings in the database.
    public PharmacySettings updateSettings(PharmacySettings updatedSettings) {
        PharmacySettings existingSettings = getSettings();

        existingSettings.setPharmacyName(updatedSettings.getPharmacyName());
        existingSettings.setCurrency(updatedSettings.getCurrency());
        existingSettings.setBusinessAddress(updatedSettings.getBusinessAddress());
        existingSettings.setReceiptFooter(updatedSettings.getReceiptFooter());
        existingSettings.setDisplayName(updatedSettings.getDisplayName());
        existingSettings.setDefaultWorkspace(updatedSettings.getDefaultWorkspace());
        existingSettings.setTimeZone(updatedSettings.getTimeZone());
        existingSettings.setLowStockAlerts(updatedSettings.getLowStockAlerts());
        if (updatedSettings.getExpiryAlertsEnabled() != null) {
            existingSettings.setExpiryAlertsEnabled(updatedSettings.getExpiryAlertsEnabled());
        }
        if (updatedSettings.getExpiryAlertDays() != null) {
            existingSettings.setExpiryAlertDays(updatedSettings.getExpiryAlertDays());
        }
        existingSettings.setSupplierOrderUpdates(updatedSettings.getSupplierOrderUpdates());

        return settingsRepository.save(existingSettings);
    }
}
