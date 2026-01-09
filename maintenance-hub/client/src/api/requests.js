import api from './client';

export const requestsApi = {
  // Requests
  getAll: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.priority) params.append('priority', filters.priority);
    if (filters.category) params.append('category', filters.category);
    const queryString = params.toString();
    return api.get(`/requests${queryString ? `?${queryString}` : ''}`);
  },
  getById: (id) => api.get(`/requests/${id}`),
  create: (data) => api.post('/requests', data),
  update: (id, data) => api.patch(`/requests/${id}`, data),

  // Actions
  acknowledge: (id) => api.post(`/requests/${id}/acknowledge`),
  checkAmc: (id) => api.post(`/requests/${id}/check-amc`),
  startWork: (id) => api.post(`/requests/${id}/start-work`),
  completeWork: (id) => api.post(`/requests/${id}/complete-work`),
  verify: (id) => api.post(`/requests/${id}/verify`),
  processPayment: (id, data) => api.post(`/requests/${id}/process-payment`, data),

  // Quotes
  getQuotes: (requestId) => api.get(`/requests/${requestId}/quotes`),
  addQuote: (requestId, data) => api.post(`/requests/${requestId}/quotes`, data),
  selectQuote: (requestId, quoteId) => api.post(`/requests/${requestId}/quotes/${quoteId}/select`),

  // Approvals
  approve: (id, comments) => api.post(`/requests/${id}/approve`, { comments }),
  reject: (id, comments) => api.post(`/requests/${id}/reject`, { comments }),
  requestDiscount: (id, data) => api.post(`/requests/${id}/request-discount`, data),

  // Audit
  getAudit: (id) => api.get(`/requests/${id}/audit`),

  // Stats
  getStats: () => api.get('/requests/stats/dashboard'),

  // Vendors
  getVendors: (category) => {
    const params = category ? `?category=${category}` : '';
    return api.get(`/vendors${params}`);
  },
};

export default requestsApi;
