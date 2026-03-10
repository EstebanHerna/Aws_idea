import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Brain, Sparkles } from 'lucide-react';
import { toast } from 'react-hot-toast';
import NexusOwl from '../components/common/NexusOwl';
import { DEMO_USERS } from '../config';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simple authentication check
    const user = DEMO_USERS.find(
      u => u.email === email && u.password === password
    );

    if (user) {
      // Save user to localStorage
      localStorage.setItem('nexusmind-user', JSON.stringify(user));
      toast.success(`Welcome back, ${user.name}! 🎉`);
      // Force page reload to trigger App.jsx useEffect
      window.location.href = '/dashboard';
    } else {
      toast.error('Invalid credentials. Try demo@nexusmind.ai / Esteban');
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    const user = DEMO_USERS[0];
    localStorage.setItem('nexusmind-user', JSON.stringify(user));
    toast.success(`Welcome, ${user.name}! 🎉`);
    // Force page reload to trigger App.jsx useEffect
    window.location.href = '/dashboard';
  };

  return (
    <div className="login-page">
      {/* Animated Background */}
      <div className="login-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      {/* Left Panel - Epic Design */}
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

      {/* Login Card */}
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
            AI-Powered Cognitive Load Balancer
          </p>
        </div>

        {/* Form */}
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>
              <Mail size={18} />
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              autoComplete="off"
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
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              autoComplete="off"
            />
          </div>

          <motion.button
            type="submit"
            className="btn-login"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? (
              <div className="spinner-small"></div>
            ) : (
              <>
                <Sparkles size={18} />
                Sign In to Dashboard
              </>
            )}
          </motion.button>

          <div className="login-divider">
            <span>or</span>
          </div>

          <motion.button
            type="button"
            className="btn-demo"
            onClick={handleDemoLogin}
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Sparkles size={18} />
            Try Demo Account
          </motion.button>
        </form>

        {/* Info */}
        <div className="login-info">
          <p>🧠 Optimize your cognitive performance</p>
          <p>📊 Track productivity patterns with AI</p>
          <p>⚡ Smart task recommendations</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
