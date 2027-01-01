package com.pharmacy.server.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;

import java.math.BigDecimal;

@Entity
@Table(
        name = "sale_item_batches",
        indexes = @Index(name = "idx_sale_item_batches_batch_id", columnList = "batch_id"),
        uniqueConstraints = @UniqueConstraint(
                name = "uk_sale_item_batches_item_batch",
                columnNames = {"sale_item_id", "batch_id"}
        )
)
public class SaleItemBatch {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "sale_item_id", nullable = false)
    private SaleItem saleItem;

    @ManyToOne(optional = false)
    @JoinColumn(name = "batch_id", nullable = false)
    private MedicineBatch batch;

    @Column(name = "quantity_base_units", nullable = false)
    private Integer quantityBaseUnits;

    @Column(name = "unit_cost_per_base_unit", nullable = false, precision = 12, scale = 4)
    private BigDecimal unitCostPerBaseUnit;

    public SaleItemBatch() {
    }

    public Long getId() { return id; }
    public SaleItem getSaleItem() { return saleItem; }
    public void setSaleItem(SaleItem saleItem) { this.saleItem = saleItem; }
    public MedicineBatch getBatch() { return batch; }
    public void setBatch(MedicineBatch batch) { this.batch = batch; }
    public Integer getQuantityBaseUnits() { return quantityBaseUnits; }
    public void setQuantityBaseUnits(Integer quantityBaseUnits) { this.quantityBaseUnits = quantityBaseUnits; }
    public BigDecimal getUnitCostPerBaseUnit() { return unitCostPerBaseUnit; }
    public void setUnitCostPerBaseUnit(BigDecimal unitCostPerBaseUnit) { this.unitCostPerBaseUnit = unitCostPerBaseUnit; }
}
