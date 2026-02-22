package com.examly.springapp.service;

import com.examly.springapp.model.Production;
import com.examly.springapp.model.Cookie;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.ProductionRepository;
import com.examly.springapp.repository.CookieRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
public class ProductionService {

    @Autowired
    private ProductionRepository productionRepository;

    @Autowired
    private CookieRepository cookieRepository;

    @Autowired
    private UserRepository userRepository;

    public Page<Production> getAllProductions(Pageable pageable) {
        return productionRepository.findAllByOrderByScheduledTimeDesc(pageable);
    }

    public Production getProductionById(Long id) {
        return productionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Production batch not found"));
    }

    @Transactional
    public Production scheduleProduction(Production production, Long cookieId, String bakerEmail) {
        Cookie cookie = cookieRepository.findById(cookieId)
                .orElseThrow(() -> new RuntimeException("Cookie not found"));
        
        User baker = userRepository.findByEmail(bakerEmail)
                .orElseThrow(() -> new RuntimeException("Baker not found"));

        production.setCookie(cookie);
        production.setBaker(baker);
        production.setStatus(Production.ProductionStatus.SCHEDULED);
        
        return productionRepository.save(production);
    }

    @Transactional
    public Production updateProductionStatus(Long id, Production.ProductionStatus status) {
        Production production = getProductionById(id);
        production.setStatus(status);

        if (status == Production.ProductionStatus.IN_PROGRESS && production.getStartTime() == null) {
            production.setStartTime(LocalDateTime.now());
        } else if (status == Production.ProductionStatus.COMPLETED && production.getCompletionTime() == null) {
            production.setCompletionTime(LocalDateTime.now());
            
            // Update cookie quantity
            Cookie cookie = production.getCookie();
            cookie.setQuantityAvailable(cookie.getQuantityAvailable() + production.getBatchSize());
            cookieRepository.save(cookie);
        }

        return productionRepository.save(production);
    }

    @Transactional
    public void deleteProduction(Long id) {
        productionRepository.deleteById(id);
    }

    public Page<Production> getProductionsByStatus(Production.ProductionStatus status, Pageable pageable) {
        return productionRepository.findByStatus(status, pageable);
    }
} 