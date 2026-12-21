package com.pharmacy.server.service;

import com.pharmacy.server.entity.Suppliers;
import com.pharmacy.server.repository.SuppliersRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class SuppliersService {

    private final SuppliersRepository suppliersRepository;

    public SuppliersService(SuppliersRepository suppliersRepository) {
        this.suppliersRepository = suppliersRepository;
    }

    @Transactional(readOnly = true)
    public List<Suppliers> getAllSuppliers() {
        return suppliersRepository.findAll();
    }

    @Transactional
    public Suppliers saveSupplier(Suppliers supplier) {
        if (supplier.getName() == null || supplier.getName().trim().isEmpty()) {
            throw new IllegalArgumentException("Supplier name is required.");
        }

        String name = supplier.getName().trim();
        if (suppliersRepository.findByNameIgnoreCase(name).isPresent()) {
            throw new IllegalArgumentException("A supplier with this name already exists.");
        }

        supplier.setName(name);
        return suppliersRepository.save(supplier);
    }
}
