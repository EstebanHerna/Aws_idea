import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster, toast } from 'react-hot-toast';
import { useStore } from './store/useStore';
import authService from './services/authService';
import Sidebar from './components/common/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Briefings from './pages/Briefings';
import Analytics from './pages/Analytics';
import CalendarPage from './pages/CalendarPage';
import Settings from './pages/Settings';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const { theme } = useStore();

  // Check authentication on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (authService.isAuthenticated()) {
          const currentUser = authService.getCurrentUser();
          setUser(currentUser);
          
          // Validate session with backend
          const isValid = await authService.validateSession();
          if (!isValid) {
            setUser(null);
            authService.logout();
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        setUser(null);
        authService.logout();
      } finally {
        setIsAuthChecking(false);
      }
    };

    checkAuth();
  }, []);

  // Handle successful login
  const handleLoginSuccess = () => {
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
  };

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    toast.success('Logged out successfully', {
      icon: '👋',
      duration: 2000
    });
  };

  // Show loading while checking authentication
  if (isAuthChecking) {
    return (
      <div className="app-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <Router>
        <div className="app">
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: 'var(--glass-bg)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
                backdropFilter: 'blur(10px)',
              },
              success: {
                iconTheme: {
                  primary: 'var(--success-color)',
                  secondary: 'white',
                },
              },
              error: {
                iconTheme: {
                  primary: 'var(--danger-color)',
                  secondary: 'white',
                },
              },
            }}
          />

          {!user ? (
            // Show login page if not authenticated
            <Routes>
              <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          ) : (
            // Show app with sidebar if authenticated
            <>
              {/* Animated Background */}
              <div className="animated-bg">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
              </div>

              {/* Sidebar Navigation */}
              <Sidebar user={user.name || user.email} onLogout={handleLogout} />

              {/* Main Content */}
              <main className="main-content">
                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/dashboard" element={<Dashboard user={user.userId} />} />
                  <Route path="/tasks" element={<Tasks user={user.userId} />} />
                  <Route path="/briefings" element={<Briefings user={user.userId} />} />
                  <Route path="/analytics" element={<Analytics user={user.userId} />} />
                  <Route path="/calendar" element={<CalendarPage user={user.userId} />} />
                  <Route path="/settings" element={<Settings user={user.userId} />} />
                  <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </main>
            </>
          )}
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
