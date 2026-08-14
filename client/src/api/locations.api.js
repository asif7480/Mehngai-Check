import api from './axios';

export const getLocations = (params) => api.get('/locations', { params }).then(res => res.data);
