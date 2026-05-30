import { apiClient } from './apiClient';

const unwrapData = (response) => {
  if (Array.isArray(response)) {
    return response;
  }

  return response?.data ?? response;
};

export const listResource = async (token, endpoint) => {
  const response = await apiClient(endpoint, { token });
  return unwrapData(response);
};

export const createResource = async (token, endpoint, payload) => {
  const response = await apiClient(endpoint, {
    token,
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return unwrapData(response);
};

export const updateResource = async (token, endpoint, id, payload) => {
  const response = await apiClient(`${endpoint}/${id}`, {
    token,
    method: 'PUT',
    body: JSON.stringify(payload),
  });
  return unwrapData(response);
};

export const deleteResource = async (token, endpoint, id) => {
  return apiClient(`${endpoint}/${id}`, {
    token,
    method: 'DELETE',
  });
};
