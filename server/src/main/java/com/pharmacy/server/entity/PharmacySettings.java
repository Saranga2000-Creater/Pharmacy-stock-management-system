
package com.pharmacy.server.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

// Represents pharmacy settings stored in MySQL.
@Entity
@Table(name = "pharmacy_settings")
public class PharmacySettings {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Required fields already present in the database.
    @Column(name = "setting_key", nullable = false, unique = true, length = 100)
    private String settingKey = "GENERAL";

    @Column(name = "setting_value", nullable = false, length = 1000)
    private String settingValue = "Pharmacy Settings";

    @Column(name = "description")
    private String description;

    // Pharmacy profile information.
    @Column(name = "pharmacy_name", nullable = false)
    private String pharmacyName = "PharmaCare Pharmacy";

    @Column(nullable = false, length = 10)
    private String currency = "LKR";

    @Column(name = "business_address")
    private String businessAddress = "Colombo, Sri Lanka";

    @Column(name = "receipt_footer", length = 500)
    private String receiptFooter = "Thank you for choosing PharmaCare!";

    // Staff account preferences.
    @Column(name = "display_name")
    private String displayName = "Admin";

    @Column(name = "default_workspace")
    private String defaultWorkspace = "Admin Workspace";

    @Column(name = "time_zone")
    private String timeZone = "Asia/Colombo";

    // Notification preferences.
    @Column(name = "low_stock_alerts", nullable = false)
    private Boolean lowStockAlerts = true;

    @Column(name = "expiry_alerts_enabled", nullable = false)
    private Boolean expiryAlertsEnabled = true;

    @Column(name = "expiry_alert_days", nullable = false)
    private Integer expiryAlertDays = 30;

    @Column(name = "supplier_order_updates", nullable = false)
    private Boolean supplierOrderUpdates = true;

    // Creation and update timestamps.
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    public PharmacySettings() {
    }

    // Set timestamps when a record is created.
    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        createdAt = now;
        updatedAt = now;
    }

    // Update the timestamp when a record changes.
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Getters and setters.
    public Long getId() { return id; }

    public String getSettingKey() { return settingKey; }
    public void setSettingKey(String settingKey) { this.settingKey = settingKey; }

    public String getSettingValue() { return settingValue; }
    public void setSettingValue(String settingValue) { this.settingValue = settingValue; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getPharmacyName() { return pharmacyName; }
    public void setPharmacyName(String pharmacyName) { this.pharmacyName = pharmacyName; }

    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }

    public String getBusinessAddress() { return businessAddress; }
    public void setBusinessAddress(String businessAddress) { this.businessAddress = businessAddress; }

    public String getReceiptFooter() { return receiptFooter; }
    public void setReceiptFooter(String receiptFooter) { this.receiptFooter = receiptFooter; }

    public String getDisplayName() { return displayName; }
    public void setDisplayName(String displayName) { this.displayName = displayName; }

    public String getDefaultWorkspace() { return defaultWorkspace; }
    public void setDefaultWorkspace(String defaultWorkspace) { this.defaultWorkspace = defaultWorkspace; }

    public String getTimeZone() { return timeZone; }
    public void setTimeZone(String timeZone) { this.timeZone = timeZone; }

    public Boolean getLowStockAlerts() { return lowStockAlerts; }
    public void setLowStockAlerts(Boolean lowStockAlerts) { this.lowStockAlerts = lowStockAlerts; }

    public Boolean getExpiryAlertsEnabled() { return expiryAlertsEnabled; }
    public void setExpiryAlertsEnabled(Boolean expiryAlertsEnabled) { this.expiryAlertsEnabled = expiryAlertsEnabled; }

    public Integer getExpiryAlertDays() { return expiryAlertDays; }
    public void setExpiryAlertDays(Integer expiryAlertDays) { this.expiryAlertDays = expiryAlertDays; }

    public Boolean getSupplierOrderUpdates() { return supplierOrderUpdates; }
    public void setSupplierOrderUpdates(Boolean supplierOrderUpdates) { this.supplierOrderUpdates = supplierOrderUpdates; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
