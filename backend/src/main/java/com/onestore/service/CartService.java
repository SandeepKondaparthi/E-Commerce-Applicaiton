package com.onestore.service;

import com.onestore.dto.request.CartItemRequest;
import com.onestore.dto.response.CartResponse;

public interface CartService {
    CartResponse getCart();
    CartResponse addItem(CartItemRequest request);
    CartResponse updateItem(Long itemId, Integer quantity);
    CartResponse removeItem(Long itemId);
    void clearCart();
}
