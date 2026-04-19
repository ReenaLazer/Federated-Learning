import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'admin' | 'client';
export type BankNode = 'AAPL' | 'PFE' | 'KO';

interface User {
  id: string;
  name: string;
  role: UserRole;
  bankNode?: BankNode;
}

interface AuthContextType {
  user: User | null;
  login: (role: UserRole, bankNode?: BankNode) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (role: UserRole, bankNode?: BankNode) => {
    const newUser: User = {
      id: crypto.randomUUID(),
      name: role === 'admin' ? 'Global Server Admin' : `${bankNode} Bank Operator`,
      role,
      bankNode: role === 'client' ? bankNode : undefined,
    };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
