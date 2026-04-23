import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  bio?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const getUsers = (): User[] => {
    const stored = localStorage.getItem('users');
    return stored ? JSON.parse(stored) : [];
  };

  const saveUsers = (users: User[]) => {
    localStorage.setItem('users', JSON.stringify(users));
  };

  const login = async (email: string, password: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = getUsers();
        const found = users.find(u => u.email === email && u.password === password);
        if (found) {
          const { password: _, ...userWithoutPassword } = found;
          setUser(userWithoutPassword as User);
          localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
          resolve();
        } else {
          reject(new Error('Credenciales inválidas.'));
        }
      }, 500);
    });
  };

  const register = async (name: string, email: string, password: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = getUsers();
        if (users.some(u => u.email === email)) {
          reject(new Error('El correo ya está en uso.'));
          return;
        }
        
        const newUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          name,
          email,
          password
        };
        
        users.push(newUser);
        saveUsers(users);
        
        const { password: _, ...userWithoutPassword } = newUser;
        setUser(userWithoutPassword as User);
        localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
        resolve();
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const updateProfile = async (data: Partial<User>): Promise<void> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!user) return reject(new Error('No hay usuario autenticado.'));
        
        const users = getUsers();
        const userIndex = users.findIndex(u => u.id === user.id);
        
        if (userIndex !== -1) {
          // Check email uniqueness if email is changed
          if (data.email && data.email !== user.email && users.some(u => u.email === data.email)) {
            return reject(new Error('El correo ya está en uso por otra cuenta.'));
          }
          
          users[userIndex] = { ...users[userIndex], ...data };
          saveUsers(users);
          
          const updatedUser = { ...user, ...data };
          setUser(updatedUser);
          localStorage.setItem('currentUser', JSON.stringify(updatedUser));
          resolve();
        } else {
          reject(new Error('Usuario no encontrado.'));
        }
      }, 500);
    });
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      updateProfile,
      isAuthenticated: !!user,
      loading
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
