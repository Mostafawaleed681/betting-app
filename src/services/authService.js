import axios from 'axios';

const API_BASE_URL = 'https://api.bettingapp.com/api';

class AuthService {
  constructor() {
    this.currentUser = null;
  }

  async register(email, password, username, phone) {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/register`, {
        email,
        password,
        username,
        phone,
        createdAt: new Date().toISOString()
      });

      const userData = {
        id: response.data.userId,
        email,
        username,
        phone,
        profile: {
          avatar: 'https://via.placeholder.com/150',
          bio: '',
          joinDate: new Date().toISOString()
        }
      };

      this.currentUser = userData;
      return userData;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Registration failed');
    }
  }

  async login(email, password) {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, {
        email,
        password
      });

      const userData = {
        id: response.data.userId,
        email: response.data.email,
        username: response.data.username,
        phone: response.data.phone,
        token: response.data.token,
        profile: response.data.profile
      };

      this.currentUser = userData;
      return userData;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  }

  async logout() {
    try {
      this.currentUser = null;
      return true;
    } catch (error) {
      throw new Error('Logout failed');
    }
  }

  async getCurrentUser() {
    return this.currentUser;
  }

  async updateProfile(userId, profileData) {
    try {
      const response = await axios.put(
        `${API_BASE_URL}/users/${userId}/profile`,
        profileData
      );
      return response.data;
    } catch (error) {
      throw new Error('Profile update failed');
    }
  }

  async resetPassword(email) {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/reset-password`, {
        email
      });
      return response.data;
    } catch (error) {
      throw new Error('Password reset failed');
    }
  }

  async verifyEmail(token) {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/verify-email`, {
        token
      });
      return response.data;
    } catch (error) {
      throw new Error('Email verification failed');
    }
  }
}

export const authService = new AuthService();
