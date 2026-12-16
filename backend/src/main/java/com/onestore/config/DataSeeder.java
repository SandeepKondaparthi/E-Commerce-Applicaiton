package com.onestore.config;

import com.onestore.entity.*;
import com.onestore.entity.enums.RoleName;
import com.onestore.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Set;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final CartRepository cartRepository;
    private final WishlistRepository wishlistRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        seedRoles();
        seedUsers();
        seedCategoriesAndProducts();
    }

    private void seedRoles() {
        if (roleRepository.count() > 0) return;
        roleRepository.save(Role.builder().name(RoleName.ROLE_CUSTOMER).build());
        roleRepository.save(Role.builder().name(RoleName.ROLE_ADMIN).build());
        log.info("Seeded roles: ROLE_CUSTOMER, ROLE_ADMIN");
    }

    private void seedUsers() {
        if (userRepository.count() > 0) return;

        Role customerRole = roleRepository.findByName(RoleName.ROLE_CUSTOMER).orElseThrow();
        Role adminRole = roleRepository.findByName(RoleName.ROLE_ADMIN).orElseThrow();

        User customer = User.builder()
                .name("Aarav Sharma")
                .email("customer@onestore.com")
                .password(passwordEncoder.encode("password123"))
                .phone("9876543210")
                .enabled(true)
                .roles(Set.of(customerRole))
                .build();
        customer = userRepository.save(customer);
        cartRepository.save(Cart.builder().user(customer).build());
        wishlistRepository.save(Wishlist.builder().user(customer).build());

        User admin = User.builder()
                .name("Admin User")
                .email("admin@onestore.com")
                .password(passwordEncoder.encode("admin123"))
                .phone("9999999999")
                .enabled(true)
                .roles(Set.of(adminRole, customerRole))
                .build();
        admin = userRepository.save(admin);
        cartRepository.save(Cart.builder().user(admin).build());
        wishlistRepository.save(Wishlist.builder().user(admin).build());

        log.info("Seeded users: customer@onestore.com / password123 , admin@onestore.com / admin123");
    }

    private void seedCategoriesAndProducts() {
        if (categoryRepository.count() > 0) return;

        Category electronics = categoryRepository.save(Category.builder()
                .name("Electronics").icon("devices").description("Up to 45% off").build());
        Category mobiles = categoryRepository.save(Category.builder()
                .name("Mobiles").icon("smartphone").description("5G & Accessories").build());
        Category fashion = categoryRepository.save(Category.builder()
                .name("Fashion").icon("checkroom").description("New Season").build());
        Category home = categoryRepository.save(Category.builder()
                .name("Home & Kitchen").icon("kitchen").description("Appliances & Decor").build());
        categoryRepository.save(Category.builder()
                .name("Beauty").icon("spa").description("Top Brands").build());
        Category sports = categoryRepository.save(Category.builder()
                .name("Sports").icon("sports_soccer").description("Gear & Fitness").build());

        log.info("Seeded categories");

        List<ProductSeed> seeds = List.of(
                new ProductSeed("boAt Nirvana 751 ANC Wireless Over-Ear Headphones",
                        "Active Noise Cancellation, 65 Hours Playback, ASAP Charge, Dual EQ Modes.",
                        "3999", "5499", 45, "boAt", electronics,
                        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
                        4.4, 2840),
                new ProductSeed("OnePlus Nord 4 5G (Obsidian Midnight, 256 GB)",
                        "Snapdragon 7+ Gen 3, 5500 mAh battery, 100W SUPERVOOC charging.",
                        "29999", "34999", 28, "OnePlus", mobiles,
                        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
                        4.6, 5120),
                new ProductSeed("Samsung 253L Frost Free Double Door Refrigerator",
                        "Digital Inverter Technology, Convertible Freezer, 3 Star Energy Rating.",
                        "24990", "31990", 12, "Samsung", home,
                        "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=400&h=400&fit=crop",
                        4.3, 1890),
                new ProductSeed("Nike Revolution 7 Running Shoes",
                        "Lightweight mesh upper, soft foam midsole, durable rubber outsole.",
                        "3495", "4995", 67, "Nike", sports,
                        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
                        4.2, 3560),
                new ProductSeed("Apple AirPods Pro (2nd Generation)",
                        "Active Noise Cancellation, Adaptive Audio, MagSafe Charging Case.",
                        "19900", "24900", 34, "Apple", electronics,
                        "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&h=400&fit=crop",
                        4.7, 8940),
                new ProductSeed("Levi's Men's 511 Slim Fit Jeans",
                        "Classic slim fit, stretch denim, mid-rise waist.",
                        "2499", "3999", 89, "Levi's", fashion,
                        "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop",
                        4.1, 2210),
                new ProductSeed("Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
                        "Industry-leading noise cancellation, 30-hour battery, multipoint connection.",
                        "26990", "34990", 18, "Sony", electronics,
                        "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop",
                        4.8, 4120),
                new ProductSeed("Instant Pot Duo 7-in-1 Electric Pressure Cooker",
                        "Pressure cook, slow cook, rice cooker, steamer, sauté, yogurt maker & warmer.",
                        "8999", "12999", 41, "Instant Pot", home,
                        "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop",
                        4.5, 6750)
        );

        for (ProductSeed s : seeds) {
            Product product = Product.builder()
                    .name(s.name)
                    .description(s.description)
                    .price(new BigDecimal(s.originalPrice))
                    .discountPrice(new BigDecimal(s.price))
                    .stock(s.stock)
                    .brand(s.brand)
                    .category(s.category)
                    .averageRating(s.rating)
                    .reviewCount(s.reviewCount)
                    .active(true)
                    .build();

            ProductImage image = ProductImage.builder()
                    .product(product)
                    .imageUrl(s.imageUrl)
                    .isPrimary(true)
                    .sortOrder(0)
                    .build();
            product.getImages().add(image);
            productRepository.save(product);
        }
        log.info("Seeded {} products", seeds.size());
    }

    private record ProductSeed(
            String name, String description, String price, String originalPrice,
            int stock, String brand, Category category, String imageUrl,
            double rating, int reviewCount
    ) {}
}
