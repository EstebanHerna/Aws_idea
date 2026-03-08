import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Sparkles, Zap, ArrowRight } from 'lucide-react';
import './LoginScreen.css';

function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return;

    setIsLoading(true);
    setTimeout(() => {
      onLogin(username.trim());
    }, 800);
  };

  return (
    <div className="login-screen">
      <div className="login-animated-bg">
        <div className="login-orb login-orb-1"></div>
        <div className="login-orb login-orb-2"></div>
        <div className="login-orb login-orb-3"></div>
        <div className="login-orb login-orb-4"></div>
      </div>

      <motion.div
        className="login-container"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="login-logo"
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          <div className="login-logo-icon">
            <Brain size={48} />
            <Sparkles className="sparkle-1" size={20} />
            <Zap className="sparkle-2" size={16} />
          </div>
          <h1>NexusMind</h1>
          <p className="login-tagline">Personal Cognitive Load Balancer</p>
        </motion.div>

        <motion.form
          className="login-form"
          onSubmit={handleSubmit}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="login-form-group">
            <label htmlFor="username">Enter your name to begin</label>
            <input
              id="username"
              type="text"
              placeholder="Your name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
              disabled={isLoading}
            />
          </div>

          <motion.button
            type="submit"
            className="login-btn"
            disabled={!username.trim() || isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isLoading ? (
              <>
                <div className="login-spinner"></div>
                Loading...
              </>
            ) : (
              <>
                Get Started
                <ArrowRight size={20} />
              </>
            )}
          </motion.button>
        </motion.form>

        <motion.div
          className="login-features"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="login-feature">
            <span className="feature-icon">🧠</span>
            <span>AI-Powered Briefings</span>
          </div>
          <div className="login-feature">
            <span className="feature-icon">⚡</span>
            <span>Smart Recommendations</span>
          </div>
          <div className="login-feature">
            <span className="feature-icon">📊</span>
            <span>Activity Tracking</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default LoginScreen;
