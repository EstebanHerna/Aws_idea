// API Configuration
export const API_URL = 'https://5pco9z85p9.execute-api.us-east-1.amazonaws.com/prod';

// Security Configuration
export const SECURITY_CONFIG = {
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_DURATION: 15 * 60 * 1000, // 15 minutes
  SESSION_TIMEOUT: 24 * 60 * 60 * 1000, // 24 hours
  TOKEN_REFRESH_INTERVAL: 50 * 60 * 1000, // 50 minutes
};
