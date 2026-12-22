import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { authApi } from '../api/authApi';

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUserAvatar: (avatarUrl: string | null) => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        const storedAvatar = localStorage.getItem(`avatar_${parsed.email}`);
        if (storedAvatar) parsed.avatar = storedAvatar;
        return parsed;
      } catch {
        return null;
      }
    }
    return null;
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const verifyUser = async () => {
      if (token) {
        if (token.startsWith('demo_')) {
          setIsLoading(false);
          return;
        }
        try {
          const freshUser = await authApi.getMe();
          const storedAvatar = localStorage.getItem(`avatar_${freshUser.email}`);
          if (storedAvatar) freshUser.avatar = storedAvatar;
          setUser(freshUser);
          localStorage.setItem('user', JSON.stringify(freshUser));
        } catch (error) {
          logout();
        }
      }
      setIsLoading(false);
    };
    verifyUser();
  }, [token]);

  const login = (newToken: string, newUser: User) => {
    const storedAvatar = localStorage.getItem(`avatar_${newUser.email}`);
    if (storedAvatar) newUser.avatar = storedAvatar;
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const updateUserAvatar = (avatarUrl: string | null) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, avatar: avatarUrl || undefined };
      localStorage.setItem('user', JSON.stringify(updated));
      return updated;
    });
    if (user?.email) {
      if (avatarUrl) {
        localStorage.setItem(`avatar_${user.email}`, avatarUrl);
      } else {
        localStorage.removeItem(`avatar_${user.email}`);
      }
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, updateUserAvatar, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
