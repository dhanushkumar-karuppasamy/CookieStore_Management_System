package com.examly.springapp.configuration;

import com.examly.springapp.model.Role;
import com.examly.springapp.model.Role.RoleType;
import com.examly.springapp.repository.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Component
@Order(1) // Run first
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private RoleRepository roleRepository;

    @Override
    public void run(String... args) throws Exception {
        if (roleRepository.count() == 0) {
            createRoleIfNotExists(RoleType.ROLE_ADMIN, "System Administrator");
            createRoleIfNotExists(RoleType.ROLE_MANAGER, "Store Manager");
            createRoleIfNotExists(RoleType.ROLE_HEAD_BAKER, "Head Baker");
            createRoleIfNotExists(RoleType.ROLE_BAKER, "Baker");
            createRoleIfNotExists(RoleType.ROLE_INVENTORY_MANAGER, "Inventory Manager");
            createRoleIfNotExists(RoleType.ROLE_SALES_ASSOCIATE, "Sales Associate");
            createRoleIfNotExists(RoleType.ROLE_CUSTOMER, "Customer");
            createRoleIfNotExists(RoleType.ROLE_GUEST, "Guest");
            System.out.println("✅ Roles initialized successfully!");
        }
    }

    private void createRoleIfNotExists(RoleType roleType, String description) {
        if (roleRepository.findByName(roleType).isEmpty()) {
            Role role = new Role();
            role.setName(roleType);
            role.setDescription(description);
            roleRepository.save(role);
        }
    }
}