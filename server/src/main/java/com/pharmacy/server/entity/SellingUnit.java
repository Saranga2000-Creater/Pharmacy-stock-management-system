package com.pharmacy.server.entity;

// Imports JPA annotations for database mapping.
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
import jakarta.persistence.UniqueConstraint;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Stores one medicine's price and base-unit conversion for a sellable type,
 * such as a pill, card, or box.
 */
// Marks this class as a database entity.
@Entity

// Prevents the same selling-type label from being stored twice for one medicine.
@Table(
    name = "selling_units",
    uniqueConstraints = {
        @UniqueConstraint(columnNames = {"medicine_id", "label"})
    }
)
public class SellingUnit {

    // Primary key.
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Connects this selling unit to a medicine.
    @ManyToOne(optional = false)
    @JoinColumn(name = "medicine_id", nullable = false)
    private Medicine medicine;

    // Stores the unit name, such as Pill, Card or Box.
    @Column(nullable = false, length = 40)
    private String label;

    // Stores the number of base units in one selling unit.
    @Column(name = "units_per_sale", nullable = false)
    private Integer unitsPerSale;

    // Stores the selling price in LKR.
    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal price;

    // Shows whether this selling unit is active.
    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    // Stores creation and update dates.
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    // Empty constructor required by JPA.
    public SellingUnit() {
    }

    // Sets timestamps when a new record is created.
    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        createdAt = now;
        updatedAt = now;
    }

    // Updates the timestamp when a record changes.
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Returns the selling unit ID.
    public Long getId() {
        return id;
    }

    // Returns the related medicine.
    public Medicine getMedicine() {
        return medicine;
    }

    // Sets the related medicine.
    public void setMedicine(Medicine medicine) {
        this.medicine = medicine;
    }

    // Returns the selling unit name.
    public String getLabel() {
        return label;
    }

    // Sets the selling unit name.
    public void setLabel(String label) {
        this.label = label;
    }

    // Returns the number of base units.
    public Integer getUnitsPerSale() {
        return unitsPerSale;
    }

    // Sets the number of base units.
    public void setUnitsPerSale(Integer unitsPerSale) {
        this.unitsPerSale = unitsPerSale;
    }

    // Returns the selling price.
    public BigDecimal getPrice() {
        return price;
    }

    // Sets the selling price.
    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    // Returns the active status.
    public Boolean getIsActive() {
        return isActive;
    }

    // Sets the active status.
    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }

    // Returns the creation date.
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    // Returns the update date.
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}