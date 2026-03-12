import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Brain, Sparkles, AlertTriangle, User } from 'lucide-react';
import { toast } from 'react-hot-toast';
import NexusOwl from '../components/common/NexusOwl';
import authService from '../services/authService';
import './Login.css';

const Login = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        // Login
        await authService.login(email, password);
        toast.success('Welcome back! 🎉');
      } else {
        // Register
        await authService.register(name, email, password);
        toast.success('Account created successfully! 🎉');
      }
      
      // Call callback to update App state
      if (onLoginSuccess) {
        onLoginSuccess();
      }
      
      // Navigate to dashboard
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const errorMessage = err.message || 'Authentication failed. Please try again.';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setName('');
    setEmail('');
    setPassword('');
  };

  return (
    <div className="login-page">
      {/* Animated Background */}
      <div className="login-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      {/* Left Panel */}
      <motion.div 
        className="login-left-panel"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="panel-content">
          <div className="panel-logo">
            <NexusOwl state="focused" size="xlarge" />
            <h2>NexusMind</h2>
          </div>
          
          <div className="panel-features">
            <motion.div 
              className="feature-item"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="feature-icon">🧠</div>
              <div className="feature-text">
                <h3>AI-Powered Insights</h3>
                <p>Understand your cognitive patterns with advanced analytics</p>
              </div>
            </motion.div>

            <motion.div 
              className="feature-item"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="feature-icon">📊</div>
              <div className="feature-text">
                <h3>Real-Time Analytics</h3>
                <p>Track your productivity and optimize your workflow</p>
              </div>
            </motion.div>

            <motion.div 
              className="feature-item"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <div className="feature-icon">⚡</div>
              <div className="feature-text">
                <h3>Smart Recommendations</h3>
                <p>Get personalized suggestions based on your work patterns</p>
              </div>
            </motion.div>

            <motion.div 
              className="feature-item"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <div className="feature-icon">🎯</div>
              <div className="feature-text">
                <h3>Peak Performance</h3>
                <p>Identify your best hours and maximize effectiveness</p>
              </div>
            </motion.div>
          </div>

          <div className="panel-stats">
            <div className="stat-item">
              <span className="stat-value">10K+</span>
              <span className="stat-label">Active Users</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">94%</span>
              <span className="stat-label">Satisfaction</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">2.5x</span>
              <span className="stat-label">Productivity Boost</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Login/Register Card */}
      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Logo Section */}
        <div className="login-header">
          <div className="login-owl">
            <NexusOwl state="focused" size="xlarge" />
          </div>
          <h1 className="login-title">
            <Brain size={32} />
            NexusMind
          </h1>
          <p className="login-subtitle">
            {isLogin ? 'Welcome Back!' : 'Create Your Account'}
          </p>
        </div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              className="error-banner"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <AlertTriangle size={18} />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form */}
        <form className="login-form" onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {!isLogin && (
              <motion.div
                className="form-group"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <label>
                  <User size={18} />
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError('');
                  }}
                  placeholder="Enter your full name"
                  required={!isLogin}
                  autoComplete="name"
                  disabled={loading}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="form-group">
            <label>
              <Mail size={18} />
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              placeholder="Enter your email"
              required
              autoComplete="email"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>
              <Lock size={18} />
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder={isLogin ? 'Enter your password' : 'Create a password (min 6 characters)'}
              required
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              disabled={loading}
            />
          </div>

          <motion.button
            type="submit"
            className="btn-login"
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
          >
            {loading ? (
              <div className="spinner-small"></div>
            ) : (
              <>
                <Sparkles size={18} />
                {isLogin ? 'Sign In' : 'Create Account'}
              </>
            )}
          </motion.button>

          <div className="login-divider">
            <span>or</span>
          </div>

          <motion.button
            type="button"
            className="btn-toggle-mode"
            onClick={toggleMode}
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Sign In'}
          </motion.button>
        </form>

        {/* Info */}
        <div className="login-info">
          <p>🔒 Secure authentication</p>
          <p>🧠 Optimize your cognitive performance</p>
          <p>📊 Track productivity patterns with AI</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
