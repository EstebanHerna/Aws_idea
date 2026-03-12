# 🔐 How to Login - Development Guide

## 🚀 Quick Start

### Development Credentials

Use these credentials to login in development mode:

```
Email: dev@nexusmind.ai
Password: DevPassword123!
```

## 📝 Step by Step

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Open the app** in your browser:
   ```
   http://localhost:5173
   ```

3. **Login with development credentials**:
   - Email: `dev@nexusmind.ai`
   - Password: `DevPassword123!`

4. **You're in!** 🎉

## 🔧 How It Works

### Development Mode

The app is currently in **development mode** (`VITE_DEV_MODE=true` in `.env`).

In this mode:
- ✅ No backend required
- ✅ Credentials are validated locally
- ✅ Session persists across page refreshes
- ✅ All security features still work (rate limiting, validation, etc.)
- ✅ Safe for development and testing

### Production Mode

When you're ready for production:

1. Set `VITE_DEV_MODE=false` in `.env`
2. Configure your backend API URL
3. Implement the required backend endpoints (see `SECURITY_SETUP.md`)

## ⚠️ Security Notes

### Development Credentials

The development credentials are:
- ✅ Only in `.env` file (not in code)
- ✅ Only work when `VITE_DEV_MODE=true`
- ✅ Automatically disabled in production
- ✅ Can be changed in `.env` file

### Changing Development Credentials

Edit `.env` file:

```env
VITE_DEV_EMAIL=your-email@example.com
VITE_DEV_PASSWORD=YourSecurePassword123!
VITE_DEV_USER_NAME=Your Name
```

## 🛡️ Security Features (Active in Dev Mode)

Even in development mode, these security features are active:

1. **Rate Limiting**
   - Max 5 failed attempts
   - 15-minute lockout
   - Attempt counter

2. **Input Validation**
   - Email format check
   - Required fields
   - XSS protection

3. **Session Management**
   - 24-hour timeout
   - Secure storage
   - Automatic logout

## 🧪 Testing

### Test Rate Limiting

1. Try to login 5 times with wrong password
2. Account will be locked for 15 minutes
3. Error message shows remaining time

### Test Session

1. Login successfully
2. Refresh the page
3. You should stay logged in
4. Session expires after 24 hours

### Test Logout

1. Click logout button
2. You're redirected to login
3. Session is cleared
4. Can't access protected routes

## 📚 Additional Files

- `.env` - Environment variables (development credentials)
- `.env.example` - Template for environment variables
- `SECURITY.md` - Security implementation details
- `SECURITY_SETUP.md` - Complete setup guide

## 🆘 Troubleshooting

### Can't Login?

1. **Check credentials**:
   - Email: `dev@nexusmind.ai`
   - Password: `DevPassword123!`
   - Case sensitive!

2. **Check dev mode**:
   - Open `.env` file
   - Verify `VITE_DEV_MODE=true`

3. **Clear browser data**:
   - Open DevTools (F12)
   - Application → Storage → Clear site data
   - Refresh page

4. **Check console**:
   - Open DevTools (F12)
   - Console tab
   - Look for error messages

### Account Locked?

If you see "Too many failed attempts":

1. Wait 15 minutes, OR
2. Clear browser storage:
   - DevTools → Application → Storage
   - Clear sessionStorage and localStorage
   - Refresh page

### Session Expired?

If you see "Session expired":

1. Just login again
2. Session lasts 24 hours
3. Automatically renewed while active

## 🎯 Next Steps

Once logged in, you can:

1. ✅ Access Dashboard
2. ✅ Create and manage Tasks
3. ✅ View Analytics
4. ✅ Check Calendar
5. ✅ Modify Settings
6. ✅ View Briefings

## 💡 Tips

- Use Chrome/Edge DevTools to inspect network requests
- Check Application tab to see stored tokens
- Console tab shows authentication flow
- Network tab shows API calls (in production mode)

## 🔒 Remember

- ⚠️ Development credentials are for LOCAL development only
- ⚠️ Never use dev mode in production
- ⚠️ Never commit `.env` file to git
- ⚠️ Change credentials before sharing code
