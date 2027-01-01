
package com.pharmacy.server.entity;

// Imports JPA annotations for database mapping.
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

// Imports Java date and time support.
import java.time.LocalDateTime;

// Marks this class as a database entity.
@Entity

// Connects this class to the existing stock_movements table.
@Table(
        name = "stock_movements",
        indexes = @Index(name = "idx_stock_movements_batch_created", columnList = "batch_id, created_at")
)
public class StockMovement {

    // Defines the primary key.
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Stores the type of stock movement.
    // Uses the public MovementType enum from MovementType.java.
    @Enumerated(EnumType.STRING)
    @Column(name = "movement_type", nullable = false)
    private MovementType movementType;

    // Stores an optional explanation of the stock movement.
    @Column(length = 500)
    private String notes;

    // Stores the quantity added or removed from stock.
    @Column(name = "quantity_change", nullable = false)
    private Integer quantityChange;

    // Stores the related reference ID, if available.
    @Column(name = "reference_id")
    private Long referenceId;

    // Stores the reference type, such as a sale or purchase.
    @Column(name = "reference_type", length = 40)
    private String referenceType;

    // Connects the movement to the relevant medicine batch.
    @ManyToOne(optional = false)
    @JoinColumn(name = "batch_id", nullable = false)
    private MedicineBatch batch;

    // Stores the foreign key of the user who performed the movement.
    @Column(name = "performed_by", nullable = false)
    private Long performedById;

    @ManyToOne(optional = false)
    @JoinColumn(
            name = "performed_by",
            nullable = false,
            insertable = false,
            updatable = false
    )
    private User performedBy;

    // Stores when the movement record was created.
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    // Stores when the movement record was last updated.
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    // Empty constructor required by JPA.
    public StockMovement() {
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

    // Returns the movement ID.
    public Long getId() {
        return id;
    }

    // Returns the movement type.
    public MovementType getMovementType() {
        return movementType;
    }

    // Updates the movement type.
    public void setMovementType(MovementType movementType) {
        this.movementType = movementType;
    }

    // Returns the movement notes.
    public String getNotes() {
        return notes;
    }

    // Updates the movement notes.
    public void setNotes(String notes) {
        this.notes = notes;
    }

    // Returns the quantity change.
    public Integer getQuantityChange() {
        return quantityChange;
    }

    // Updates the quantity change.
    public void setQuantityChange(Integer quantityChange) {
        this.quantityChange = quantityChange;
    }

    // Returns the reference ID.
    public Long getReferenceId() {
        return referenceId;
    }

    // Updates the reference ID.
    public void setReferenceId(Long referenceId) {
        this.referenceId = referenceId;
    }

    // Returns the reference type.
    public String getReferenceType() {
        return referenceType;
    }

    // Updates the reference type.
    public void setReferenceType(String referenceType) {
        this.referenceType = referenceType;
    }

    // Returns the related medicine batch.
    public MedicineBatch getBatch() {
        return batch;
    }

    // Updates the related medicine batch.
    public void setBatch(MedicineBatch batch) {
        this.batch = batch;
    }

    // Returns the ID of the user who performed the movement.
    public Long getPerformedById() {
        return performedById;
    }

    // Updates the ID of the user who performed the movement.
    public void setPerformedById(Long performedById) {
        this.performedById = performedById;
    }

    public User getPerformedBy() {
        return performedBy;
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
