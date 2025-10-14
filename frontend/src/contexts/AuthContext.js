import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const BACKEND_URL = 'https://ai-crop-doctor-backend.onrender.com';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      // Try to get user from localStorage first
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
        setLoading(false);
      } else {
        // If no stored user, try to fetch profile
        fetchProfile();
      }
    } else {
      setLoading(false);
    }
  }, [token]);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/v1/auth/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const userData = response.data;
      // Transform snake_case to camelCase for consistency
      const transformedUser = {
        ...userData,
        firstName: userData.first_name,
        lastName: userData.last_name
      };
      setUser(transformedUser);
      localStorage.setItem('user', JSON.stringify(transformedUser));
    } catch (error) {
      console.error('Profile endpoint not available, using stored user data');
      // Profile endpoint doesn't exist - just logout if no stored user
      const storedUser = localStorage.getItem('user');
      if (!storedUser) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await axios.post(`${BACKEND_URL}/api/v1/auth/login`, {
        email,
        password
      });
      const { token: newToken, user: userData } = response.data;
      localStorage.setItem('token', newToken);
      setToken(newToken);
      // Transform snake_case to camelCase for consistency
      const transformedUser = {
        ...userData,
        firstName: userData.first_name,
        lastName: userData.last_name
      };
      setUser(transformedUser);
      localStorage.setItem('user', JSON.stringify(transformedUser));
      setLoading(false);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.error || error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const register = async (firstName, lastName, email, password) => {
    try {
      const response = await axios.post(`${BACKEND_URL}/api/v1/auth/register`, {
        first_name: firstName,
        last_name: lastName,
        email,
        password
      });
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.error || error.response?.data?.message || 'Registration failed' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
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