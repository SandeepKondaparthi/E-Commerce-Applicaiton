package com.onestore.service;

import com.onestore.dto.response.WishlistItemResponse;

import java.util.List;

public interface WishlistService {
    List<WishlistItemResponse> getWishlist();
    List<WishlistItemResponse> addItem(Long productId);
    List<WishlistItemResponse> removeItem(Long productId);
}
