package com.pharmacy.server.dto;

public record CreateMedicineRequest(
        Long supplierId,
        Long categoryId,
        String name,
        String sku,
        String barcode,
        String genericName,
        String dosageForm,
        String strength,
        String manufacturer,
        String unit,
        Integer reorderLevel,
        Boolean requiresPrescription,
        Boolean isActive
) {
}
