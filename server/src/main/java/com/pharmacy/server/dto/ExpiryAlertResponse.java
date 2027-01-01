package com.pharmacy.server.dto;

import java.time.LocalDate;

public record ExpiryAlertResponse(
        Long batchId,
        Long medicineId,
        String medicineName,
        String batchNumber,
        LocalDate expiryDate,
        Integer quantityAvailable,
        long daysLeft,
        String status
) {
}
