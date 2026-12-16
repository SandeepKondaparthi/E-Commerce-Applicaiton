package com.onestore.service;

import com.onestore.dto.request.CategoryRequest;
import com.onestore.dto.response.CategoryResponse;

import java.util.List;

public interface CategoryService {
    List<CategoryResponse> getAllActive();
    List<CategoryResponse> getAll(); // admin
    CategoryResponse getById(Long id);
    CategoryResponse create(CategoryRequest request);
    CategoryResponse update(Long id, CategoryRequest request);
    void delete(Long id);
}
