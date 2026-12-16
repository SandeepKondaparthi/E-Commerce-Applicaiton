import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

const TOKEN_KEY = 'onestore_token';
const USER_KEY = 'onestore_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const saveAuth = (authData) => {
    const userData = {
      id: authData.userId,
      name: authData.name,
      email: authData.email,
      roles: authData.roles || [],
    };
    localStorage.setItem(TOKEN_KEY, authData.token);
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
    setToken(authData.token);
    setUser(userData);
  };

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    saveAuth(data.data);
    return data.data;
  };

  const register = async (name, email, password, phone) => {
    const { data } = await api.post('/auth/register', { name, email, password, phone });
    saveAuth(data.data);
    return data.data;
  };

  // Validate token on mount
  useEffect(() => {
    const validate = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await api.get('/auth/me');
        const u = data.data;
        setUser({
          id: u.id,
          name: u.name,
          email: u.email,
          roles: u.roles || [],
        });
        localStorage.setItem(USER_KEY, JSON.stringify({
          id: u.id,
          name: u.name,
          email: u.email,
          roles: u.roles || [],
        }));
      } catch {
        logout();
      } finally {
        setLoading(false);
      }
    };
    validate();
  }, [token, logout]);

  const isAdmin = user?.roles?.includes('ROLE_ADMIN') ?? false;
  const isAuthenticated = !!token && !!user;

  return (
    <AuthContext.Provider
      value={{ user, token, loading, isAuthenticated, isAdmin, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
