package com.pharmacy.server.repository;

import com.pharmacy.server.entity.PharmacySettings;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

// Provides database operations for pharmacy settings.
public interface PharmacySettingsRepository
        extends JpaRepository<PharmacySettings, Long> {

    Optional<PharmacySettings> findFirstByOrderByIdAsc();
}