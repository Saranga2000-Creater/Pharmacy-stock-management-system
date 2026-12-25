
package com.pharmacy.server.entity;

// Imports JPA annotations used to map this class to the database.
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

// Imports Java date and time support for database timestamps.
import java.time.LocalDateTime;
import java.util.List;

// Marks this class as a database entity.
@Entity

// Connects this Java class to the existing medicines table.
@Table(name = "medicines")
public class Medicine {

    // Defines the primary key of the medicine table.
    @Id

    // Allows MySQL to automatically generate the medicine ID.
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Stores the medicine name.
    @Column(nullable = false, length = 150)
    private String name;

    // Stores the unique stock keeping unit.
    @Column(nullable = false, unique = true, length = 64)
    private String sku;

    // Stores the optional unique barcode.
    @Column(unique = true, length = 64)
    private String barcode;

    // Stores the generic name of the medicine.
    @Column(name = "generic_name", length = 150)
    private String genericName;

    // Stores the dosage form, such as tablet or capsule.
    @Column(name = "dosage_form", length = 50)
    private String dosageForm;

    // Stores the medicine strength, such as 500mg.
    @Column(length = 50)
    private String strength;

    // Stores the medicine manufacturer.
    @Column(length = 150)
    private String manufacturer;

    // Stores the measurement unit, such as tablets or bottles.
    @Column(nullable = false, length = 30)
    private String unit;

    // Stores the minimum quantity before a low-stock warning.
    @Column(name = "reorder_level", nullable = false)
    private Integer reorderLevel;

    // Shows whether the medicine requires a prescription.
    @Column(name = "requires_prescription", nullable = false)
    private Boolean requiresPrescription;

    // Shows whether the medicine is currently active.
    @Column(name = "is_active", nullable = false)
    private Boolean isActive;

    // Connects the medicine to its category using category_id.
    @ManyToOne
    @JoinColumn(name = "category_id")
    private Category category;

    @Transient
    private List<String> supplierNames = List.of();

    // Stores when the medicine record was created.
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    // Stores when the medicine record was last updated.
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    // Empty constructor required by JPA.
    public Medicine() {
    }

    // Automatically sets timestamps before a new record is saved.
    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        createdAt = now;
        updatedAt = now;
    }

    // Automatically updates the timestamp before an existing record changes.
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Returns the medicine ID.
    public Long getId() {
        return id;
    }

    // Returns the medicine name.
    public String getName() {
        return name;
    }

    // Updates the medicine name.
    public void setName(String name) {
        this.name = name;
    }

    // Returns the SKU.
    public String getSku() {
        return sku;
    }

    // Updates the SKU.
    public void setSku(String sku) {
        this.sku = sku;
    }

    // Returns the barcode.
    public String getBarcode() {
        return barcode;
    }

    // Updates the barcode.
    public void setBarcode(String barcode) {
        this.barcode = barcode;
    }

    // Returns the generic name.
    public String getGenericName() {
        return genericName;
    }

    // Updates the generic name.
    public void setGenericName(String genericName) {
        this.genericName = genericName;
    }

    // Returns the dosage form.
    public String getDosageForm() {
        return dosageForm;
    }

    // Updates the dosage form.
    public void setDosageForm(String dosageForm) {
        this.dosageForm = dosageForm;
    }

    // Returns the medicine strength.
    public String getStrength() {
        return strength;
    }

    // Updates the medicine strength.
    public void setStrength(String strength) {
        this.strength = strength;
    }

    // Returns the manufacturer.
    public String getManufacturer() {
        return manufacturer;
    }

    // Updates the manufacturer.
    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    // Returns the measurement unit.
    public String getUnit() {
        return unit;
    }

    // Updates the measurement unit.
    public void setUnit(String unit) {
        this.unit = unit;
    }

    // Returns the reorder level.
    public Integer getReorderLevel() {
        return reorderLevel;
    }

    // Updates the reorder level.
    public void setReorderLevel(Integer reorderLevel) {
        this.reorderLevel = reorderLevel;
    }

    // Returns the prescription requirement.
    public Boolean getRequiresPrescription() {
        return requiresPrescription;
    }

    // Updates the prescription requirement.
    public void setRequiresPrescription(Boolean requiresPrescription) {
        this.requiresPrescription = requiresPrescription;
    }

    // Returns the active status.
    public Boolean getIsActive() {
        return isActive;
    }

    // Updates the active status.
    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }

    // Returns the medicine category.
    public Category getCategory() {
        return category;
    }

    // Updates the medicine category.
    public void setCategory(Category category) {
        this.category = category;
    }

    public List<String> getSupplierNames() {
        return supplierNames;
    }

    public void setSupplierNames(List<String> supplierNames) {
        this.supplierNames = supplierNames;
    }

    // Returns the creation timestamp.
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    // Returns the last update timestamp.
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}
