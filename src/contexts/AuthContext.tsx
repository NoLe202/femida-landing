import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id?: number;
  email: string;
  fullName: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, fullName?: string) => Promise<boolean>;
  signup: (email: string, password: string, fullName: string) => Promise<boolean>;
  logout: () => void;
  getToken: () => string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('femida_user');
    const storedToken = localStorage.getItem('femida_token');
    
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    } else if (storedUser || storedToken) {
      // Clear inconsistent state - user should re-authenticate
      localStorage.removeItem('femida_user');
      localStorage.removeItem('femida_token');
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      console.log('Attempting login...', { email });
      
      const response = await fetch('http://localhost:4000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      console.log('Login response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ 
          error: `HTTP ${response.status}: ${response.statusText}` 
        }));
        console.error('Login error response:', errorData);
        throw new Error(errorData.error || 'Login failed');
      }

      const data = await response.json();
      console.log('Login success:', data);
      
      // Store JWT token and user data
      if (!data.token) {
        console.error('No token received from server');
        throw new Error('No authentication token received');
      }
      
      const userData = { 
        id: data.user.id,
        email: data.user.email, 
        fullName: data.user.fullName 
      };
      
      setUser(userData);
      localStorage.setItem('femida_user', JSON.stringify(userData));
      localStorage.setItem('femida_token', data.token);
      console.log('Token stored successfully');
      return true;
    } catch (error: any) {
      console.error('Login error:', error);
      console.error('Error message:', error.message);
      return false;
    }
  };

  const signup = async (email: string, password: string, fullName: string): Promise<boolean> => {
    try {
      console.log('Attempting signup...', { email, fullName });
      
      const response = await fetch('http://localhost:4000/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, fullName }),
      });

      console.log('Signup response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ 
          error: `HTTP ${response.status}: ${response.statusText}` 
        }));
        console.error('Signup error response:', errorData);
        throw new Error(errorData.error || errorData.details || 'Signup failed');
      }

      const data = await response.json();
      console.log('Signup success:', data);
      
      // Store JWT token and user data
      if (!data.token) {
        console.error('No token received from server');
        throw new Error('No authentication token received');
      }
      
      const userData = { 
        id: data.user.id,
        email: data.user.email, 
        fullName: data.user.fullName 
      };
      
      setUser(userData);
      localStorage.setItem('femida_user', JSON.stringify(userData));
      localStorage.setItem('femida_token', data.token);
      console.log('Token stored successfully');
      return true;
    } catch (error: any) {
      console.error('Signup error:', error);
      console.error('Error message:', error.message);
      console.error('Error details:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('femida_user');
    localStorage.removeItem('femida_token');
  };

  const getToken = (): string | null => {
    return localStorage.getItem('femida_token');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout, getToken }}>
      {children}
    </AuthContext.Provider>
  );
};
