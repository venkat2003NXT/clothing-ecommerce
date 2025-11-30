import React, { createContext, useContext, useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const register = async (name, email, password) => {
    try {
      setLoading(true);
      const res = await api.post('/auth/register', { name, email, password });
      setUser(res.data.user);
      toast.success('Registered and logged in');
      return res.data;
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Register failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      const res = await api.post('/auth/login', { email, password });
      setUser(res.data.user);
      toast.success('Logged in');
      // after login, merge guest cart -> user cart (CartContext exposes a global function)
      try {
        const cartModule = await import('../context/CartContext');
        if (cartModule && cartModule.mergeGuestCartIfAny) {
          await cartModule.mergeGuestCartIfAny();
        }
      } catch (e) {
        // not fatal
        console.error('Error merging guest cart after login', e);
      }
      return res.data;
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
      setUser(null);
      toast.info('Logged out');
    } catch (err) {
      toast.error('Logout failed');
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

