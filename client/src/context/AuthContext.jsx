import React, { createContext, useContext, useMemo, useState } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

function getStoredUser() {
  const storedUser = localStorage.getItem('blood_bank_user');

  if (!storedUser) {
    return null;
  }

  try {
    return JSON.parse(storedUser);
  } catch {
    localStorage.removeItem('blood_bank_token');
    localStorage.removeItem('blood_bank_user');
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);

  async function signIn(mode, payload) {
    const data = mode === 'register' ? await api.register(payload) : await api.login(payload);
    localStorage.setItem('blood_bank_token', data.token);
    localStorage.setItem('blood_bank_user', JSON.stringify(data.user));
    setUser(data.user);
  }

  function signOut() {
    localStorage.removeItem('blood_bank_token');
    localStorage.removeItem('blood_bank_user');
    setUser(null);
  }

  const value = useMemo(() => ({ signIn, signOut, user }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
