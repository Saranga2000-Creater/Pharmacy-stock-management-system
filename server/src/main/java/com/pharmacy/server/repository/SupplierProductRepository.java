package com.pharmacy.server.repository;

import com.pharmacy.server.entity.SupplierProduct;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SupplierProductRepository
        extends JpaRepository<SupplierProduct, Long> {
}
