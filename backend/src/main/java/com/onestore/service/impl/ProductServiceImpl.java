package com.onestore.service.impl;

import com.onestore.dto.request.ProductRequest;
import com.onestore.dto.response.PageResponse;
import com.onestore.dto.response.ProductResponse;
import com.onestore.entity.Category;
import com.onestore.entity.Product;
import com.onestore.entity.ProductImage;
import com.onestore.exception.BadRequestException;
import com.onestore.exception.ResourceNotFoundException;
import com.onestore.mapper.ProductMapper;
import com.onestore.repository.CategoryRepository;
import com.onestore.repository.ProductRepository;
import com.onestore.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    @Override
    public PageResponse<ProductResponse> getAll(int page, int size, String sortBy, String sortDir) {
        Sort sort = sortDir.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        return toPageResponse(productRepository.findByActiveTrue(pageable));
    }

    @Override
    public PageResponse<ProductResponse> getByCategory(Long categoryId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("name").ascending());
        return toPageResponse(productRepository.findByCategoryIdAndActiveTrue(categoryId, pageable));
    }

    @Override
    public PageResponse<ProductResponse> search(String keyword, Long categoryId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Product> productPage = categoryId != null
                ? productRepository.searchByCategory(keyword, categoryId, pageable)
                : productRepository.search(keyword, pageable);
        return toPageResponse(productPage);
    }

    @Override
    public ProductResponse getById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", id));
        if (!Boolean.TRUE.equals(product.getActive())) {
            throw new ResourceNotFoundException("Product", id);
        }
        return ProductMapper.toResponse(product);
    }

    @Override
    public PageResponse<ProductResponse> getAllAdmin(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
        return toPageResponse(productRepository.findAll(pageable));
    }

    @Override
    @Transactional
    public ProductResponse create(ProductRequest request) {
        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category", request.getCategoryId()));

        if (request.getDiscountPrice() != null
                && request.getDiscountPrice().compareTo(request.getPrice()) > 0) {
            throw new BadRequestException("Discount price cannot be greater than regular price");
        }

        Product product = Product.builder()
                .name(request.getName().trim())
                .description(request.getDescription())
                .price(request.getPrice())
                .discountPrice(request.getDiscountPrice())
                .stock(request.getStock())
                .brand(request.getBrand())
                .category(category)
                .active(request.getActive() != null ? request.getActive() : true)
                .averageRating(0.0)
                .reviewCount(0)
                .build();

        applyImages(product, request);
        return ProductMapper.toResponse(productRepository.save(product));
    }

    @Override
    @Transactional
    public ProductResponse update(Long id, ProductRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", id));

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category", request.getCategoryId()));

        if (request.getDiscountPrice() != null
                && request.getDiscountPrice().compareTo(request.getPrice()) > 0) {
            throw new BadRequestException("Discount price cannot be greater than regular price");
        }

        product.setName(request.getName().trim());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setDiscountPrice(request.getDiscountPrice());
        product.setStock(request.getStock());
        product.setBrand(request.getBrand());
        product.setCategory(category);
        if (request.getActive() != null) {
            product.setActive(request.getActive());
        }

        // Replace images if provided
        if (request.getImageUrl() != null || (request.getImageUrls() != null && !request.getImageUrls().isEmpty())) {
            product.getImages().clear();
            applyImages(product, request);
        }

        return ProductMapper.toResponse(productRepository.save(product));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product", id));
        product.setActive(false);
        productRepository.save(product);
    }

    private void applyImages(Product product, ProductRequest request) {
        List<String> urls = new ArrayList<>();
        if (request.getImageUrls() != null) {
            urls.addAll(request.getImageUrls());
        }
        if (request.getImageUrl() != null && !request.getImageUrl().isBlank()
                && !urls.contains(request.getImageUrl())) {
            urls.add(0, request.getImageUrl());
        }
        for (int i = 0; i < urls.size(); i++) {
            ProductImage img = ProductImage.builder()
                    .product(product)
                    .imageUrl(urls.get(i))
                    .isPrimary(i == 0)
                    .sortOrder(i)
                    .build();
            product.getImages().add(img);
        }
    }

    private PageResponse<ProductResponse> toPageResponse(Page<Product> page) {
        return PageResponse.<ProductResponse>builder()
                .content(page.getContent().stream()
                        .map(ProductMapper::toResponse)
                        .collect(Collectors.toList()))
                .page(page.getNumber())
                .size(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .last(page.isLast())
                .build();
    }
}
