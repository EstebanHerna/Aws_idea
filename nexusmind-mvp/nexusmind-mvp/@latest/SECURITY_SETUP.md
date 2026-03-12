# 🔒 Security Setup Guide

## ✅ What Has Been Implemented

### 1. **Removed All Hardcoded Credentials**
- ❌ Deleted `LOGIN_CREDENTIALS.md`
- ❌ Deleted `CREDENCIALES.md`
- ❌ Removed `DEMO_USERS` from `config.js`
- ✅ All authentication now goes through backend API

### 2. **Implemented Secure Authentication Service**
- ✅ JWT token-based authentication
- ✅ Automatic token refresh
- ✅ Session validation
- ✅ Secure token storage (sessionStorage)
- ✅ Rate limiting (5 attempts, 15-min lockout)

### 3. **Enhanced Login Security**
- ✅ No credential suggestions
- ✅ Email format validation
- ✅ Error messages don't reveal if email exists
- ✅ Failed attempt counter
- ✅ Account lockout after max attempts

### 4. **Protected Routes**
- ✅ Authentication check on app load
- ✅ Session validation with backend
- ✅ Automatic logout on invalid session
- ✅ Loading state during auth check

## 🚀 How to Use

### For Development:

1. **Create `.env` file** (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

2. **Set your API URL**:
   ```env
   VITE_API_URL=https://your-backend-api.com/prod
   ```

3. **Start the app**:
   ```bash
   npm run dev
   ```

### For Production:

1. **Set environment variables** in your hosting platform:
   - Vercel: Project Settings → Environment Variables
   - Netlify: Site Settings → Build & Deploy → Environment
   - AWS Amplify: App Settings → Environment Variables

2. **Required variables**:
   ```
   VITE_API_URL=https://your-production-api.com/prod
   VITE_ENV=production
   ```

## 🔐 Backend Requirements

Your backend API must implement these endpoints:

### 1. Login Endpoint
```
POST /auth/login
Content-Type: application/json

Request:
{
  "email": "user@example.com",
  "password": "user_password"
}

Response (200):
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "refresh_token_here",
  "user": {
    "userId": "user_123",
    "email": "user@example.com",
    "name": "User Name"
  }
}

Response (401):
{
  "error": "Invalid credentials"
}
```

### 2. Token Refresh Endpoint
```
POST /auth/refresh
Content-Type: application/json

Request:
{
  "refreshToken": "refresh_token_here"
}

Response (200):
{
  "token": "new_jwt_token_here"
}
```

### 3. Session Validation Endpoint
```
GET /auth/validate
Authorization: Bearer {token}

Response (200):
{
  "valid": true
}

Response (401):
{
  "valid": false
}
```

## 🛡️ Security Features

### Rate Limiting
- Maximum 5 failed login attempts
- 15-minute lockout after max attempts
- Counter shows remaining attempts
- Automatic reset after lockout period

### Token Management
- JWT tokens stored in sessionStorage
- Automatic refresh every 50 minutes
- 24-hour session timeout
- Tokens cleared on logout

### Input Validation
- Email format validation
- Required field checks
- XSS protection (React built-in)
- No SQL injection (backend responsibility)

### Session Security
- Session validation on app load
- Automatic logout on invalid session
- Cache clearing on logout
- No sensitive data in localStorage

## ⚠️ Important Security Notes

### DO:
- ✅ Use HTTPS in production
- ✅ Implement rate limiting on backend
- ✅ Hash passwords with bcrypt (backend)
- ✅ Validate all inputs on backend
- ✅ Use environment variables for secrets
- ✅ Enable CORS properly
- ✅ Log security events
- ✅ Monitor for suspicious activity

### DON'T:
- ❌ Store passwords in code
- ❌ Commit `.env` files
- ❌ Trust client-side validation alone
- ❌ Store sensitive data in localStorage
- ❌ Expose API keys in frontend
- ❌ Use weak JWT signing algorithms
- ❌ Skip input validation on backend

## 🔍 Testing Authentication

### Test Login Flow:
1. Open browser DevTools → Network tab
2. Try to login with invalid credentials
3. Check that:
   - Request goes to backend API
   - No credentials visible in code
   - Error message is generic
   - Attempt counter decreases

### Test Rate Limiting:
1. Try to login 5 times with wrong password
2. Check that:
   - Account gets locked
   - Lockout message shows time remaining
   - Can't login even with correct password
   - Lockout expires after 15 minutes

### Test Session:
1. Login successfully
2. Refresh the page
3. Check that:
   - User stays logged in
   - Session is validated with backend
   - Token is still valid

### Test Logout:
1. Login and then logout
2. Check that:
   - sessionStorage is cleared
   - localStorage user data is removed
   - Redirected to login page
   - Can't access protected routes

## 📞 Support

If you encounter any security issues:
1. Do NOT post them publicly
2. Contact the security team directly
3. Provide detailed reproduction steps
4. Include browser console logs (remove sensitive data)

## 📚 Additional Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [React Security](https://reactjs.org/docs/dom-elements.html#dangerouslysetinnerhtml)
- [Web Security Basics](https://developer.mozilla.org/en-US/docs/Web/Security)
