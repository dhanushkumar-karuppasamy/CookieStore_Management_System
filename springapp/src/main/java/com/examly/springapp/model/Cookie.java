package com.examly.springapp.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonFormat;

import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "cookies")
public class Cookie {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, length = 100)
    private String cookieName;
    
    @Column(nullable = false, length = 50)
    private String flavor;
    
    @Column(nullable = false)
    private Integer price;
    
    @Column(nullable = false)
    private Integer quantityAvailable;
    
    @Column(length = 1000)
    private String description;
    
    @Column(length = 500)
    private String imageUrl;
    
    @Column(length = 50)
    private String category; // e.g., Classic, Premium, Seasonal, Sugar-Free, Gluten-Free
    
    @Column(nullable = false)
    private Boolean isAvailable = true;
    
    // Nutritional Information
    private Integer calories;
    private Double protein; // in grams
    private Double carbohydrates; // in grams
    private Double fat; // in grams
    private Double sugar; // in grams
    private Double fiber; // in grams
    
    // Allergen Information
    @Column(length = 500)
    private String allergens; // e.g., "Milk, Eggs, Wheat, Nuts"
    
    @Column(nullable = false)
    private Boolean containsNuts = false;
    
    @Column(nullable = false)
    private Boolean glutenFree = false;
    
    @Column(nullable = false)
    private Boolean dairyFree = false;
    
    @Column(nullable = false)
    private Boolean vegan = false;
    
    @Column(nullable = false)
    private Boolean sugarFree = false;
    
    // Production Information
    @Column(length = 50)
    private String bakingTime; // e.g., "12-15 minutes"
    
    private Integer shelfLife; // in days
    
    @Column(length = 100)
    private String storageInstructions;
    
    // Pricing & Discounts
    private Integer originalPrice;
    
    private Integer discountPercentage;
    
    @Column(nullable = false)
    private Boolean onSale = false;
    
    // Recipe Reference
    private Long recipeId; // Reference to Recipe entity (if you create one)
    
    // Ratings & Reviews
    private Double averageRating = 0.0;
    
    private Integer totalReviews = 0;
    
    // Inventory Alerts
    private Integer minimumStockLevel = 10;
    
    private Integer reorderLevel = 20;
    
    // Product Status
    @Enumerated(EnumType.STRING)
    private ProductStatus status = ProductStatus.ACTIVE;
    
    // Weight & Size
    private String weight; // e.g., "50g per cookie"
    
    private String size; // e.g., "Medium", "Large"
    
    // Special Features
    @Column(nullable = false)
    private Boolean featured = false; // For homepage display
    
    @Column(nullable = false)
    private Boolean newArrival = false;
    
    @Column(nullable = false)
    private Boolean bestSeller = false;
    
    // SEO & Marketing
    @Column(length = 200)
    private String metaTitle;
    
    @Column(length = 500)
    private String metaDescription;
    
    @Column(length = 200)
    private String tags; // e.g., "chocolate,crispy,holiday"
    
    // Timestamps
    @Column(nullable = false, updatable = false)
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createdAt = LocalDateTime.now();
    
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime updatedAt = LocalDateTime.now();
    
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime lastRestockedAt;
    
    // Audit Information
    @Column(length = 100)
    private String createdBy = "dhanushkumar-karuppasamy";
    
    @Column(length = 100)
    private String updatedBy;
    
    // Product Status Enum
    public enum ProductStatus {
        ACTIVE,
        INACTIVE,
        DISCONTINUED,
        OUT_OF_STOCK,
        COMING_SOON
    }
    
    // Business Logic Methods
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (createdBy == null) {
            createdBy = "dhanushkumar-karuppasamy";
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    // Calculate discounted price
    public Integer getDiscountedPrice() {
        if (onSale && discountPercentage != null && discountPercentage > 0) {
            return price - (price * discountPercentage / 100);
        }
        return price;
    }
    
    // Check if stock is low
    public Boolean isLowStock() {
        return quantityAvailable != null && quantityAvailable <= minimumStockLevel;
    }
    
    // Check if reorder needed
    public Boolean needsReorder() {
        return quantityAvailable != null && quantityAvailable <= reorderLevel;
    }
    
    // Check if out of stock
    public Boolean isOutOfStock() {
        return quantityAvailable == null || quantityAvailable <= 0;
    }
    
    // Update stock quantity
    public void updateStock(Integer quantity) {
        this.quantityAvailable = quantity;
        this.lastRestockedAt = LocalDateTime.now();
        if (quantity > 0 && this.status == ProductStatus.OUT_OF_STOCK) {
            this.status = ProductStatus.ACTIVE;
        } else if (quantity <= 0) {
            this.status = ProductStatus.OUT_OF_STOCK;
        }
    }
    
    // Add stock
    public void addStock(Integer quantity) {
        if (this.quantityAvailable == null) {
            this.quantityAvailable = 0;
        }
        this.quantityAvailable += quantity;
        this.lastRestockedAt = LocalDateTime.now();
        if (this.status == ProductStatus.OUT_OF_STOCK) {
            this.status = ProductStatus.ACTIVE;
        }
    }
    
    // Reduce stock
    public void reduceStock(Integer quantity) {
        if (this.quantityAvailable == null) {
            this.quantityAvailable = 0;
        }
        this.quantityAvailable -= quantity;
        if (this.quantityAvailable <= 0) {
            this.quantityAvailable = 0;
            this.status = ProductStatus.OUT_OF_STOCK;
        }
    }
    
    // Update rating
    public void updateRating(Double newRating) {
        if (this.averageRating == null) {
            this.averageRating = 0.0;
        }
        if (this.totalReviews == null) {
            this.totalReviews = 0;
        }
        
        Double totalRating = this.averageRating * this.totalReviews;
        this.totalReviews++;
        this.averageRating = (totalRating + newRating) / this.totalReviews;
    }
    
    // Get allergen list
    public String[] getAllergenList() {
        if (allergens != null && !allergens.isEmpty()) {
            return allergens.split(",");
        }
        return new String[0];
    }
    
    // Check if cookie has specific allergen
    public Boolean hasAllergen(String allergen) {
        if (allergens == null || allergens.isEmpty()) {
            return false;
        }
        return allergens.toLowerCase().contains(allergen.toLowerCase());
    }
    
    // Get dietary tags
    public String getDietaryInfo() {
        StringBuilder info = new StringBuilder();
        if (glutenFree) info.append("Gluten-Free, ");
        if (dairyFree) info.append("Dairy-Free, ");
        if (vegan) info.append("Vegan, ");
        if (sugarFree) info.append("Sugar-Free, ");
        if (!containsNuts) info.append("Nut-Free, ");
        
        String result = info.toString();
        return result.isEmpty() ? "Regular" : result.substring(0, result.length() - 2);
    }
    
    // Check if cookie is healthy option
    public Boolean isHealthyOption() {
        return (glutenFree || dairyFree || vegan || sugarFree) && 
               calories != null && calories < 150;
    }
    
    // Get product badge
    public String getProductBadge() {
        if (newArrival) return "NEW";
        if (bestSeller) return "BEST SELLER";
        if (featured) return "FEATURED";
        if (onSale) return "SALE";
        return null;
    }
    
    // Calculate total nutritional value
    public Double getTotalNutritionalValue() {
        double total = 0.0;
        if (protein != null) total += protein;
        if (carbohydrates != null) total += carbohydrates;
        if (fat != null) total += fat;
        if (fiber != null) total += fiber;
        return total;
    }
    
    // Format display name
    public String getDisplayName() {
        if (category != null) {
            return category + " - " + cookieName + " (" + flavor + ")";
        }
        return cookieName + " (" + flavor + ")";
    }
    
    // Get stock status message
    public String getStockStatusMessage() {
        if (isOutOfStock()) {
            return "Out of Stock";
        } else if (isLowStock()) {
            return "Low Stock - Only " + quantityAvailable + " left!";
        } else if (needsReorder()) {
            return "Reorder Soon";
        } else {
            return "In Stock";
        }
    }
    
    // Check if cookie can be ordered
    public Boolean canBeOrdered() {
        return isAvailable && 
               status == ProductStatus.ACTIVE && 
               !isOutOfStock() && 
               quantityAvailable > 0;
    }
}