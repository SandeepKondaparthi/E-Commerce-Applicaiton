import api from './api';

export const addressService = {
  getAll: () => api.get('/addresses'),
  create: (data) => api.post('/addresses', data),
  update: (id, data) => api.put(`/addresses/${id}`, data),
  remove: (id) => api.delete(`/addresses/${id}`),
};

export const orderService = {
  place: (data) => api.post('/orders', data),
  getMyOrders: (page = 0, size = 10) =>
    api.get('/orders', { params: { page, size } }),
  getById: (id) => api.get(`/orders/${id}`),
  cancel: (id) => api.patch(`/orders/${id}/cancel`),
};

export const adminOrderService = {
  getAll: (page = 0, size = 20) =>
    api.get('/admin/orders', { params: { page, size } }),
  updateStatus: (id, status) =>
    api.patch(`/admin/orders/${id}/status`, { status }),
};
