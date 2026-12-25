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
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class MedicineService {

    private final MedicineRepository medicineRepository;
    private final SuppliersRepository suppliersRepository;
    private final CategoryRepository categoryRepository;
    private final SupplierProductRepository supplierProductRepository;

    public MedicineService(
            MedicineRepository medicineRepository,
            SuppliersRepository suppliersRepository,
            CategoryRepository categoryRepository,
            SupplierProductRepository supplierProductRepository) {
        this.medicineRepository = medicineRepository;
        this.suppliersRepository = suppliersRepository;
        this.categoryRepository = categoryRepository;
        this.supplierProductRepository = supplierProductRepository;
    }

    @Transactional(readOnly = true)
    public List<Medicine> getAllMedicines() {
        List<Medicine> medicines = medicineRepository.findAll();
        Map<Long, List<String>> supplierNamesByMedicine = new HashMap<>();

        for (Object[] row : supplierProductRepository.findMedicineSupplierNames()) {
            Long medicineId = (Long) row[0];
            String supplierName = (String) row[1];
            supplierNamesByMedicine
                    .computeIfAbsent(medicineId, ignored -> new ArrayList<>())
                    .add(supplierName);
        }

        for (Medicine medicine : medicines) {
            medicine.setSupplierNames(
                    supplierNamesByMedicine.getOrDefault(
                            medicine.getId(),
                            List.of()
                    )
            );
        }

        return medicines;
    }

    @Transactional
    public Medicine createMedicine(CreateMedicineRequest request) {
        if (request.supplierId() == null) {
            throw new IllegalArgumentException("A supplier is required.");
        }
        if (isBlank(request.name())) {
            throw new IllegalArgumentException("Medicine name is required.");
        }
        if (isBlank(request.sku())) {
            throw new IllegalArgumentException("SKU is required.");
        }
        if (isBlank(request.unit())) {
            throw new IllegalArgumentException("Base unit is required.");
        }
        if (request.reorderLevel() == null || request.reorderLevel() < 0) {
            throw new IllegalArgumentException(
                    "Reorder point must be zero or greater."
            );
        }
        if (request.requiresPrescription() == null || request.isActive() == null) {
            throw new IllegalArgumentException(
                    "Prescription and active status values are required."
            );
        }

        String sku = request.sku().trim();
        if (medicineRepository.existsBySku(sku)) {
            throw new IllegalArgumentException("A medicine with this SKU already exists.");
        }

        String barcode = normalizeOptional(request.barcode());
        if (barcode != null && medicineRepository.existsByBarcode(barcode)) {
            throw new IllegalArgumentException(
                    "A medicine with this barcode already exists."
            );
        }

        Suppliers supplier = suppliersRepository.findById(request.supplierId())
                .orElseThrow(() ->
                        new IllegalArgumentException("Supplier not found.")
                );

        Category category = null;
        if (request.categoryId() != null) {
            category = categoryRepository.findById(request.categoryId())
                    .orElseThrow(() ->
                            new IllegalArgumentException("Category not found.")
                    );
        }

        Medicine medicine = new Medicine();
        medicine.setName(request.name().trim());
        medicine.setSku(sku);
        medicine.setBarcode(barcode);
        medicine.setGenericName(normalizeOptional(request.genericName()));
        medicine.setDosageForm(normalizeOptional(request.dosageForm()));
        medicine.setStrength(normalizeOptional(request.strength()));
        medicine.setManufacturer(normalizeOptional(request.manufacturer()));
        medicine.setUnit(request.unit().trim());
        medicine.setReorderLevel(request.reorderLevel());
        medicine.setRequiresPrescription(request.requiresPrescription());
        medicine.setIsActive(request.isActive());
        medicine.setCategory(category);

        Medicine savedMedicine = medicineRepository.save(medicine);

        SupplierProduct supplierProduct = new SupplierProduct();
        supplierProduct.setSupplier(supplier);
        supplierProduct.setProduct(savedMedicine);
        supplierProductRepository.save(supplierProduct);

        return savedMedicine;
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }

    private String normalizeOptional(String value) {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        return value.trim();
    }
}
