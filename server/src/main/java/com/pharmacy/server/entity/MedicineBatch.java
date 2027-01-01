
package com.pharmacy.server.entity;

// Imports JPA annotations for database mapping.
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Index;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

// Imports Java date and time classes.
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

// Marks this class as a database entity.
@Entity

// Connects this class to the medicine_batches table.
@Table(
        name = "medicine_batches",
        indexes = {
                @Index(name = "idx_batches_expiry_quantity", columnList = "expiry_date, quantity_available"),
                @Index(name = "idx_batches_medicine_expiry", columnList = "medicine_id, expiry_date")
        }
)
public class MedicineBatch {

    // Defines the primary key.
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Stores the batch number.
    @Column(name = "batch_number", nullable = false, length = 80)
    private String batchNumber;

    // Stores the manufacture date.
    @Column(name = "manufacture_date")
    private LocalDate manufactureDate;

    // Stores the expiry date.
    @Column(name = "expiry_date", nullable = false)
    private LocalDate expiryDate;

    // Stores the quantity originally received.
    @Column(name = "quantity_received", nullable = false)
    private Integer quantityReceived;

    // Stores the quantity currently available.
    @Column(name = "quantity_available", nullable = false)
    private Integer quantityAvailable;

    // Stores the purchase price with two decimal places.
    @Column(name = "purchase_price", nullable = false, precision = 12, scale = 2)
    private BigDecimal purchasePrice;

    // Stores the selling price with two decimal places.
    @Column(name = "selling_price", nullable = false, precision = 12, scale = 2)
    private BigDecimal sellingPrice;

    // Stores when the batch was received.
    @Column(name = "received_at", nullable = false)
    private LocalDateTime receivedAt;

    // Connects this batch to its medicine using medicine_id.
    @ManyToOne(optional = false)
    @JoinColumn(name = "medicine_id", nullable = false)
    private Medicine medicine;

    @ManyToOne
    @JoinColumn(name = "supply_id")
    private Supply supply;

    // Stores when the batch record was created.
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    // Stores when the batch record was last updated.
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    // Empty constructor required by JPA.
    public MedicineBatch() {
    }

    // Automatically sets timestamps before a new record is saved.
    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        createdAt = now;
        updatedAt = now;

        // Sets the receiving time if it was not provided.
        if (receivedAt == null) {
            receivedAt = now;
        }
    }

    // Automatically updates the timestamp before an existing record changes.
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Returns the batch ID.
    public Long getId() {
        return id;
    }

    // Returns the batch number.
    public String getBatchNumber() {
        return batchNumber;
    }

    // Updates the batch number.
    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    // Returns the manufacture date.
    public LocalDate getManufactureDate() {
        return manufactureDate;
    }

    // Updates the manufacture date.
    public void setManufactureDate(LocalDate manufactureDate) {
        this.manufactureDate = manufactureDate;
    }

    // Returns the expiry date.
    public LocalDate getExpiryDate() {
        return expiryDate;
    }

    // Updates the expiry date.
    public void setExpiryDate(LocalDate expiryDate) {
        this.expiryDate = expiryDate;
    }

    // Returns the received quantity.
    public Integer getQuantityReceived() {
        return quantityReceived;
    }

    // Updates the received quantity.
    public void setQuantityReceived(Integer quantityReceived) {
        this.quantityReceived = quantityReceived;
    }

    // Returns the available quantity.
    public Integer getQuantityAvailable() {
        return quantityAvailable;
    }

    // Updates the available quantity.
    public void setQuantityAvailable(Integer quantityAvailable) {
        this.quantityAvailable = quantityAvailable;
    }

    // Returns the purchase price.
    public BigDecimal getPurchasePrice() {
        return purchasePrice;
    }

    // Updates the purchase price.
    public void setPurchasePrice(BigDecimal purchasePrice) {
        this.purchasePrice = purchasePrice;
    }

    // Returns the selling price.
    public BigDecimal getSellingPrice() {
        return sellingPrice;
    }

    // Updates the selling price.
    public void setSellingPrice(BigDecimal sellingPrice) {
        this.sellingPrice = sellingPrice;
    }

    // Returns the received date and time.
    public LocalDateTime getReceivedAt() {
        return receivedAt;
    }

    // Updates the received date and time.
    public void setReceivedAt(LocalDateTime receivedAt) {
        this.receivedAt = receivedAt;
    }

    // Returns the related medicine.
    public Medicine getMedicine() {
        return medicine;
    }

    // Updates the related medicine.
    public void setMedicine(Medicine medicine) {
        this.medicine = medicine;
    }

    public Supply getSupply() {
        return supply;
    }

    public void setSupply(Supply supply) {
        this.supply = supply;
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
