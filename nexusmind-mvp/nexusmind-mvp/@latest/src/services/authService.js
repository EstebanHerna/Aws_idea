import axios from 'axios';
import { API_URL, SECURITY_CONFIG } from '../config';

class AuthService {
  constructor() {
    this.tokenRefreshTimer = null;
  }

  // Simple login - no rate limiting
  async login(email, password) {
    // Input validation
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email format');
    }

    // Development mode - local authentication
    const isDev = import.meta.env.VITE_DEV_MODE === 'true';
    
    if (isDev) {
      return this.devLogin(email, password);
    }

    // Production mode - backend authentication
    try {
      const response = await axios.post(
        `${API_URL}/auth/login`,
        { email, password },
        {
          headers: { 'Content-Type': 'application/json' },
          timeout: 10000,
        }
      );

      if (response.data && response.data.token) {
        const authData = {
          token: response.data.token,
          refreshToken: response.data.refreshToken,
          user: response.data.user,
          expiresAt: Date.now() + SECURITY_CONFIG.SESSION_TIMEOUT,
        };

        sessionStorage.setItem('nexusmind-auth', JSON.stringify(authData));
        localStorage.setItem('nexusmind-user', JSON.stringify(response.data.user));

        this.startTokenRefresh();
        return response.data;
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (error) {
      if (error.response?.status === 401) {
        throw new Error('Invalid email or password');
      } else if (error.response?.status >= 500) {
        throw new Error('Server error. Please try again later.');
      } else if (error.request) {
        throw new Error('Network error. Please check your connection.');
      }
      throw error;
    }
  }

  // Register new user
  async register(name, email, password) {
    // Input validation
    if (!name || !email || !password) {
      throw new Error('All fields are required');
    }

    if (name.length < 2) {
      throw new Error('Name must be at least 2 characters');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email format');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    // Development mode - local registration
    const isDev = import.meta.env.VITE_DEV_MODE === 'true';
    
    if (isDev) {
      return this.devRegister(name, email, password);
    }

    // Production mode - backend registration
    try {
      const response = await axios.post(
        `${API_URL}/auth/register`,
        { name, email, password },
        {
          headers: { 'Content-Type': 'application/json' },
          timeout: 10000,
        }
      );

      if (response.data && response.data.token) {
        const authData = {
          token: response.data.token,
          refreshToken: response.data.refreshToken,
          user: response.data.user,
          expiresAt: Date.now() + SECURITY_CONFIG.SESSION_TIMEOUT,
        };

        sessionStorage.setItem('nexusmind-auth', JSON.stringify(authData));
        localStorage.setItem('nexusmind-user', JSON.stringify(response.data.user));

        this.startTokenRefresh();
        return response.data;
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (error) {
      if (error.response?.status === 409) {
        throw new Error('Email already registered');
      } else if (error.response?.status >= 500) {
        throw new Error('Server error. Please try again later.');
      } else if (error.request) {
        throw new Error('Network error. Please check your connection.');
      }
      throw error;
    }
  }

  // Development mode login
  async devLogin(email, password) {
    await new Promise(resolve => setTimeout(resolve, 500));

    // Get stored users
    const users = this.getStoredUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      const mockToken = 'dev-token-' + Date.now();
      const userData = {
        userId: user.userId,
        email: user.email,
        name: user.name,
      };

      const authData = {
        token: mockToken,
        refreshToken: 'dev-refresh-token',
        user: userData,
        expiresAt: Date.now() + SECURITY_CONFIG.SESSION_TIMEOUT,
      };

      sessionStorage.setItem('nexusmind-auth', JSON.stringify(authData));
      localStorage.setItem('nexusmind-user', JSON.stringify(userData));

      return { token: mockToken, user: userData };
    } else {
      throw new Error('Invalid email or password');
    }
  }

  // Development mode registration
  async devRegister(name, email, password) {
    await new Promise(resolve => setTimeout(resolve, 500));

    // Get stored users
    const users = this.getStoredUsers();
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
      throw new Error('Email already registered');
    }

    // Create new user
    const newUser = {
      userId: 'user-' + Date.now(),
      name,
      email,
      password, // In production, this would be hashed on backend
      createdAt: new Date().toISOString(),
    };

    // Save to localStorage
    users.push(newUser);
    localStorage.setItem('nexusmind-users', JSON.stringify(users));

    // Auto-login after registration
    const mockToken = 'dev-token-' + Date.now();
    const userData = {
      userId: newUser.userId,
      email: newUser.email,
      name: newUser.name,
    };

    const authData = {
      token: mockToken,
      refreshToken: 'dev-refresh-token',
      user: userData,
      expiresAt: Date.now() + SECURITY_CONFIG.SESSION_TIMEOUT,
    };

    sessionStorage.setItem('nexusmind-auth', JSON.stringify(authData));
    localStorage.setItem('nexusmind-user', JSON.stringify(userData));

    return { token: mockToken, user: userData };
  }

  // Get stored users (dev mode)
  getStoredUsers() {
    try {
      const stored = localStorage.getItem('nexusmind-users');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error reading stored users:', error);
    }

    // Default dev user
    const defaultUsers = [{
      userId: 'dev-user-001',
      name: import.meta.env.VITE_DEV_USER_NAME || 'Development User',
      email: import.meta.env.VITE_DEV_EMAIL || 'dev@nexusmind.ai',
      password: import.meta.env.VITE_DEV_PASSWORD || 'DevPassword123!',
      createdAt: new Date().toISOString(),
    }];

    localStorage.setItem('nexusmind-users', JSON.stringify(defaultUsers));
    return defaultUsers;
  }

  // Logout
  logout() {
    sessionStorage.removeItem('nexusmind-auth');
    localStorage.removeItem('nexusmind-user');
    this.stopTokenRefresh();
  }

  // Check if authenticated
  isAuthenticated() {
    const authData = this.getAuthData();
    if (!authData) return false;

    if (Date.now() > authData.expiresAt) {
      this.logout();
      return false;
    }

    return true;
  }

  // Get auth data
  getAuthData() {
    try {
      const data = sessionStorage.getItem('nexusmind-auth');
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }

  // Get current user
  getCurrentUser() {
    const authData = this.getAuthData();
    return authData ? authData.user : null;
  }

  // Get token
  getToken() {
    const authData = this.getAuthData();
    return authData ? authData.token : null;
  }

  // Refresh token
  async refreshToken() {
    const authData = this.getAuthData();
    if (!authData || !authData.refreshToken) {
      throw new Error('No refresh token available');
    }

    const isDev = import.meta.env.VITE_DEV_MODE === 'true';
    if (isDev) {
      // In dev mode, just extend the session
      authData.expiresAt = Date.now() + SECURITY_CONFIG.SESSION_TIMEOUT;
      sessionStorage.setItem('nexusmind-auth', JSON.stringify(authData));
      return authData.token;
    }

    try {
      const response = await axios.post(
        `${API_URL}/auth/refresh`,
        { refreshToken: authData.refreshToken },
        {
          headers: { 'Content-Type': 'application/json' },
          timeout: 10000,
        }
      );

      if (response.data && response.data.token) {
        authData.token = response.data.token;
        authData.expiresAt = Date.now() + SECURITY_CONFIG.SESSION_TIMEOUT;
        sessionStorage.setItem('nexusmind-auth', JSON.stringify(authData));
        return response.data.token;
      }
    } catch (error) {
      this.logout();
      throw new Error('Session expired. Please login again.');
    }
  }

  // Start token refresh
  startTokenRefresh() {
    this.stopTokenRefresh();
    
    this.tokenRefreshTimer = setInterval(async () => {
      try {
        await this.refreshToken();
      } catch (error) {
        console.error('Token refresh failed:', error);
        this.logout();
        window.location.href = '/';
      }
    }, SECURITY_CONFIG.TOKEN_REFRESH_INTERVAL);
  }

  // Stop token refresh
  stopTokenRefresh() {
    if (this.tokenRefreshTimer) {
      clearInterval(this.tokenRefreshTimer);
      this.tokenRefreshTimer = null;
    }
  }

  // Validate session
  async validateSession() {
    if (!this.isAuthenticated()) {
      return false;
    }

    const isDev = import.meta.env.VITE_DEV_MODE === 'true';
    if (isDev) {
      return true;
    }

    try {
      const token = this.getToken();
      const response = await axios.get(`${API_URL}/auth/validate`, {
        headers: { 'Authorization': `Bearer ${token}` },
        timeout: 5000,
      });

      return response.data.valid === true;
    } catch {
      this.logout();
      return false;
    }
  }
}

export default new AuthService();
