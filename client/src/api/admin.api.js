import api from './axios';

export const getAdminStats = () => api.get('/admin/stats').then(res => res.data);
export const getAdminPrices = (params) => api.get('/admin/prices', { params }).then(res => res.data);
export const approvePrice = (id) => api.patch(`/admin/prices/${id}/approve`).then(res => res.data);
export const rejectPrice = (id) => api.patch(`/admin/prices/${id}/reject`).then(res => res.data);
export const getAdminUsers = (params) => api.get('/admin/users', { params }).then(res => res.data);
