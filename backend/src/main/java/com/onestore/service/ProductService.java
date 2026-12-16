package com.onestore.service;

import com.onestore.dto.request.ProductRequest;
import com.onestore.dto.response.PageResponse;
import com.onestore.dto.response.ProductResponse;

public interface ProductService {
    PageResponse<ProductResponse> getAll(int page, int size, String sortBy, String sortDir);
    PageResponse<ProductResponse> getByCategory(Long categoryId, int page, int size);
    PageResponse<ProductResponse> search(String keyword, Long categoryId, int page, int size);
    ProductResponse getById(Long id);
    // Admin
    PageResponse<ProductResponse> getAllAdmin(int page, int size);
    ProductResponse create(ProductRequest request);
    ProductResponse update(Long id, ProductRequest request);
    void delete(Long id);
}
