package com.onestore.mapper;

import com.onestore.dto.response.CategoryResponse;
import com.onestore.dto.response.ProductResponse;
import com.onestore.entity.Category;
import com.onestore.entity.Product;
import com.onestore.entity.ProductImage;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.stream.Collectors;

public final class ProductMapper {

    private ProductMapper() {}

    public static ProductResponse toResponse(Product product) {
        List<String> urls = product.getImages().stream()
                .map(ProductImage::getImageUrl)
                .collect(Collectors.toList());

        String primary = product.getImages().stream()
                .filter(ProductImage::getIsPrimary)
                .map(ProductImage::getImageUrl)
                .findFirst()
                .orElse(urls.isEmpty() ? null : urls.get(0));

        BigDecimal effective = product.getEffectivePrice();
        Integer discountPercent = null;
        if (product.getDiscountPrice() != null
                && product.getPrice().compareTo(BigDecimal.ZERO) > 0
                && product.getDiscountPrice().compareTo(product.getPrice()) < 0) {
            discountPercent = product.getPrice()
                    .subtract(product.getDiscountPrice())
                    .multiply(BigDecimal.valueOf(100))
                    .divide(product.getPrice(), 0, RoundingMode.HALF_UP)
                    .intValue();
        }

        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .discountPrice(product.getDiscountPrice())
                .effectivePrice(effective)
                .discountPercent(discountPercent)
                .stock(product.getStock())
                .brand(product.getBrand())
                .categoryId(product.getCategory() != null ? product.getCategory().getId() : null)
                .categoryName(product.getCategory() != null ? product.getCategory().getName() : null)
                .averageRating(product.getAverageRating())
                .reviewCount(product.getReviewCount())
                .active(product.getActive())
                .imageUrls(urls)
                .primaryImageUrl(primary)
                .build();
    }

    public static CategoryResponse toCategoryResponse(Category category) {
        return CategoryResponse.builder()
                .id(category.getId())
                .name(category.getName())
                .icon(category.getIcon())
                .description(category.getDescription())
                .active(category.getActive())
                .build();
    }
}
