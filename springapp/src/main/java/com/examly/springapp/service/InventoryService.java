package com.examly.springapp.service;

import com.examly.springapp.model.Inventory;
import com.examly.springapp.repository.InventoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class InventoryService {

    @Autowired
    private InventoryRepository inventoryRepository;

    public List<Inventory> getAllInventory() {
        return inventoryRepository.findAll();
    }

    public Inventory getInventoryById(Long id) {
        return inventoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Inventory item not found"));
    }

    @Transactional
    public Inventory addInventoryItem(Inventory inventory) {
        inventory.setLastRestocked(LocalDateTime.now());
        inventory.setUpdatedAt(LocalDateTime.now());
        return inventoryRepository.save(inventory);
    }

    @Transactional
    public Inventory updateInventoryItem(Long id, Inventory inventoryDetails) {
        Inventory inventory = getInventoryById(id);
        inventory.setIngredientName(inventoryDetails.getIngredientName());
        inventory.setQuantity(inventoryDetails.getQuantity());
        inventory.setUnit(inventoryDetails.getUnit());
        inventory.setMinimumStock(inventoryDetails.getMinimumStock());
        inventory.setReorderLevel(inventoryDetails.getReorderLevel());
        inventory.setSupplierName(inventoryDetails.getSupplierName());
        inventory.setSupplierContact(inventoryDetails.getSupplierContact());
        inventory.setUpdatedAt(LocalDateTime.now());
        return inventoryRepository.save(inventory);
    }

    @Transactional
    public void deleteInventoryItem(Long id) {
        inventoryRepository.deleteById(id);
    }

    public List<Inventory> getLowStockItems() {
        return inventoryRepository.findLowStockItems();
    }

    @Transactional
    public Inventory restockItem(Long id, Double quantity) {
        Inventory inventory = getInventoryById(id);
        inventory.setQuantity(inventory.getQuantity() + quantity);
        inventory.setLastRestocked(LocalDateTime.now());
        inventory.setUpdatedAt(LocalDateTime.now());
        return inventoryRepository.save(inventory);
    }
}