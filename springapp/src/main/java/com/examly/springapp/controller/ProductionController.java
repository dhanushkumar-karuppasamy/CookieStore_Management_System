package com.examly.springapp.controller;

import com.examly.springapp.dto.ApiResponse;
import com.examly.springapp.model.Production;
import com.examly.springapp.service.ProductionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@CrossOrigin
@RestController
@RequestMapping("/api/production")
@PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'HEAD_BAKER', 'BAKER')")
public class ProductionController {

    @Autowired
    private ProductionService productionService;

    @GetMapping
    public ResponseEntity<Page<Production>> getAllProductions(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(productionService.getAllProductions(pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Production> getProductionById(@PathVariable Long id) {
        return ResponseEntity.ok(productionService.getProductionById(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'HEAD_BAKER')")
    public ResponseEntity<Production> scheduleProduction(
            @RequestBody Production production,
            @RequestParam Long cookieId,
            Authentication authentication
    ) {
        String bakerEmail = authentication.getName();
        return ResponseEntity.ok(productionService.scheduleProduction(production, cookieId, bakerEmail));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Production> updateProductionStatus(
            @PathVariable Long id,
            @RequestParam Production.ProductionStatus status
    ) {
        return ResponseEntity.ok(productionService.updateProductionStatus(id, status));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<?> deleteProduction(@PathVariable Long id) {
        productionService.deleteProduction(id);
        return ResponseEntity.ok(new ApiResponse(true, "Production deleted successfully"));
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<Page<Production>> getProductionsByStatus(
            @PathVariable Production.ProductionStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(productionService.getProductionsByStatus(status, pageable));
    }
}