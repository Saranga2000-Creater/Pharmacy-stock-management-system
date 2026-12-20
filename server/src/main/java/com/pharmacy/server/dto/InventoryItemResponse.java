
package com.pharmacy.server.dto;

import java.math.BigDecimal;

// Carries inventory information from Spring Boot to React.
public class InventoryItemResponse {

    private Long id;
    private String name;
    private String sku;
    private Integer stockOnHand;
    private Integer reorderPoint;
    private BigDecimal retailPrice;

    // Stores the category database ID for the dropdown.
    private Long categoryId;

    // Stores the category name for display.
    private String category;

    private String status;

    // Empty constructor required by the application.
    public InventoryItemResponse() {
    }

    // Creates an inventory response with all product details.
    public InventoryItemResponse(
            Long id,
            String name,
            String sku,
            Integer stockOnHand,
            Integer reorderPoint,
            BigDecimal retailPrice,
            Long categoryId,
            String category,
            String status) {

        this.id = id;
        this.name = name;
        this.sku = sku;
        this.stockOnHand = stockOnHand;
        this.reorderPoint = reorderPoint;
        this.retailPrice = retailPrice;
        this.categoryId = categoryId;
        this.category = category;
        this.status = status;
    }

    // Returns the medicine ID.
    public Long getId() {
        return id;
    }

    // Returns the product name.
    public String getName() {
        return name;
    }

    // Returns the product SKU.
    public String getSku() {
        return sku;
    }

    // Returns the available stock.
    public Integer getStockOnHand() {
        return stockOnHand;
    }

    // Returns the reorder point.
    public Integer getReorderPoint() {
        return reorderPoint;
    }

    // Returns the retail price.
    public BigDecimal getRetailPrice() {
        return retailPrice;
    }

    // Returns the category database ID.
    public Long getCategoryId() {
        return categoryId;
    }

    // Returns the category name.
    public String getCategory() {
        return category;
    }

    // Returns the stock status.
    public String getStatus() {
        return status;
    }
}
