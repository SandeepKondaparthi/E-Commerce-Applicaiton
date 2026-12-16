package com.onestore.controller;

import com.onestore.dto.response.ApiResponse;
import com.onestore.dto.response.DashboardStatsResponse;
import com.onestore.entity.enums.OrderStatus;
import com.onestore.repository.OrderRepository;
import com.onestore.repository.ProductRepository;
import com.onestore.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;

@RestController
@RequestMapping("/api/admin/dashboard")
@RequiredArgsConstructor
public class AdminDashboardController {

    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final OrderRepository orderRepository;

    @GetMapping
    public ResponseEntity<ApiResponse<DashboardStatsResponse>> getStats() {
        long totalProducts = productRepository.count();
        long totalUsers = userRepository.count();
        long totalOrders = orderRepository.count();
        long pendingOrders = orderRepository.countByStatus(OrderStatus.PENDING)
                + orderRepository.countByStatus(OrderStatus.CONFIRMED)
                + orderRepository.countByStatus(OrderStatus.PROCESSING);
        long deliveredOrders = orderRepository.countByStatus(OrderStatus.DELIVERED);

        // Sum totalAmount of delivered + confirmed/shipped as "sales"
        BigDecimal totalSales = orderRepository.findAll().stream()
                .filter(o -> o.getStatus() != OrderStatus.CANCELLED)
                .map(o -> o.getTotalAmount() != null ? o.getTotalAmount() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        DashboardStatsResponse stats = DashboardStatsResponse.builder()
                .totalProducts(totalProducts)
                .totalUsers(totalUsers)
                .totalOrders(totalOrders)
                .totalSales(totalSales)
                .pendingOrders(pendingOrders)
                .deliveredOrders(deliveredOrders)
                .build();

        return ResponseEntity.ok(ApiResponse.ok(stats));
    }
}
