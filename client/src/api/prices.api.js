import api from './axios';

export const submitPrice = (data) => api.post('/prices', data).then(res => res.data);
export const getProductPrices = (productId, params) => api.get(`/prices/product/${productId}`, { params }).then(res => res.data);
export const comparePrices = (productId, params) => api.get(`/prices/compare/${productId}`, { params }).then(res => res.data);
export const getMySubmissions = (params) => api.get('/prices/my-submissions', { params }).then(res => res.data);
