import { createContext, useState, useEffect } from 'react';
import api from '../utils/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in (check both localStorage and sessionStorage)
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    if (token) {
      fetchUser();
    } else {
      setLoading(false);
    }

    // Handle tab close - logout user when tab is closed
    const handleBeforeUnload = () => {
      // Clear tokens from both storage locations on tab close
      // This ensures user is logged out when tab is closed
      sessionStorage.removeItem('token');
      localStorage.removeItem('token');
      // Note: Email and password are kept for convenience, but user will need to login again
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  const fetchUser = async () => {
    try {
      const res = await api.get('/auth/me');
      setUser(res.data);
    } catch (error) {
      console.error('Error fetching user:', error);
      // Clear token from both storage locations
      localStorage.removeItem('token');
      sessionStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password, rememberMe = false) => {
    const res = await api.post('/auth/login', { email, password, rememberMe });
    
    // Store token based on rememberMe preference
    if (rememberMe) {
      localStorage.setItem('token', res.data.token);
      // Save email and password for auto-fill (password encoded for basic security)
      localStorage.setItem('rememberedEmail', email);
      // Only encode password if it exists and is not empty
      if (password && password.trim() !== '') {
        try {
          localStorage.setItem('rememberedPassword', btoa(password)); // Base64 encoding
        } catch (error) {
          console.error('Failed to encode password:', error);
        }
      }
    } else {
      sessionStorage.setItem('token', res.data.token);
      // Clear remembered credentials if not using remember me
      localStorage.removeItem('rememberedEmail');
      localStorage.removeItem('rememberedPassword');
    }
    
    setUser(res.data);
    return res.data;
  };

  const logout = () => {
    // Clear token from both storage locations
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    // Optionally clear remembered credentials on logout
    // Uncomment the next two lines if you want to clear credentials on logout
    // localStorage.removeItem('rememberedEmail');
    // localStorage.removeItem('rememberedPassword');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
