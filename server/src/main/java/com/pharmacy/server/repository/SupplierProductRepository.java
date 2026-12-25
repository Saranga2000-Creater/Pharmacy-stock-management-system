package com.pharmacy.server.repository;

import com.pharmacy.server.entity.SupplierProduct;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface SupplierProductRepository
        extends JpaRepository<SupplierProduct, Long> {

    @Query("""
            select sp.product.id, sp.supplier.name
            from SupplierProduct sp
            order by sp.product.id, sp.supplier.name
            """)
    List<Object[]> findMedicineSupplierNames();
}
