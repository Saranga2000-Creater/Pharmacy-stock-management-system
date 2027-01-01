package com.pharmacy.server.service;

import com.pharmacy.server.dto.ExpiryAlertResponse;
import com.pharmacy.server.dto.InventoryItemResponse;
import com.pharmacy.server.entity.Medicine;
import com.pharmacy.server.entity.MedicineBatch;
import com.pharmacy.server.entity.PharmacySettings;
import com.pharmacy.server.repository.CategoryRepository;
import com.pharmacy.server.repository.MedicineBatchRepository;
import com.pharmacy.server.repository.MedicineRepository;
import com.pharmacy.server.repository.PharmacySettingsRepository;
import com.pharmacy.server.repository.StockMovementRepository;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class CatalogServiceTests {

    @Test
    void inventoryTotalsOnlyPositiveUnexpiredBatchStock() {
        Medicine medicine = mock(Medicine.class);
        MedicineBatch currentBatch = mock(MedicineBatch.class);
        MedicineBatchRepository batchRepository =
                mock(MedicineBatchRepository.class);
        MedicineRepository medicineRepository = mock(MedicineRepository.class);

        when(medicine.getId()).thenReturn(4L);
        when(medicine.getName()).thenReturn("Medicine");
        when(medicine.getSku()).thenReturn("MED-4");
        when(medicine.getReorderLevel()).thenReturn(5);
        when(medicineRepository.findAll()).thenReturn(List.of(medicine));
        when(batchRepository
                .findByMedicineIdAndQuantityAvailableGreaterThanAndExpiryDateGreaterThanEqual(
                        eq(4L),
                        eq(0),
                        any(LocalDate.class)
                )).thenReturn(List.of(currentBatch));
        when(currentBatch.getQuantityAvailable()).thenReturn(3);
        when(currentBatch.getSellingPrice()).thenReturn(new BigDecimal("12.50"));

        CatalogService service = createService(
                medicineRepository,
                batchRepository,
                mock(PharmacySettingsRepository.class)
        );

        InventoryItemResponse inventory = service.getAllInventory().get(0);

        assertEquals(3, inventory.getStockOnHand());
        assertEquals("Low stock", inventory.getStatus());
        assertEquals(new BigDecimal("12.50"), inventory.getRetailPrice());
        verify(batchRepository)
                .findByMedicineIdAndQuantityAvailableGreaterThanAndExpiryDateGreaterThanEqual(
                        eq(4L),
                        eq(0),
                        any(LocalDate.class)
                );
    }

    @Test
    void expiryAlertsIncludeExpiredAndSoonToExpireStock() {
        LocalDate today = LocalDate.now();
        MedicineBatch expiredBatch = batch(1L, today.minusDays(2), 4);
        MedicineBatch soonBatch = batch(2L, today.plusDays(7), 6);
        MedicineBatchRepository batchRepository =
                mock(MedicineBatchRepository.class);
        PharmacySettingsRepository settingsRepository =
                mock(PharmacySettingsRepository.class);
        PharmacySettings settings = new PharmacySettings();
        settings.setExpiryAlertDays(30);

        when(settingsRepository.findFirstByOrderByIdAsc())
                .thenReturn(Optional.of(settings));
        when(batchRepository
                .findByQuantityAvailableGreaterThanAndExpiryDateLessThanEqualOrderByExpiryDateAsc(
                        eq(0),
                        any(LocalDate.class)
                )).thenReturn(List.of(expiredBatch, soonBatch));

        CatalogService service = createService(
                mock(MedicineRepository.class),
                batchRepository,
                settingsRepository
        );

        List<ExpiryAlertResponse> alerts = service.getExpiryAlerts();

        assertEquals(2, alerts.size());
        assertEquals("EXPIRED", alerts.get(0).status());
        assertEquals(-2, alerts.get(0).daysLeft());
        assertEquals("EXPIRING_SOON", alerts.get(1).status());
        assertEquals(7, alerts.get(1).daysLeft());
        verify(batchRepository)
                .findByQuantityAvailableGreaterThanAndExpiryDateLessThanEqualOrderByExpiryDateAsc(
                        eq(0),
                        eq(today.plusDays(30))
                );
    }

    @Test
    void disabledExpiryAlertsDoNotQueryBatches() {
        PharmacySettings settings = new PharmacySettings();
        settings.setExpiryAlertsEnabled(false);
        PharmacySettingsRepository settingsRepository =
                mock(PharmacySettingsRepository.class);
        MedicineBatchRepository batchRepository =
                mock(MedicineBatchRepository.class);
        when(settingsRepository.findFirstByOrderByIdAsc())
                .thenReturn(Optional.of(settings));

        CatalogService service = createService(
                mock(MedicineRepository.class),
                batchRepository,
                settingsRepository
        );

        assertEquals(List.of(), service.getExpiryAlerts());
        verify(batchRepository, never())
                .findByQuantityAvailableGreaterThanAndExpiryDateLessThanEqualOrderByExpiryDateAsc(
                        any(),
                        any()
                );
    }

    private CatalogService createService(
            MedicineRepository medicineRepository,
            MedicineBatchRepository batchRepository,
            PharmacySettingsRepository settingsRepository) {
        return new CatalogService(
                medicineRepository,
                batchRepository,
                mock(CategoryRepository.class),
                settingsRepository,
                mock(StockMovementRepository.class)
        );
    }

    private MedicineBatch batch(Long id, LocalDate expiryDate, int quantity) {
        Medicine medicine = mock(Medicine.class);
        when(medicine.getId()).thenReturn(id + 10);
        when(medicine.getName()).thenReturn("Medicine " + id);

        MedicineBatch batch = mock(MedicineBatch.class);
        when(batch.getId()).thenReturn(id);
        when(batch.getMedicine()).thenReturn(medicine);
        when(batch.getBatchNumber()).thenReturn("BATCH-" + id);
        when(batch.getExpiryDate()).thenReturn(expiryDate);
        when(batch.getQuantityAvailable()).thenReturn(quantity);
        return batch;
    }
}
