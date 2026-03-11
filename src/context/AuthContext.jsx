import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUser, mockAdminUser } from '../data/mockData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user on mount
    const stored = localStorage.getItem('civiclens_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const login = async (email, password, role = 'citizen') => {
    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      const userData = { ...data.user, role, name: data.user.user_metadata?.name || email.split('@')[0] };
      setUser(userData);
      localStorage.setItem('civiclens_user', JSON.stringify(userData));
      return userData;
    }
    // Mock login
    const mockU = role === 'admin' ? { ...mockAdminUser, email } : { ...mockUser, email };
    setUser(mockU);
    localStorage.setItem('civiclens_user', JSON.stringify(mockU));
    return mockU;
  };

  const signup = async (email, password, name, role = 'citizen') => {
    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.auth.signUp({
        email, password,
        options: { data: { name, role } }
      });
      if (error) throw error;
      const userData = { ...data.user, role, name };
      setUser(userData);
      localStorage.setItem('civiclens_user', JSON.stringify(userData));
      return userData;
    }
    const mockU = { ...mockUser, email, name, role };
    setUser(mockU);
    localStorage.setItem('civiclens_user', JSON.stringify(mockU));
    return mockU;
  };

  const logout = async () => {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    setUser(null);
    localStorage.removeItem('civiclens_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
