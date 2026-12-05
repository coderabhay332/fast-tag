import api from './api';

export const login = (phone: string, password: string) => api.post('/users/login', { phone, password });
export const register = (phone: string, password: string) => api.post('/users/register', { phone, password });
export const me = () => api.get('/users/me');
