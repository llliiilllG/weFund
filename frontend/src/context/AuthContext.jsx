import { createContext, useContext, useEffect, useState } from 'react';
import { loginRequest, registerRequest, fetchProfile } from '../api/auth.js';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const token = typeof window !== 'undefined' ? localStorage.getItem('wefund_token') : null;
        if (!token) return;
        const { data } = await fetchProfile();
        setUser(data.user);
      } catch (error) {
        // invalid/expired session
        localStorage.removeItem('wefund_token');
      } finally {
        setLoading(false);
      }
    };
    bootstrap();
  }, []);

  const persistSession = (payload) => {
    const sessionUser = {
      _id: payload._id,
      name: payload.name,
      email: payload.email,
      role: payload.role
    };
    if (typeof window !== 'undefined' && payload.token) {
      localStorage.setItem('wefund_token', payload.token);
    }
    setUser(sessionUser);
    return sessionUser;
  };

  const login = async (payload) => {
    const res = await loginRequest(payload);
    return persistSession(res.data);
  };

  const register = async (payload) => {
    const res = await registerRequest(payload);
    // Do not auto-login after registration; require explicit login flow.
    return res.data;
  };

  const logout = async () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('wefund_token');
    }
    setUser(null);
  };

  const value = {
    user,
    loading,
    isAdmin: user?.role === 'admin',
    login,
    register,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
