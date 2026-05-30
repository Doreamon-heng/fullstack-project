import { useCallback, useState } from 'react';
import { TOKEN_STORAGE_KEY } from '../config/api';
import * as authService from '../services/authService';

export const useAuth = () => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY) || '');

  const signIn = useCallback(async ({ email, password }) => {
    const data = await authService.login({ email, password });

    if (!data.token) {
      throw new Error('Login response did not include a token');
    }

    localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
    setToken(data.token);
    return data.token;
  }, []);

  const signUp = useCallback((payload) => {
    return authService.register(payload);
  }, []);

  const signOut = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken('');
  }, []);

  return {
    token,
    isAuthenticated: Boolean(token),
    signIn,
    signUp,
    signOut,
  };
};
