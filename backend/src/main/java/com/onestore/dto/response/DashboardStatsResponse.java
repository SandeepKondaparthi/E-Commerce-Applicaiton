package com.onestore.dto.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class DashboardStatsResponse {
    private long totalProducts;
    private long totalUsers;
    private long totalOrders;
    private BigDecimal totalSales;
    private long pendingOrders;
    private long deliveredOrders;
}
