package com.examly.springapp.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "roles")
public class Role {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, unique = true)
    private RoleType name;
    
    private String description;
    
    public enum RoleType {
        ROLE_ADMIN,
        ROLE_MANAGER,
        ROLE_HEAD_BAKER,
        ROLE_BAKER,
        ROLE_INVENTORY_MANAGER,
        ROLE_SALES_ASSOCIATE,
        ROLE_CUSTOMER,
        ROLE_GUEST
    }
}