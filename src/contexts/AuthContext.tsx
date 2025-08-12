import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'admin' | 'user';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string, phone?: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [registeredUsers, setRegisteredUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('registeredUsers');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Admin login (fixed credentials)
    if (email === 'admin@stockmatepro.com' && password === 'admin@2024') {
      const adminUser = {
        id: '1',
        name: 'Admin User',
        email: 'admin@stockmatepro.com',
        role: 'admin' as const
      };
      setUser(adminUser);
      localStorage.setItem('user', JSON.stringify(adminUser));
      return true;
    }
    
    // Check registered users
    const foundUser = registeredUsers.find(u => u.email === email);
    if (foundUser) {
      // In a real app, you'd verify the password hash
      // For demo purposes, we'll accept any password for registered users
      setUser(foundUser);
      localStorage.setItem('user', JSON.stringify(foundUser));
      return true;
    }
    
    return false;
  };

  const signup = async (name: string, email: string, password: string, phone?: string): Promise<boolean> => {
    // Check if user already exists
    if (registeredUsers.some(u => u.email === email) || email === 'admin@stockmatepro.com') {
      return false;
    }

    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      role: 'user'
    };

    setRegisteredUsers(prev => [...prev, newUser]);
    // Ensure the user is set immediately after registration
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    
    // Force a small delay to ensure state updates
    await new Promise(resolve => setTimeout(resolve, 100));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};