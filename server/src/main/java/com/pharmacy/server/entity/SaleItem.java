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

import java.math.BigDecimal;

@Entity
@Table(
        name = "sale_items",
        indexes = @Index(name = "idx_sale_items_sale_id", columnList = "sale_id")
)
public class SaleItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "sale_id", nullable = false)
    private Sale sale;

    @ManyToOne(optional = false)
    @JoinColumn(name = "selling_unit_id", nullable = false)
    private SellingUnit sellingUnit;

    @Column(name = "medicine_name", nullable = false, length = 150)
    private String medicineName;

    @Column(name = "selling_unit_label", nullable = false, length = 40)
    private String sellingUnitLabel;

    @Column(nullable = false)
    private Integer quantity;

    @Column(name = "units_per_sale", nullable = false)
    private Integer unitsPerSale;

    @Column(name = "unit_price", nullable = false, precision = 12, scale = 2)
    private BigDecimal unitPrice;

    @Column(name = "line_total", nullable = false, precision = 12, scale = 2)
    private BigDecimal lineTotal;

    public SaleItem() {
    }

    public Long getId() { return id; }
    public Sale getSale() { return sale; }
    public void setSale(Sale sale) { this.sale = sale; }
    public SellingUnit getSellingUnit() { return sellingUnit; }
    public void setSellingUnit(SellingUnit sellingUnit) { this.sellingUnit = sellingUnit; }
    public String getMedicineName() { return medicineName; }
    public void setMedicineName(String medicineName) { this.medicineName = medicineName; }
    public String getSellingUnitLabel() { return sellingUnitLabel; }
    public void setSellingUnitLabel(String sellingUnitLabel) { this.sellingUnitLabel = sellingUnitLabel; }
    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
    public Integer getUnitsPerSale() { return unitsPerSale; }
    public void setUnitsPerSale(Integer unitsPerSale) { this.unitsPerSale = unitsPerSale; }
    public BigDecimal getUnitPrice() { return unitPrice; }
    public void setUnitPrice(BigDecimal unitPrice) { this.unitPrice = unitPrice; }
    public BigDecimal getLineTotal() { return lineTotal; }
    public void setLineTotal(BigDecimal lineTotal) { this.lineTotal = lineTotal; }
}
