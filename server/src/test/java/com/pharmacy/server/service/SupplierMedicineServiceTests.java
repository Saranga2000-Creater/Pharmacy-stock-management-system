package com.pharmacy.server.service;

import com.pharmacy.server.dto.CreateMedicineRequest;
import com.pharmacy.server.entity.Category;
import com.pharmacy.server.entity.Medicine;
import com.pharmacy.server.entity.SupplierProduct;
import com.pharmacy.server.entity.Suppliers;
import com.pharmacy.server.repository.CategoryRepository;
import com.pharmacy.server.repository.MedicineRepository;
import com.pharmacy.server.repository.SupplierProductRepository;
import com.pharmacy.server.repository.SuppliersRepository;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class SupplierMedicineServiceTests {

    @Test
    void returnsMedicineSupplierNamesFromSupplierProductMappings() {
        MedicineRepository medicineRepository = mock(MedicineRepository.class);
        SuppliersRepository suppliersRepository = mock(SuppliersRepository.class);
        CategoryRepository categoryRepository = mock(CategoryRepository.class);
        SupplierProductRepository mappingRepository =
                mock(SupplierProductRepository.class);

        Medicine medicine = mock(Medicine.class);
        when(medicine.getId()).thenReturn(7L);
        when(medicineRepository.findAll()).thenReturn(List.of(medicine));
        when(mappingRepository.findMedicineSupplierNames()).thenReturn(List.of(
                new Object[] {7L, "City Pharmacy Wholesale"},
                new Object[] {7L, "Northstar Supplies"}
        ));

        MedicineService service = new MedicineService(
                medicineRepository,
                suppliersRepository,
                categoryRepository,
                mappingRepository
        );

        service.getAllMedicines();

        verify(medicine).setSupplierNames(
                List.of("City Pharmacy Wholesale", "Northstar Supplies")
        );
    }

    @Test
    void savesSupplier() {
        SuppliersRepository repository = mock(SuppliersRepository.class);
        when(repository.findByNameIgnoreCase("Northstar Supplies"))
                .thenReturn(Optional.empty());
        when(repository.save(any(Suppliers.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));
        SuppliersService service = new SuppliersService(repository);

        Suppliers supplier = new Suppliers();
        supplier.setName(" Northstar Supplies ");

        Suppliers savedSupplier = service.saveSupplier(supplier);

        assertSame(supplier, savedSupplier);
        assertEquals("Northstar Supplies", savedSupplier.getName());
        verify(repository).save(supplier);
    }

    @Test
    void savesMedicineAndSupplierProductMapping() {
        MedicineRepository medicineRepository = mock(MedicineRepository.class);
        SuppliersRepository suppliersRepository = mock(SuppliersRepository.class);
        CategoryRepository categoryRepository = mock(CategoryRepository.class);
        SupplierProductRepository mappingRepository =
                mock(SupplierProductRepository.class);

        Suppliers supplier = new Suppliers();
        Category category = new Category();
        when(medicineRepository.existsBySku("PARA-500")).thenReturn(false);
        when(medicineRepository.existsByBarcode("9551234567890")).thenReturn(false);
        when(suppliersRepository.findById(1L)).thenReturn(Optional.of(supplier));
        when(categoryRepository.findById(2L)).thenReturn(Optional.of(category));
        when(medicineRepository.save(any(Medicine.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));
        when(mappingRepository.save(any(SupplierProduct.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        MedicineService service = new MedicineService(
                medicineRepository,
                suppliersRepository,
                categoryRepository,
                mappingRepository
        );

        Medicine medicine = service.createMedicine(medicineRequest(1L, 2L));

        assertEquals("Paracetamol 500 mg", medicine.getName());
        assertEquals("PARA-500", medicine.getSku());
        assertSame(category, medicine.getCategory());

        ArgumentCaptor<SupplierProduct> mappingCaptor =
                ArgumentCaptor.forClass(SupplierProduct.class);
        verify(mappingRepository).save(mappingCaptor.capture());
        assertSame(supplier, mappingCaptor.getValue().getSupplier());
        assertSame(medicine, mappingCaptor.getValue().getProduct());
        verify(medicineRepository).save(medicine);
    }

    @Test
    void rejectsDuplicateSkuWithoutSavingMedicineOrMapping() {
        MedicineRepository medicineRepository = mock(MedicineRepository.class);
        SuppliersRepository suppliersRepository = mock(SuppliersRepository.class);
        CategoryRepository categoryRepository = mock(CategoryRepository.class);
        SupplierProductRepository mappingRepository =
                mock(SupplierProductRepository.class);

        when(medicineRepository.existsBySku("PARA-500")).thenReturn(true);
        MedicineService service = new MedicineService(
                medicineRepository,
                suppliersRepository,
                categoryRepository,
                mappingRepository
        );

        assertThrows(IllegalArgumentException.class, () ->
                service.createMedicine(medicineRequest(1L, null))
        );

        verify(medicineRepository, never()).save(any(Medicine.class));
        verify(mappingRepository, never()).save(any(SupplierProduct.class));
    }

    private CreateMedicineRequest medicineRequest(Long supplierId, Long categoryId) {
        return new CreateMedicineRequest(
                supplierId,
                categoryId,
                "Paracetamol 500 mg",
                "PARA-500",
                "9551234567890",
                "Paracetamol",
                "Tablet",
                "500 mg",
                "Northstar",
                "Tablet",
                20,
                false,
                true
        );
    }
}
