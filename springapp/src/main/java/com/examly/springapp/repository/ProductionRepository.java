package com.examly.springapp.repository;

import com.examly.springapp.model.Production;
import com.examly.springapp.model.Production.ProductionStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ProductionRepository extends JpaRepository<Production, Long> {
    Page<Production> findByStatus(ProductionStatus status, Pageable pageable);
    List<Production> findByScheduledTimeBetween(LocalDateTime start, LocalDateTime end);
    Page<Production> findAllByOrderByScheduledTimeDesc(Pageable pageable);
}