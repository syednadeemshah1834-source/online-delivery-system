import { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

interface User {
  id: string;
  role: 'customer' | 'restaurant' | 'admin';
  email: string;
  name?: string;
  restaurant_id?: string;
  status?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (credentials: any) => Promise<void>;
  signup: (data: any) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Restore session from localStorage
    const storedUser = localStorage.getItem('fooddash_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('fooddash_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials: any) => {
    // Universal Access: Create a session immediately with whatever the user typed
    // No backend call needed - any email + any password = instant access
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: credentials.email || 'demo@fooddash.com',
      role: credentials.role || 'customer',
      name: credentials.email ? credentials.email.split('@')[0] : 'User',
      restaurant_id: credentials.restaurant_id || undefined,
      status: 'active'
    };

    // Try to also register on the backend (non-blocking, won't fail login)
    try {
      const response = await api.auth.login(credentials);
      if (response?.token) {
        localStorage.setItem('fooddash_token', response.token);
        // Use backend user data if available
        newUser.id = response.user?.id || newUser.id;
        newUser.name = response.user?.name || newUser.name;
        newUser.restaurant_id = response.user?.restaurant_id || newUser.restaurant_id;
      }
    } catch (err) {
      // Backend not running? No problem - we still let them in
      console.warn('Backend unavailable, using local session:', err);
    }

    localStorage.setItem('fooddash_user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const signup = async (data: any) => {
    // Universal Access: Same as login - instant access with any credentials
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: data.email || 'demo@fooddash.com',
      role: data.role || 'customer',
      name: data.name || (data.email ? data.email.split('@')[0] : 'User'),
      restaurant_id: data.restaurant_id || undefined,
      status: 'active'
    };

    // Try to also register on the backend (non-blocking)
    try {
      const response = await api.auth.signup(data);
      if (response?.token) {
        localStorage.setItem('fooddash_token', response.token);
        newUser.id = response.user?.id || newUser.id;
        newUser.name = response.user?.name || newUser.name;
        newUser.restaurant_id = response.user?.restaurant_id || newUser.restaurant_id;
      }
    } catch (err) {
      console.warn('Backend unavailable, using local session:', err);
    }

    localStorage.setItem('fooddash_user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const logout = async () => {
    localStorage.removeItem('fooddash_user');
    localStorage.removeItem('fooddash_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};