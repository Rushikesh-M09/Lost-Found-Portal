import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';

interface User {
  email: string;
  name: string;
}

interface AuthContextType {
  // Admin auth
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;

  // User auth
  user: User | null;
  isUserAuthenticated: boolean;
  loginUser: (email: string, password: string, name?: string) => Promise<void>;
  logoutUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo credentials for admin
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123'
};

const API_URL = `https://${projectId}.supabase.co/functions/v1/make-server-a7c89b68`;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('user');
      }
    }
  }, []);

  // Admin login
  const login = (username: string, password: string): boolean => {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  // Admin logout
  const logout = () => {
    setIsAuthenticated(false);
  };

  // User login/signup
  const loginUser = async (email: string, password: string, name?: string): Promise<void> => {
    try {
      const endpoint = name ? '/auth/signup' : '/auth/login';
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ email, password, name }),
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(error || 'Authentication failed');
      }

      const data = await response.json();
      const userData = { email, name: data.name || name || email };

      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
    } catch (error) {
      console.error('User auth error:', error);
      throw error;
    }
  };

  // User logout
  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      login,
      logout,
      user,
      isUserAuthenticated: !!user,
      loginUser,
      logoutUser
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
