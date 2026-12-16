package com.onestore.controller;

import com.onestore.dto.response.ApiResponse;
import com.onestore.dto.response.WishlistItemResponse;
import com.onestore.service.WishlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@RequiredArgsConstructor
public class WishlistController {

    private final WishlistService wishlistService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<WishlistItemResponse>>> getWishlist() {
        return ResponseEntity.ok(ApiResponse.ok(wishlistService.getWishlist()));
    }

    @PostMapping("/items/{productId}")
    public ResponseEntity<ApiResponse<List<WishlistItemResponse>>> addItem(@PathVariable Long productId) {
        return ResponseEntity.ok(ApiResponse.ok("Added to wishlist", wishlistService.addItem(productId)));
    }

    @DeleteMapping("/items/{productId}")
    public ResponseEntity<ApiResponse<List<WishlistItemResponse>>> removeItem(@PathVariable Long productId) {
        return ResponseEntity.ok(ApiResponse.ok("Removed from wishlist", wishlistService.removeItem(productId)));
    }
}
