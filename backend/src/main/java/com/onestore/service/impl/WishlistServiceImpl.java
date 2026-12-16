package com.onestore.service.impl;

import com.onestore.dto.response.WishlistItemResponse;
import com.onestore.entity.*;
import com.onestore.exception.BadRequestException;
import com.onestore.exception.ResourceNotFoundException;
import com.onestore.repository.ProductRepository;
import com.onestore.repository.WishlistItemRepository;
import com.onestore.repository.WishlistRepository;
import com.onestore.security.UserPrincipal;
import com.onestore.service.WishlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WishlistServiceImpl implements WishlistService {

    private final WishlistRepository wishlistRepository;
    private final WishlistItemRepository wishlistItemRepository;
    private final ProductRepository productRepository;

    @Override
    @Transactional(readOnly = true)
    public List<WishlistItemResponse> getWishlist() {
        return getOrCreateWishlist().getItems().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<WishlistItemResponse> addItem(Long productId) {
        Wishlist wishlist = getOrCreateWishlist();
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", productId));

        if (!Boolean.TRUE.equals(product.getActive())) {
            throw new BadRequestException("Product is not available");
        }

        boolean exists = wishlistItemRepository
                .findByWishlistIdAndProductId(wishlist.getId(), productId)
                .isPresent();
        if (exists) {
            throw new BadRequestException("Product is already in wishlist");
        }

        WishlistItem item = WishlistItem.builder()
                .wishlist(wishlist)
                .product(product)
                .build();
        wishlist.getItems().add(item);
        wishlistItemRepository.save(item);

        return getWishlist();
    }

    @Override
    @Transactional
    public List<WishlistItemResponse> removeItem(Long productId) {
        Wishlist wishlist = getOrCreateWishlist();
        wishlistItemRepository.deleteByWishlistIdAndProductId(wishlist.getId(), productId);
        // Refresh
        wishlist.getItems().removeIf(i -> i.getProduct().getId().equals(productId));
        return getWishlist();
    }

    private Wishlist getOrCreateWishlist() {
        Long userId = currentUserId();
        return wishlistRepository.findByUserId(userId).orElseGet(() -> {
            User user = new User();
            user.setId(userId);
            return wishlistRepository.save(Wishlist.builder().user(user).build());
        });
    }

    private Long currentUserId() {
        UserPrincipal principal = (UserPrincipal) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();
        return principal.getId();
    }

    private WishlistItemResponse toResponse(WishlistItem item) {
        Product p = item.getProduct();
        BigDecimal effective = p.getEffectivePrice();
        Integer discountPercent = null;
        if (p.getDiscountPrice() != null && p.getPrice().compareTo(BigDecimal.ZERO) > 0
                && p.getDiscountPrice().compareTo(p.getPrice()) < 0) {
            discountPercent = p.getPrice().subtract(p.getDiscountPrice())
                    .multiply(BigDecimal.valueOf(100))
                    .divide(p.getPrice(), 0, RoundingMode.HALF_UP)
                    .intValue();
        }
        return WishlistItemResponse.builder()
                .id(item.getId())
                .productId(p.getId())
                .productName(p.getName())
                .productImage(p.getImages().stream()
                        .filter(ProductImage::getIsPrimary)
                        .map(ProductImage::getImageUrl)
                        .findFirst()
                        .orElse(null))
                .price(effective)
                .originalPrice(p.getPrice())
                .discountPercent(discountPercent)
                .rating(p.getAverageRating())
                .stock(p.getStock())
                .addedAt(item.getAddedAt())
                .build();
    }
}
