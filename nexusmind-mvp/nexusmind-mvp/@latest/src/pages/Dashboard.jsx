import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckSquare, Star, Calendar, TrendingUp, Plus, Zap, Target, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { useStore } from '../store/useStore';
import NexusOwl from '../components/common/NexusOwl';
import RecommendationWidget from '../components/cognitive/RecommendationWidget';
import BriefingCardEnhanced from '../components/BriefingCardEnhanced';
import ActivityCapture from '../components/cognitive/ActivityCapture';
import { API_URL } from '../config';
import './Dashboard.css';

const Dashboard = ({ user }) => {
  const navigate = useNavigate();
  const [briefings, setBriefings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showActivityCapture, setShowActivityCapture] = useState(false);
  const [showFabMenu, setShowFabMenu] = useState(false);
  const { favorites } = useStore();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  useEffect(() => {
    fetchBriefings();
  }, [user]);

  const fetchBriefings = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/briefings?userId=${user}`);
      setBriefings(response.data.briefings || []);
    } catch (error) {
      console.error('Error fetching briefings:', error);
      toast.error('Failed to load briefings');
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      icon: CheckSquare,
      label: 'Total Tasks',
      value: briefings.length,
      trend: '+3 this week',
      color: '#3b82f6',
      onClick: () => navigate('/tasks')
    },
    {
      icon: Star,
      label: 'Favorites',
      value: favorites.length,
      color: '#f59e0b',
      onClick: () => navigate('/tasks?filter=favorites')
    },
    {
      icon: Calendar,
      label: 'This Month',
      value: briefings.filter(b => {
        const date = new Date(b.createAt || b.createdAt);
        const now = new Date();
        return date.getMonth() === now.getMonth();
      }).length,
      color: '#8b5cf6',
      onClick: () => navigate('/analytics?period=month')
    },
    {
      icon: TrendingUp,
      label: 'Productivity',
      value: '89%',
      trend: '+5%',
      color: '#10b981',
      onClick: () => navigate('/analytics')
    }
  ];

  return (
    <div className="page-container dashboard">
      {/* Hero Section */}
      <motion.div 
        className="hero-section"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="hero-content">
          <h1 className="hero-greeting">{getGreeting()}, {user}!</h1>
          <p className="hero-time">{getCurrentTime()}</p>
        </div>
        <div className="hero-owl">
          <NexusOwl state="focused" size="large" />
        </div>
      </motion.div>

      {/* Right Now Widget */}
      <motion.div 
        className="right-now-widget"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="widget-header">
          <Zap size={20} />
          <h3>Right Now</h3>
        </div>
        <div className="widget-content">
          <div className="current-focus">
            <Target size={18} />
            <span>Focus Mode: Deep Work</span>
          </div>
          <div className="current-time-block">
            <Clock size={18} />
            <span>Peak Performance Hours (9-11 AM)</span>
          </div>
          <button className="btn-widget" onClick={() => navigate('/analytics')}>
            View Full Analytics →
          </button>
        </div>
      </motion.div>

      <div className="page-header">
        <div>
          <h2 className="page-title">Overview</h2>
          <p className="page-subtitle">Your productivity at a glance</p>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={stat.onClick}
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="stat-icon" style={{ color: stat.color }}>
              <stat.icon size={24} />
            </div>
            <div className="stat-content">
              <div className="stat-label">{stat.label}</div>
              <div className="stat-value">{stat.value}</div>
              {stat.trend && <div className="stat-trend">{stat.trend}</div>}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recommendation Widget */}
      <RecommendationWidget userId={user} />

      {/* Recent Tasks */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2>Recent Tasks</h2>
          <button className="btn-primary" onClick={() => navigate('/tasks')}>
            View All
          </button>
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading tasks...</p>
          </div>
        ) : briefings.length === 0 ? (
          <div className="empty-state">
            <NexusOwl state="resting" size="large" />
            <h2>No tasks yet</h2>
            <p>Start by generating a demo briefing or logging an activity</p>
          </div>
        ) : (
          <div className="briefings-grid">
            {briefings.slice(0, 6).map((briefing, index) => (
              <BriefingCardEnhanced
                key={briefing.createAt || index}
                briefing={briefing}
                index={index}
              />
            ))}
          </div>
        )}
      </div>

      {/* FAB Button with Menu */}
      <div className="fab-container">
        <AnimatePresence>
          {showFabMenu && (
            <motion.div 
              className="fab-menu"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
            >
              <button 
                className="fab-menu-item"
                onClick={() => {
                  setShowActivityCapture(true);
                  setShowFabMenu(false);
                }}
              >
                <Zap size={20} />
                <span>Log Activity</span>
              </button>
              <button 
                className="fab-menu-item"
                onClick={() => {
                  navigate('/tasks');
                  setShowFabMenu(false);
                }}
              >
                <Target size={20} />
                <span>View Tasks</span>
              </button>
              <button 
                className="fab-menu-item"
                onClick={() => {
                  navigate('/calendar');
                  setShowFabMenu(false);
                }}
              >
                <Calendar size={20} />
                <span>Calendar</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        
        <motion.button
          className={`fab ${showFabMenu ? 'fab-active' : ''}`}
          onClick={() => setShowFabMenu(!showFabMenu)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{
            rotate: showFabMenu ? 45 : 0,
            boxShadow: showFabMenu 
              ? '0 8px 32px rgba(59, 130, 246, 0.6)'
              : [
                  '0 8px 24px rgba(16, 185, 129, 0.4)',
                  '0 8px 32px rgba(59, 130, 246, 0.6)',
                  '0 8px 24px rgba(16, 185, 129, 0.4)'
                ]
          }}
          transition={{
            duration: showFabMenu ? 0.2 : 2,
            repeat: showFabMenu ? 0 : Infinity,
            ease: "easeInOut"
          }}
        >
          <Plus size={24} />
        </motion.button>
      </div>

      {/* Activity Capture Modal */}
      <AnimatePresence>
        {showActivityCapture && (
          <ActivityCapture
            userId={user}
            onClose={() => setShowActivityCapture(false)}
            onSubmit={() => setShowActivityCapture(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
