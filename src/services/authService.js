import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth';

// Register user
export const register = async (userData) => {
  try {
    const response = await axios.post(`${API_URL}/register`, userData);
    if (response.data.token) {
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Registration failed';
  }
};

// Login user
export const login = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/login`, { email, password });
    if (response.data.token) {
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Login failed';
  }
};

// Logout user
export const logout = () => {
  localStorage.removeItem('user');
};

// Get current user
export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem('user'));
};

// Update user details
export const updateUserDetails = async (userData) => {
  try {
    const user = getCurrentUser();
    const config = {
      headers: {
        Authorization: `Bearer ${user.token}`
      }
    };
    const response = await axios.put(`${API_URL}/updatedetails`, userData, config);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Update failed';
  }
};

// Update password
export const updatePassword = async (passwordData) => {
  try {
    const user = getCurrentUser();
    const config = {
      headers: {
        Authorization: `Bearer ${user.token}`
      }
    };
    const response = await axios.put(`${API_URL}/updatepassword`, passwordData, config);
    if (response.data.token) {
      // Update stored token
      const updatedUser = { ...user, token: response.data.token };
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Password update failed';
  }
};

// Get user profile
export const getUserProfile = async () => {
  try {
    const user = getCurrentUser();
    const config = {
      headers: {
        Authorization: `Bearer ${user.token}`
      }
    };
    const response = await axios.get(`${API_URL}/me`, config);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to fetch profile';
  }
};

// Check if user is authenticated
export const isAuthenticated = () => {
  const user = getCurrentUser();
  return !!user && !!user.token;
};

// Check if user has specific role
export const hasRole = (role) => {
  const user = getCurrentUser();
  return user && user.user && user.user.role === role;
};

const authService = {
  register,
  login,
  logout,
  getCurrentUser,
  updateUserDetails,
  updatePassword,
  getUserProfile,
  isAuthenticated,
  hasRole
};

export default authService;