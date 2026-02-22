package com.examly.springapp.configuration;

import com.examly.springapp.model.*;
import com.examly.springapp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Component
@org.springframework.core.annotation.Order(2)
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private CookieRepository cookieRepository;

    @Autowired
    private InventoryRepository inventoryRepository;

    @Autowired
    private ProductionRepository productionRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() > 0) {
            System.out.println("Sample data already exists. Skipping seeding.");
            return;
        }

        System.out.println("Seeding sample data...");
        
        seedUsers();
        seedCookies();
        seedInventory();
        seedProduction();
        seedOrders();
        
        System.out.println("Sample data seeded successfully!");
    }

    private void seedUsers() {
        User admin = new User();
        admin.setEmail("admin@cookiestore.com");
        admin.setUsername("admin");
        admin.setPassword(passwordEncoder.encode("admin123"));
        admin.setFirstName("Admin");
        admin.setLastName("User");
        admin.setPhoneNumber("9876543210");
        Set<Role> adminRoles = new HashSet<>();
        adminRoles.add(roleRepository.findByName(Role.RoleType.ROLE_ADMIN).orElseThrow());
        admin.setRoles(adminRoles);
        userRepository.save(admin);

        User manager = new User();
        manager.setEmail("manager@cookiestore.com");
        manager.setUsername("manager");
        manager.setPassword(passwordEncoder.encode("manager123"));
        manager.setFirstName("Sarah");
        manager.setLastName("Johnson");
        manager.setPhoneNumber("9876543211");
        Set<Role> managerRoles = new HashSet<>();
        managerRoles.add(roleRepository.findByName(Role.RoleType.ROLE_MANAGER).orElseThrow());
        manager.setRoles(managerRoles);
        userRepository.save(manager);

        User headBaker = new User();
        headBaker.setEmail("headbaker@cookiestore.com");
        headBaker.setUsername("headbaker");
        headBaker.setPassword(passwordEncoder.encode("baker123"));
        headBaker.setFirstName("Michael");
        headBaker.setLastName("Williams");
        headBaker.setPhoneNumber("9876543212");
        Set<Role> headBakerRoles = new HashSet<>();
        headBakerRoles.add(roleRepository.findByName(Role.RoleType.ROLE_HEAD_BAKER).orElseThrow());
        headBaker.setRoles(headBakerRoles);
        userRepository.save(headBaker);

        User baker = new User();
        baker.setEmail("baker@cookiestore.com");
        baker.setUsername("baker");
        baker.setPassword(passwordEncoder.encode("baker123"));
        baker.setFirstName("Emily");
        baker.setLastName("Davis");
        baker.setPhoneNumber("9876543213");
        Set<Role> bakerRoles = new HashSet<>();
        bakerRoles.add(roleRepository.findByName(Role.RoleType.ROLE_BAKER).orElseThrow());
        baker.setRoles(bakerRoles);
        userRepository.save(baker);

        User inventoryManager = new User();
        inventoryManager.setEmail("inventory@cookiestore.com");
        inventoryManager.setUsername("inventory_manager");
        inventoryManager.setPassword(passwordEncoder.encode("inventory123"));
        inventoryManager.setFirstName("David");
        inventoryManager.setLastName("Brown");
        inventoryManager.setPhoneNumber("9876543214");
        Set<Role> inventoryRoles = new HashSet<>();
        inventoryRoles.add(roleRepository.findByName(Role.RoleType.ROLE_INVENTORY_MANAGER).orElseThrow());
        inventoryManager.setRoles(inventoryRoles);
        userRepository.save(inventoryManager);

        User salesAssociate = new User();
        salesAssociate.setEmail("sales@cookiestore.com");
        salesAssociate.setUsername("sales_associate");
        salesAssociate.setPassword(passwordEncoder.encode("sales123"));
        salesAssociate.setFirstName("Jessica");
        salesAssociate.setLastName("Martinez");
        salesAssociate.setPhoneNumber("9876543215");
        Set<Role> salesRoles = new HashSet<>();
        salesRoles.add(roleRepository.findByName(Role.RoleType.ROLE_SALES_ASSOCIATE).orElseThrow());
        salesAssociate.setRoles(salesRoles);
        userRepository.save(salesAssociate);

        User customer1 = new User();
        customer1.setEmail("customer1@gmail.com");
        customer1.setUsername("john_doe");
        customer1.setPassword(passwordEncoder.encode("customer123"));
        customer1.setFirstName("John");
        customer1.setLastName("Doe");
        customer1.setPhoneNumber("9876543216");
        Set<Role> customerRoles = new HashSet<>();
        customerRoles.add(roleRepository.findByName(Role.RoleType.ROLE_CUSTOMER).orElseThrow());
        customer1.setRoles(customerRoles);
        userRepository.save(customer1);

        User customer2 = new User();
        customer2.setEmail("customer2@gmail.com");
        customer2.setUsername("jane_smith");
        customer2.setPassword(passwordEncoder.encode("customer123"));
        customer2.setFirstName("Jane");
        customer2.setLastName("Smith");
        customer2.setPhoneNumber("9876543217");
        customer2.setRoles(customerRoles);
        userRepository.save(customer2);

        User customer3 = new User();
        customer3.setEmail("customer3@gmail.com");
        customer3.setUsername("robert_wilson");
        customer3.setPassword(passwordEncoder.encode("customer123"));
        customer3.setFirstName("Robert");
        customer3.setLastName("Wilson");
        customer3.setPhoneNumber("9876543218");
        customer3.setRoles(customerRoles);
        userRepository.save(customer3);

        System.out.println("✅ Users seeded successfully!");
    }

    private void seedCookies() {
        List<Cookie> cookies = new ArrayList<>();

        Cookie chocolateChip = new Cookie();
        chocolateChip.setCookieName("Classic Chocolate Chip");
        chocolateChip.setFlavor("Chocolate");
        chocolateChip.setPrice(45);
        chocolateChip.setQuantityAvailable(150);
        chocolateChip.setDescription("Traditional chocolate chip cookies made with premium chocolate chunks");
        chocolateChip.setImageUrl("https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400");
        chocolateChip.setCategory("Classic");
        cookies.add(chocolateChip);

        Cookie vanillaSugar = new Cookie();
        vanillaSugar.setCookieName("Vanilla Sugar Delight");
        vanillaSugar.setFlavor("Vanilla");
        vanillaSugar.setPrice(40);
        vanillaSugar.setQuantityAvailable(200);
        vanillaSugar.setDescription("Soft and sweet vanilla sugar cookies perfect for any occasion");
        vanillaSugar.setImageUrl("https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400");
        vanillaSugar.setCategory("Classic");
        cookies.add(vanillaSugar);

        Cookie oatmealRaisin = new Cookie();
        oatmealRaisin.setCookieName("Oatmeal Raisin Classic");
        oatmealRaisin.setFlavor("Oatmeal");
        oatmealRaisin.setPrice(42);
        oatmealRaisin.setQuantityAvailable(120);
        oatmealRaisin.setDescription("Hearty oatmeal cookies with sweet raisins and a hint of cinnamon");
        oatmealRaisin.setImageUrl("https://images.unsplash.com/photo-1590080876876-5c1d9f8db0e4?w=400");
        oatmealRaisin.setCategory("Classic");
        cookies.add(oatmealRaisin);

        Cookie peanutButter = new Cookie();
        peanutButter.setCookieName("Peanut Butter Paradise");
        peanutButter.setFlavor("Peanut Butter");
        peanutButter.setPrice(48);
        peanutButter.setQuantityAvailable(100);
        peanutButter.setDescription("Rich and creamy peanut butter cookies with a melt-in-mouth texture");
        peanutButter.setImageUrl("https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400");
        peanutButter.setCategory("Premium");
        cookies.add(peanutButter);

        Cookie doubleChocolate = new Cookie();
        doubleChocolate.setCookieName("Double Chocolate Fudge");
        doubleChocolate.setFlavor("Chocolate");
        doubleChocolate.setPrice(55);
        doubleChocolate.setQuantityAvailable(80);
        doubleChocolate.setDescription("Decadent double chocolate cookies for chocolate lovers");
        doubleChocolate.setImageUrl("https://images.unsplash.com/photo-1481391032119-d89fee407e44?w=400");
        doubleChocolate.setCategory("Premium");
        cookies.add(doubleChocolate);

        Cookie whiteMacadamia = new Cookie();
        whiteMacadamia.setCookieName("White Chocolate Macadamia");
        whiteMacadamia.setFlavor("White Chocolate");
        whiteMacadamia.setPrice(60);
        whiteMacadamia.setQuantityAvailable(70);
        whiteMacadamia.setDescription("Luxurious white chocolate with crunchy macadamia nuts");
        whiteMacadamia.setImageUrl("https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400");
        whiteMacadamia.setCategory("Premium");
        cookies.add(whiteMacadamia);

        Cookie strawberry = new Cookie();
        strawberry.setCookieName("Strawberry Delight");
        strawberry.setFlavor("Strawberry");
        strawberry.setPrice(50);
        strawberry.setQuantityAvailable(90);
        strawberry.setDescription("Sweet strawberry flavored cookies with real strawberry pieces");
        strawberry.setImageUrl("https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400");
        strawberry.setCategory("Seasonal");
        cookies.add(strawberry);

        Cookie butter = new Cookie();
        butter.setCookieName("Classic Butter Cookies");
        butter.setFlavor("Butter");
        butter.setPrice(38);
        butter.setQuantityAvailable(180);
        butter.setDescription("Traditional butter cookies with a rich, buttery flavor");
        butter.setImageUrl("https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=400");
        butter.setCategory("Classic");
        cookies.add(butter);

        Cookie gingerbread = new Cookie();
        gingerbread.setCookieName("Spiced Gingerbread");
        gingerbread.setFlavor("Gingerbread");
        gingerbread.setPrice(52);
        gingerbread.setQuantityAvailable(60);
        gingerbread.setDescription("Festive gingerbread cookies with warm spices");
        gingerbread.setImageUrl("https://images.unsplash.com/photo-1481391032119-d89fee407e44?w=400");
        gingerbread.setCategory("Seasonal");
        cookies.add(gingerbread);

        Cookie snickerdoodle = new Cookie();
        snickerdoodle.setCookieName("Cinnamon Snickerdoodle");
        snickerdoodle.setFlavor("Cinnamon");
        snickerdoodle.setPrice(46);
        snickerdoodle.setQuantityAvailable(110);
        snickerdoodle.setDescription("Soft cookies rolled in cinnamon sugar");
        snickerdoodle.setImageUrl("https://images.unsplash.com/photo-1590080876876-5c1d9f8db0e4?w=400");
        snickerdoodle.setCategory("Premium");
        cookies.add(snickerdoodle);

        cookieRepository.saveAll(cookies);
        System.out.println("✅ Cookies seeded successfully!");
    }

    private void seedInventory() {
        List<Inventory> inventoryItems = new ArrayList<>();

        Inventory flour = new Inventory();
        flour.setIngredientName("All-Purpose Flour");
        flour.setQuantity(500.0);
        flour.setUnit("kg");
        flour.setMinimumStock(100.0);
        flour.setReorderLevel(150.0);
        flour.setSupplierName("Aashirvaad Suppliers");
        flour.setSupplierContact("9876500001");
        flour.setLastRestocked(LocalDateTime.now().minusDays(5));
        inventoryItems.add(flour);

        Inventory sugar = new Inventory();
        sugar.setIngredientName("White Sugar");
        sugar.setQuantity(400.0);
        sugar.setUnit("kg");
        sugar.setMinimumStock(80.0);
        sugar.setReorderLevel(120.0);
        sugar.setSupplierName("Sugar Mills India");
        sugar.setSupplierContact("9876500002");
        sugar.setLastRestocked(LocalDateTime.now().minusDays(3));
        inventoryItems.add(sugar);

        Inventory butter = new Inventory();
        butter.setIngredientName("Unsalted Butter");
        butter.setQuantity(200.0);
        butter.setUnit("kg");
        butter.setMinimumStock(50.0);
        butter.setReorderLevel(80.0);
        butter.setSupplierName("Amul Dairy");
        butter.setSupplierContact("9876500003");
        butter.setLastRestocked(LocalDateTime.now().minusDays(2));
        inventoryItems.add(butter);

        Inventory chocolateChips = new Inventory();
        chocolateChips.setIngredientName("Dark Chocolate Chips");
        chocolateChips.setQuantity(150.0);
        chocolateChips.setUnit("kg");
        chocolateChips.setMinimumStock(30.0);
        chocolateChips.setReorderLevel(50.0);
        chocolateChips.setSupplierName("Cadbury Wholesale");
        chocolateChips.setSupplierContact("9876500004");
        chocolateChips.setLastRestocked(LocalDateTime.now().minusDays(7));
        inventoryItems.add(chocolateChips);

        Inventory eggs = new Inventory();
        eggs.setIngredientName("Fresh Eggs");
        eggs.setQuantity(500.0);
        eggs.setUnit("pieces");
        eggs.setMinimumStock(100.0);
        eggs.setReorderLevel(200.0);
        eggs.setSupplierName("Farm Fresh Eggs Co.");
        eggs.setSupplierContact("9876500005");
        eggs.setLastRestocked(LocalDateTime.now().minusDays(1));
        inventoryItems.add(eggs);

        Inventory vanilla = new Inventory();
        vanilla.setIngredientName("Pure Vanilla Extract");
        vanilla.setQuantity(20.0);
        vanilla.setUnit("L");
        vanilla.setMinimumStock(5.0);
        vanilla.setReorderLevel(10.0);
        vanilla.setSupplierName("Essence Suppliers Ltd.");
        vanilla.setSupplierContact("9876500006");
        vanilla.setLastRestocked(LocalDateTime.now().minusDays(10));
        inventoryItems.add(vanilla);

        Inventory bakingPowder = new Inventory();
        bakingPowder.setIngredientName("Baking Powder");
        bakingPowder.setQuantity(50.0);
        bakingPowder.setUnit("kg");
        bakingPowder.setMinimumStock(10.0);
        bakingPowder.setReorderLevel(20.0);
        bakingPowder.setSupplierName("Baker's Choice");
        bakingPowder.setSupplierContact("9876500007");
        bakingPowder.setLastRestocked(LocalDateTime.now().minusDays(15));
        inventoryItems.add(bakingPowder);

        Inventory oats = new Inventory();
        oats.setIngredientName("Rolled Oats");
        oats.setQuantity(100.0);
        oats.setUnit("kg");
        oats.setMinimumStock(20.0);
        oats.setReorderLevel(40.0);
        oats.setSupplierName("Quaker Oats Distributor");
        oats.setSupplierContact("9876500008");
        oats.setLastRestocked(LocalDateTime.now().minusDays(8));
        inventoryItems.add(oats);

        Inventory peanutButter = new Inventory();
        peanutButter.setIngredientName("Creamy Peanut Butter");
        peanutButter.setQuantity(80.0);
        peanutButter.setUnit("kg");
        peanutButter.setMinimumStock(15.0);
        peanutButter.setReorderLevel(30.0);
        peanutButter.setSupplierName("Nutty Delights");
        peanutButter.setSupplierContact("9876500009");
        peanutButter.setLastRestocked(LocalDateTime.now().minusDays(6));
        inventoryItems.add(peanutButter);

        Inventory cinnamon = new Inventory();
        cinnamon.setIngredientName("Ground Cinnamon");
        cinnamon.setQuantity(25.0);
        cinnamon.setUnit("kg");
        cinnamon.setMinimumStock(5.0);
        cinnamon.setReorderLevel(10.0);
        cinnamon.setSupplierName("Spice Merchants");
        cinnamon.setSupplierContact("9876500010");
        cinnamon.setLastRestocked(LocalDateTime.now().minusDays(12));
        inventoryItems.add(cinnamon);

        inventoryRepository.saveAll(inventoryItems);
        System.out.println("✅ Inventory seeded successfully!");
    }

    private void seedProduction() {
        List<Production> productions = new ArrayList<>();
        
        User baker = userRepository.findByEmail("baker@cookiestore.com").orElseThrow();
        User headBaker = userRepository.findByEmail("headbaker@cookiestore.com").orElseThrow();
        
        List<Cookie> cookies = cookieRepository.findAll();

        Production scheduled = new Production();
        scheduled.setCookie(cookies.get(0));
        scheduled.setBaker(baker);
        scheduled.setBatchSize(100);
        scheduled.setStatus(Production.ProductionStatus.SCHEDULED);
        scheduled.setScheduledTime(LocalDateTime.now().plusHours(2));
        scheduled.setQualityNotes("Regular batch for restocking");
        productions.add(scheduled);

        Production inProgress = new Production();
        inProgress.setCookie(cookies.get(1));
        inProgress.setBaker(headBaker);
        inProgress.setBatchSize(150);
        inProgress.setStatus(Production.ProductionStatus.IN_PROGRESS);
        inProgress.setScheduledTime(LocalDateTime.now().minusHours(1));
        inProgress.setStartTime(LocalDateTime.now().minusMinutes(45));
        inProgress.setQualityNotes("Premium batch with extra vanilla");
        productions.add(inProgress);

        Production completed = new Production();
        completed.setCookie(cookies.get(2));
        completed.setBaker(baker);
        completed.setBatchSize(120);
        completed.setStatus(Production.ProductionStatus.COMPLETED);
        completed.setScheduledTime(LocalDateTime.now().minusHours(5));
        completed.setStartTime(LocalDateTime.now().minusHours(4));
        completed.setCompletionTime(LocalDateTime.now().minusHours(2));
        completed.setQualityNotes("Excellent quality, all standards met");
        productions.add(completed);

        Production qualityCheck = new Production();
        qualityCheck.setCookie(cookies.get(3));
        qualityCheck.setBaker(headBaker);
        qualityCheck.setBatchSize(80);
        qualityCheck.setStatus(Production.ProductionStatus.QUALITY_CHECK);
        qualityCheck.setScheduledTime(LocalDateTime.now().minusHours(3));
        qualityCheck.setStartTime(LocalDateTime.now().minusHours(2));
        qualityCheck.setQualityNotes("Awaiting final quality approval");
        productions.add(qualityCheck);

        Production scheduled2 = new Production();
        scheduled2.setCookie(cookies.get(4));
        scheduled2.setBaker(baker);
        scheduled2.setBatchSize(90);
        scheduled2.setStatus(Production.ProductionStatus.SCHEDULED);
        scheduled2.setScheduledTime(LocalDateTime.now().plusHours(4));
        scheduled2.setQualityNotes("Double chocolate batch for weekend rush");
        productions.add(scheduled2);

        productionRepository.saveAll(productions);
        System.out.println("✅ Production batches seeded successfully!");
    }

    private void seedOrders() {
        User customer1 = userRepository.findByEmail("customer1@gmail.com").orElseThrow();
        User customer2 = userRepository.findByEmail("customer2@gmail.com").orElseThrow();
        User customer3 = userRepository.findByEmail("customer3@gmail.com").orElseThrow();
        
        List<Cookie> cookies = cookieRepository.findAll();
    
        // Order 1 - Delivered
        com.examly.springapp.model.Order order1 = new com.examly.springapp.model.Order();
        order1.setUser(customer1);
        order1.setStatus(com.examly.springapp.model.Order.OrderStatus.DELIVERED);
        order1.setPaymentStatus(com.examly.springapp.model.Order.PaymentStatus.PAID);
        order1.setDeliveryAddress("123 Main Street, Mumbai, Maharashtra - 400001");
        order1.setContactNumber("9876543216");
        order1.setOrderDate(LocalDateTime.now().minusDays(5));
        
        OrderItem item1 = new OrderItem();
        item1.setOrder(order1);
        item1.setCookie(cookies.get(0));
        item1.setQuantity(12);
        item1.setPrice(Double.valueOf(cookies.get(0).getPrice()));
        item1.setSubtotal(cookies.get(0).getPrice() * 12);
        
        OrderItem item2 = new OrderItem();
        item2.setOrder(order1);
        item2.setCookie(cookies.get(1));
        item2.setQuantity(6);
        item2.setPrice(Double.valueOf(cookies.get(1).getPrice()));
        item2.setSubtotal(cookies.get(1).getPrice() * 6);
        
        List<OrderItem> orderItems1 = new ArrayList<>();
        orderItems1.add(item1);
        orderItems1.add(item2);
        order1.setOrderItems(orderItems1);
        order1.setTotalAmount((double) (item1.getSubtotal() + item2.getSubtotal()));
        orderRepository.save(order1);
    
        // Order 2 - In Production
        com.examly.springapp.model.Order order2 = new com.examly.springapp.model.Order();
        order2.setUser(customer2);
        order2.setStatus(com.examly.springapp.model.Order.OrderStatus.IN_PRODUCTION);
        order2.setPaymentStatus(com.examly.springapp.model.Order.PaymentStatus.PAID);
        order2.setDeliveryAddress("456 Park Avenue, Delhi - 110001");
        order2.setContactNumber("9876543217");
        order2.setSpecialInstructions("Please pack separately");
        order2.setOrderDate(LocalDateTime.now().minusDays(1));
        
        OrderItem item3 = new OrderItem();
        item3.setOrder(order2);
        item3.setCookie(cookies.get(2));
        item3.setQuantity(24);
        item3.setPrice(Double.valueOf(cookies.get(2).getPrice()));
        item3.setSubtotal(cookies.get(2).getPrice() * 24);
        
        List<OrderItem> orderItems2 = new ArrayList<>();
        orderItems2.add(item3);
        order2.setOrderItems(orderItems2);
        order2.setTotalAmount((double) item3.getSubtotal());
        orderRepository.save(order2);
    
        // Order 3 - Pending
        com.examly.springapp.model.Order order3 = new com.examly.springapp.model.Order();
        order3.setUser(customer3);
        order3.setStatus(com.examly.springapp.model.Order.OrderStatus.PENDING);
        order3.setPaymentStatus(com.examly.springapp.model.Order.PaymentStatus.PENDING);
        order3.setDeliveryAddress("789 Garden Road, Bangalore - 560001");
        order3.setContactNumber("9876543218");
        order3.setOrderDate(LocalDateTime.now().minusHours(2));
        
        OrderItem item4 = new OrderItem();
        item4.setOrder(order3);
        item4.setCookie(cookies.get(4));
        item4.setQuantity(18);
        item4.setPrice(Double.valueOf(cookies.get(4).getPrice()));
        item4.setSubtotal(cookies.get(4).getPrice() * 18);
        
        OrderItem item5 = new OrderItem();
        item5.setOrder(order3);
        item5.setCookie(cookies.get(5));
        item5.setQuantity(12);
        item5.setPrice(Double.valueOf(cookies.get(5).getPrice()));
        item5.setSubtotal(cookies.get(5).getPrice() * 12);
        
        List<OrderItem> orderItems3 = new ArrayList<>();
        orderItems3.add(item4);
        orderItems3.add(item5);
        order3.setOrderItems(orderItems3);
        order3.setTotalAmount((double) (item4.getSubtotal() + item5.getSubtotal()));
        orderRepository.save(order3);
    
        // Order 4 - Confirmed
        com.examly.springapp.model.Order order4 = new com.examly.springapp.model.Order();
        order4.setUser(customer1);
        order4.setStatus(com.examly.springapp.model.Order.OrderStatus.CONFIRMED);
        order4.setPaymentStatus(com.examly.springapp.model.Order.PaymentStatus.PAID);
        order4.setDeliveryAddress("123 Main Street, Mumbai, Maharashtra - 400001");
        order4.setContactNumber("9876543216");
        order4.setSpecialInstructions("Birthday party order - please add birthday message");
        order4.setOrderDate(LocalDateTime.now().minusHours(6));
        order4.setDeliveryDate(LocalDateTime.now().plusDays(2));
        
        OrderItem item6 = new OrderItem();
        item6.setOrder(order4);
        item6.setCookie(cookies.get(3));
        item6.setQuantity(36);
        item6.setPrice(Double.valueOf(cookies.get(3).getPrice()));
        item6.setSubtotal(cookies.get(3).getPrice() * 36);
        
        List<OrderItem> orderItems4 = new ArrayList<>();
        orderItems4.add(item6);
        order4.setOrderItems(orderItems4);
        order4.setTotalAmount((double) item6.getSubtotal());
        orderRepository.save(order4);
    
        // Order 5 - Ready
        com.examly.springapp.model.Order order5 = new com.examly.springapp.model.Order();
        order5.setUser(customer2);
        order5.setStatus(com.examly.springapp.model.Order.OrderStatus.READY);
        order5.setPaymentStatus(com.examly.springapp.model.Order.PaymentStatus.PAID);
        order5.setDeliveryAddress("456 Park Avenue, Delhi - 110001");
        order5.setContactNumber("9876543217");
        order5.setOrderDate(LocalDateTime.now().minusHours(12));
        
        OrderItem item7 = new OrderItem();
        item7.setOrder(order5);
        item7.setCookie(cookies.get(6));
        item7.setQuantity(15);
        item7.setPrice(Double.valueOf(cookies.get(6).getPrice()));
        item7.setSubtotal(cookies.get(6).getPrice() * 15);
        
        OrderItem item8 = new OrderItem();
        item8.setOrder(order5);
        item8.setCookie(cookies.get(7));
        item8.setQuantity(10);
        item8.setPrice(Double.valueOf(cookies.get(7).getPrice()));
        item8.setSubtotal(cookies.get(7).getPrice() * 10);
        
        List<OrderItem> orderItems5 = new ArrayList<>();
        orderItems5.add(item7);
        orderItems5.add(item8);
        order5.setOrderItems(orderItems5);
        order5.setTotalAmount((double) (item7.getSubtotal() + item8.getSubtotal()));
        orderRepository.save(order5);
    
        System.out.println("✅ Orders seeded successfully!");
    }
}