import { useCallback, useState } from 'react';
import * as userService from '../services/userService';

export const useUsers = (token) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadCurrentUser = useCallback(async (tokenOverride) => {
    const authToken = tokenOverride || token;

    if (!authToken) {
      setCurrentUser(null);
      return null;
    }

    setLoading(true);
    try {
      const data = await userService.getCurrentUser(authToken);
      setCurrentUser(data);
      return data;
    } finally {
      setLoading(false);
    }
  }, [token]);

  const loadUsers = useCallback(async () => {
    if (!token) {
      setUsers([]);
      return [];
    }

    setLoading(true);
    try {
      const data = await userService.getUsers(token);
      const nextUsers = Array.isArray(data) ? data : [];
      setUsers(nextUsers);
      return nextUsers;
    } finally {
      setLoading(false);
    }
  }, [token]);

  const saveUser = useCallback(
    async (payload) => {
      setLoading(true);
      try {
        const data = await userService.updateUser(token, payload);
        setCurrentUser(data.user);
        await loadUsers();
        return data;
      } finally {
        setLoading(false);
      }
    },
    [loadUsers, token],
  );

  return {
    currentUser,
    users,
    loading,
    loadCurrentUser,
    loadUsers,
    saveUser,
    setCurrentUser,
    setUsers,
  };
};
