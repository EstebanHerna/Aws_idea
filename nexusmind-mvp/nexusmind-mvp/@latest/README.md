# 🧠 NexusMind - AI-Powered Cognitive Load Balancer

A modern, secure web application for managing cognitive load and optimizing productivity with AI-powered insights.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

### 3. Login

Open `http://localhost:5173` and use:

```
Email: dev@nexusmind.ai
Password: DevPassword123!
```

**That's it!** 🎉

## 📚 Documentation

- **[HOW_TO_LOGIN.md](./HOW_TO_LOGIN.md)** - Login instructions and credentials
- **[SECURITY.md](./SECURITY.md)** - Security features and implementation
- **[SECURITY_SETUP.md](./SECURITY_SETUP.md)** - Complete security setup guide

## ✨ Features

### 🔒 Security
- JWT token authentication
- Rate limiting (5 attempts, 15-min lockout)
- Session management (24-hour timeout)
- Automatic token refresh
- Input validation
- XSS protection

### 🎨 UI/UX
- Futuristic neon cyberpunk design
- Responsive layout
- Dark theme
- Smooth animations
- Interactive components

### 📊 Functionality
- **Dashboard** - Overview and quick stats
- **Tasks** - Create and manage tasks with timer
- **Briefings** - View and organize briefings
- **Analytics** - Track productivity patterns
- **Calendar** - Schedule and plan activities
- **Settings** - Customize your experience

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Routing**: React Router v6
- **State**: Zustand
- **Styling**: CSS3 with custom properties
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **HTTP**: Axios
- **Notifications**: React Hot Toast

## 📁 Project Structure

```
nexusmind-mvp/
├── src/
│   ├── components/       # Reusable components
│   │   ├── common/      # Shared components (Sidebar, NexusOwl)
│   │   └── cognitive/   # Cognitive-specific components
│   ├── pages/           # Page components
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Tasks.jsx
│   │   ├── Analytics.jsx
│   │   ├── Calendar.jsx
│   │   └── Settings.jsx
│   ├── services/        # API and auth services
│   │   └── authService.js
│   ├── store/           # State management
│   │   └── useStore.js
│   ├── utils/           # Utility functions
│   ├── App.jsx          # Main app component
│   └── main.jsx         # Entry point
├── .env                 # Environment variables (DO NOT COMMIT)
├── .env.example         # Environment template
└── package.json
```

## 🔐 Security

### Development Mode

Currently in development mode with local authentication:
- No backend required
- Credentials validated locally
- All security features active
- Safe for development

### Production Mode

For production deployment:
1. Set `VITE_DEV_MODE=false` in `.env`
2. Configure backend API URL
3. Implement backend endpoints:
   - `POST /auth/login`
   - `POST /auth/refresh`
   - `GET /auth/validate`

See [SECURITY_SETUP.md](./SECURITY_SETUP.md) for details.

## 🎨 Design System

### Colors

- **Primary**: Cyan (#06b6d4)
- **Secondary**: Purple (#a855f7)
- **Accent**: Pink (#ec4899)
- **Background**: Dark slate (#0f172a, #1e293b)

### Typography

- **Font**: System fonts (optimized for performance)
- **Weights**: 400 (regular), 600 (semibold), 700 (bold), 800 (extrabold)

### Animations

- Fade in/out
- Slide transitions
- Hover effects
- Neon glow
- Pulse animations

## 🧪 Testing

### Test Login

```bash
# Start dev server
npm run dev

# Open browser
http://localhost:5173

# Login with:
Email: dev@nexusmind.ai
Password: DevPassword123!
```

### Test Rate Limiting

1. Try wrong password 5 times
2. Account locks for 15 minutes
3. Error shows remaining time

### Test Session

1. Login successfully
2. Refresh page
3. Should stay logged in
4. Session expires after 24 hours

## 📦 Build for Production

```bash
# Build
npm run build

# Preview build
npm run preview
```

## 🔧 Environment Variables

Create `.env` file (copy from `.env.example`):

```env
# API Configuration
VITE_API_URL=https://your-api-url.com/prod

# Development Mode
VITE_DEV_MODE=true

# Development Credentials (only for dev)
VITE_DEV_EMAIL=dev@nexusmind.ai
VITE_DEV_PASSWORD=DevPassword123!
```

## 🚨 Important Notes

### DO NOT:
- ❌ Commit `.env` file
- ❌ Share development credentials
- ❌ Use dev mode in production
- ❌ Store passwords in code
- ❌ Expose API keys

### DO:
- ✅ Use environment variables
- ✅ Enable HTTPS in production
- ✅ Implement backend validation
- ✅ Monitor security logs
- ✅ Keep dependencies updated

## 📝 Scripts

```bash
# Development
npm run dev          # Start dev server

# Build
npm run build        # Build for production
npm run preview      # Preview production build

# Linting
npm run lint         # Run ESLint
```

## 🆘 Troubleshooting

### Can't Login?

1. Check credentials in `.env`
2. Verify `VITE_DEV_MODE=true`
3. Clear browser storage
4. Check console for errors

### Build Errors?

1. Delete `node_modules`
2. Delete `package-lock.json`
3. Run `npm install`
4. Try build again

### Port Already in Use?

```bash
# Kill process on port 5173
npx kill-port 5173

# Or use different port
npm run dev -- --port 3000
```

## 📄 License

Private - All rights reserved

## 👥 Team

NexusMind Development Team

## 🔗 Links

- [Security Documentation](./SECURITY.md)
- [Login Guide](./HOW_TO_LOGIN.md)
- [Setup Guide](./SECURITY_SETUP.md)

---

**Made with ❤️ and ☕ by the NexusMind team**
