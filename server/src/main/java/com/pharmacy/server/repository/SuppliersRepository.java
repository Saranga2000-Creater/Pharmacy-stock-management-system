package com.pharmacy.server.repository;

import com.pharmacy.server.entity.Suppliers;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface SuppliersRepository extends JpaRepository<Suppliers, Long> {

    Optional<Suppliers> findByNameIgnoreCase(String name);
}
