package com.onestore.service;

import com.onestore.dto.request.OrderRequest;
import com.onestore.dto.response.OrderResponse;
import com.onestore.dto.response.PageResponse;
import com.onestore.entity.enums.OrderStatus;

public interface OrderService {
    OrderResponse placeOrder(OrderRequest request);
    PageResponse<OrderResponse> getMyOrders(int page, int size);
    OrderResponse getOrderById(Long orderId);
    OrderResponse cancelOrder(Long orderId);
    // Admin
    PageResponse<OrderResponse> getAllOrders(int page, int size);
    OrderResponse updateStatus(Long orderId, OrderStatus status);
}
