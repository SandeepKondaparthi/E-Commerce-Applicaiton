import api from './api';

export const productService = {
  getAll: (params = {}) =>
    api.get('/products', {
      params: {
        page: params.page ?? 0,
        size: params.size ?? 12,
        sortBy: params.sortBy ?? 'id',
        sortDir: params.sortDir ?? 'asc',
      },
    }),

  getById: (id) => api.get(`/products/${id}`),

  getByCategory: (categoryId, params = {}) =>
    api.get(`/products/category/${categoryId}`, {
      params: { page: params.page ?? 0, size: params.size ?? 12 },
    }),

  search: (q, params = {}) =>
    api.get('/products/search', {
      params: {
        q,
        categoryId: params.categoryId,
        page: params.page ?? 0,
        size: params.size ?? 12,
      },
    }),
};

export const categoryService = {
  getAll: () => api.get('/categories'),
  getById: (id) => api.get(`/categories/${id}`),
};

export const adminProductService = {
  getAll: (params = {}) =>
    api.get('/admin/products', {
      params: { page: params.page ?? 0, size: params.size ?? 20 },
    }),
  create: (data) => api.post('/admin/products', data),
  update: (id, data) => api.put(`/admin/products/${id}`, data),
  remove: (id) => api.delete(`/admin/products/${id}`),
};

export const adminCategoryService = {
  getAll: () => api.get('/admin/categories'),
  create: (data) => api.post('/admin/categories', data),
  update: (id, data) => api.put(`/admin/categories/${id}`, data),
  remove: (id) => api.delete(`/admin/categories/${id}`),
};
