package com.pharmacy.server.service;

import com.pharmacy.server.entity.Medicine;
import com.pharmacy.server.entity.SellingUnit;
import com.pharmacy.server.repository.MedicineRepository;
import com.pharmacy.server.repository.SellingUnitRepository;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class SellingUnitServiceTests {

    @Test
    void updatesExistingSellingUnit() {
        MedicineRepository medicineRepository = mock(MedicineRepository.class);
        SellingUnitRepository sellingUnitRepository =
                mock(SellingUnitRepository.class);
        Medicine medicine = mock(Medicine.class);
        SellingUnit existingUnit = mock(SellingUnit.class);

        when(medicine.getId()).thenReturn(3L);
        when(medicineRepository.findById(3L)).thenReturn(Optional.of(medicine));
        when(sellingUnitRepository.findById(8L))
                .thenReturn(Optional.of(existingUnit));
        when(existingUnit.getId()).thenReturn(8L);
        when(existingUnit.getMedicine()).thenReturn(medicine);
        when(sellingUnitRepository.findByMedicineIdAndLabelIgnoreCase(
                3L,
                "Card"
        )).thenReturn(Optional.of(existingUnit));
        when(sellingUnitRepository.save(existingUnit)).thenReturn(existingUnit);

        SellingUnit request = new SellingUnit();
        request.setLabel(" Card ");
        request.setUnitsPerSale(10);
        request.setPrice(new BigDecimal("1250.00"));
        request.setIsActive(true);

        SellingUnitService service = new SellingUnitService(
                sellingUnitRepository,
                medicineRepository
        );

        SellingUnit saved = service.updateSellingUnit(3L, 8L, request);

        assertSame(existingUnit, saved);
        verify(existingUnit).setMedicine(medicine);
        verify(existingUnit).setLabel("Card");
        verify(existingUnit).setUnitsPerSale(10);
        verify(existingUnit).setPrice(new BigDecimal("1250.00"));
        verify(sellingUnitRepository).save(existingUnit);
        verify(sellingUnitRepository, never()).save(request);
    }

    @Test
    void rejectsDuplicateLabelWhenCreatingSellingUnit() {
        MedicineRepository medicineRepository = mock(MedicineRepository.class);
        SellingUnitRepository sellingUnitRepository =
                mock(SellingUnitRepository.class);
        Medicine medicine = mock(Medicine.class);
        SellingUnit existingUnit = mock(SellingUnit.class);

        when(medicineRepository.findById(3L)).thenReturn(Optional.of(medicine));
        when(sellingUnitRepository.findByMedicineIdAndLabelIgnoreCase(
                3L,
                "Card"
        )).thenReturn(Optional.of(existingUnit));

        SellingUnit request = new SellingUnit();
        request.setLabel("Card");
        request.setUnitsPerSale(10);
        request.setPrice(new BigDecimal("1250.00"));

        SellingUnitService service = new SellingUnitService(
                sellingUnitRepository,
                medicineRepository
        );

        assertThrows(
                SellingUnitConflictException.class,
                () -> service.createSellingUnit(3L, request)
        );
        verify(sellingUnitRepository, never()).save(any(SellingUnit.class));
    }
}
