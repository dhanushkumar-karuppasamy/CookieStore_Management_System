package com.examly.springapp.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "production")
public class Production {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "cookie_id", nullable = false)
    private Cookie cookie;
    
    @ManyToOne
    @JoinColumn(name = "baker_id", nullable = false)
    private User baker;
    
    @Column(nullable = false)
    private Integer batchSize;
    
    @Enumerated(EnumType.STRING)
    private ProductionStatus status = ProductionStatus.SCHEDULED;
    
    private LocalDateTime scheduledTime;
    private LocalDateTime startTime;
    private LocalDateTime completionTime;
    
    private String qualityNotes;
    
    public enum ProductionStatus {
        SCHEDULED, IN_PROGRESS, COMPLETED, CANCELLED, QUALITY_CHECK
    }
}