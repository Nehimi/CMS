import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';

// localStorage key under which the JWT is persisted.
export const TOKEN_STORAGE_KEY = 'cms_token';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Synchronously read the stored token (if any).
  const getToken = useCallback(() => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  }, []);

  const persistSession = useCallback((token, nextUser) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    }
    setUser(nextUser);
  }, []);

  const clearSession = useCallback(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
    setUser(null);
  }, []);

  // On mount, validate an existing token against the backend.
  useEffect(() => {
    const token = getToken();

    if (!token) {
      setIsLoaded(true);
      return;
    }

    const fetchMe = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setUser(data.user);
        } else {
          clearSession();
        }
      } catch {
        clearSession();
      } finally {
        setIsLoaded(true);
      }
    };

    fetchMe();
  }, [getToken, clearSession]);

  const login = useCallback(async (email, password) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        persistSession(data.token, data.user);
        return { ok: true, user: data.user };
      }
      return { ok: false, error: data.message || 'የመግቢያ ሙከራው አልተሳካም።' };
    } catch {
      return { ok: false, error: 'ችግር አጋጥሟል። እባክዎ እንደገና ይሞክሩ።' };
    }
  }, [persistSession]);

  const register = useCallback(async ({ email, password, firstName, lastName }) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, firstName, lastName }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        persistSession(data.token, data.user);
        return { ok: true, user: data.user };
      }
      return { ok: false, error: data.message || 'ምዝገባው አልተሳካም።' };
    } catch {
      return { ok: false, error: 'ችግር አጋጥሟል። እባክዎ እንደገና ይሞክሩ።' };
    }
  }, [persistSession]);

  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  const value = {
    user,
    isLoaded,
    isSignedIn: !!user,
    login,
    register,
    logout,
    getToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
