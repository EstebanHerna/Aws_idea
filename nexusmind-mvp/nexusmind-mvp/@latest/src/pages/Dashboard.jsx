import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckSquare, Star, Calendar, TrendingUp, Zap, Target, Clock, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { useStore } from '../store/useStore';
import NexusOwl from '../components/common/NexusOwl';
import RecommendationWidget from '../components/cognitive/RecommendationWidget';
import { API_URL } from '../config';
import './Dashboard.css';

const Dashboard = ({ user }) => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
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
    fetchTasks();
  }, [user]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/tasks?userId=${user}`);
      setTasks(response.data.tasks || []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      icon: CheckSquare,
      label: 'Total Tasks',
      value: tasks.length,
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
      value: tasks.filter(t => {
        const date = new Date(t.createdAt || t.createAt);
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
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <NexusOwl state="resting" size="large" />
            <h2>No tasks yet</h2>
            <p>Start by creating your first task or logging an activity</p>
          </div>
        ) : (
          <div className="tasks-grid">
            {tasks.slice(0, 6).map((task, index) => (
              <TaskCard
                key={task.id || index}
                task={task}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Task Card Component for Dashboard
const TaskCard = ({ task, index }) => {
  const navigate = useNavigate();
  
  const categories = {
    'DEEP_FOCUS': { label: '🧠 Deep Focus', color: '#3b82f6' },
    'REACTIVE': { label: '⚡ Reactive', color: '#f59e0b' },
    'BATCH_PROCESSING': { label: '📦 Batch Processing', color: '#8b5cf6' },
    'CREATIVE': { label: '🎨 Creative', color: '#ec4899' },
    'LIGHT_TASKS': { label: '✅ Light Tasks', color: '#10b981' }
  };

  const getDifficultyColor = (difficulty) => {
    const colors = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];
    return colors[difficulty - 1] || '#6b7280';
  };

  return (
    <motion.div
      className="task-card-dashboard"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={() => navigate('/tasks')}
    >
      <div className="task-card-header">
        <h3 className="task-title">{task.activity}</h3>
        <button className="task-start-btn">
          <Play size={16} />
        </button>
      </div>

      <div className="task-meta">
        <span 
          className="task-difficulty"
          style={{ backgroundColor: `${getDifficultyColor(task.difficulty)}20`, color: getDifficultyColor(task.difficulty) }}
        >
          Level {task.difficulty}
        </span>
        <span 
          className="task-category"
          style={{ backgroundColor: `${categories[task.category]?.color}20`, color: categories[task.category]?.color }}
        >
          {categories[task.category]?.label}
        </span>
      </div>

      <div className="task-schedule">
        <Calendar size={16} />
        <span>
          {task.assignedTime ? new Date(task.assignedTime).toLocaleString() : 'Scheduling...'}
        </span>
      </div>
    </motion.div>
  );
};

export default Dashboard;
