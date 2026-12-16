package com.onestore.dto.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class OrderResponse {
    private Long id;
    private String orderNumber;
    private String status;
    private BigDecimal totalAmount;
    private LocalDateTime orderedAt;
    private AddressResponse address;
    private List<OrderItemResponse> items;
    private String paymentMethod;
    private String paymentStatus;
    private String transactionRef;
}
