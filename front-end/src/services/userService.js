import { apiClient } from './apiClient';

export const getCurrentUser = (token) => {
  return apiClient('/api/users/me', { token });
};

export const getUsers = (token) => {
  return apiClient('/api/users', { token });
};

export const updateUser = (token, payload) => {
  return apiClient('/api/users', {
    token,
    method: 'PUT',
    body: JSON.stringify(payload),
  });
};
