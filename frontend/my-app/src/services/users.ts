import api from './api';

export const login = (email: string, password: string) => api.post('/users/login', { email, password });
export const me = () => api.get('/users/me');


