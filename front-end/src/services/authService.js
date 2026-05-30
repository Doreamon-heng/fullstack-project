import { apiClient } from './apiClient';

export const login = (credentials) => {
  return apiClient('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
};

export const register = (payload) => {
  return apiClient('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
};
