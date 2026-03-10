import { useState, useEffect } from 'react';
import { Brain, CheckSquare, Clock, Target, TrendingUp, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import NexusOwl from '../components/common/NexusOwl';
import PremiumModal from '../components/PremiumModal';
import { API_URL } from '../config';
import './Analytics.css';

const Analytics = ({ user }) => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState(30);
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  useEffect(() => {
    fetchAnalytics();
  }, [user, period]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/analytics`, {
        params: { userId: user, days: period }
      });
      
      if (response.data.analytics) {
        setAnalytics(response.data.analytics);
      } else {
        setAnalytics(null);
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container analytics-page">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Analyzing your patterns...</p>
        </div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="page-container analytics-page">
        <div className="empty-state">
          <NexusOwl state="thinking" size="large" />
          <h2>Not enough data yet</h2>
          <p>Log more activities to see your productivity insights!</p>
          <p className="hint">We need at least 5 activities to generate analytics</p>
        </div>
      </div>
    );
  }

  const { archetype, categoryBreakdown, hourlyHeatmap, effectivenessTimeline, metrics } = analytics;

  const getProductivityScore = () => {
    if (!metrics) return 0;
    const { avgEffectiveness, flowStateRate } = metrics;
    const score = Math.round((avgEffectiveness / 5 * 70) + (flowStateRate * 0.3));
    return Math.min(100, Math.max(0, score));
  };

  return (
    <div className="page-container analytics-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Your productivity insights</p>
        </div>
        <div className="period-selector">
          <button 
            className={period === 7 ? 'active' : ''} 
            onClick={() => setPeriod(7)}
          >
            7 Days
          </button>
          <button 
            className={period === 30 ? 'active' : ''} 
            onClick={() => setPeriod(30)}
          >
            30 Days
          </button>
          <button 
            className={period === 90 ? 'active' : ''} 
            onClick={() => setPeriod(90)}
          >
            90 Days
          </button>
        </div>
      </div>

      {/* Productivity Score Card - NUEVO */}
      <motion.div 
        className="productivity-score-card"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="score-content">
          <div className="score-info">
            <h2>Productivity Score</h2>
            <p>Based on your effectiveness and flow rate</p>
          </div>
          <div className="score-ring-container">
            <svg className="score-ring" viewBox="0 0 120 120">
              <circle
                className="score-ring-bg"
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="var(--border-color)"
                strokeWidth="8"
              />
              <circle
                className="score-ring-progress"
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="url(#scoreGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(getProductivityScore() / 100) * 339.292} 339.292`}
                transform="rotate(-90 60 60)"
              />
              <defs>
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="score-value">
              <span className="score-number">{getProductivityScore()}</span>
              <span className="score-max">/100</span>
            </div>
          </div>
          <div className="score-trend">
            <TrendingUp size={20} />
            <span>+8% vs last period</span>
          </div>
        </div>
      </motion.div>

      {/* Cognitive Archetype */}
      <motion.div 
        className="archetype-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="archetype-header">
          <Brain size={24} />
          <h2>Cognitive Archetype</h2>
        </div>
        <div className="archetype-content">
          <div className="archetype-main">
            <div className="archetype-owl">
              <NexusOwl state="focused" size="xlarge" />
            </div>
            <div className="archetype-info">
              <h3>{archetype.archetype}</h3>
              <div className="confidence-bar">
                <div className="confidence-label">
                  <span>Confidence</span>
                  <span>{Math.round(archetype.confidence * 100)}%</span>
                </div>
                <div className="confidence-progress">
                  <div 
                    className="confidence-fill" 
                    style={{ width: `${archetype.confidence * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="insights-container">
            <h4>Key Insights</h4>
            <ul className="insights-list">
              {archetype.insights.map((insight, index) => (
                <li key={index}>
                  <Zap size={16} />
                  <span>{insight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Metrics Grid */}
      <div className="metrics-grid">
        <MetricCard
          icon={CheckSquare}
          label="Tasks Completed"
          value={metrics.completedTasks}
          trend="+12% vs last period"
          color="#3b82f6"
        />
        <MetricCard
          icon={Clock}
          label="Avg Session Length"
          value={`${metrics.avgSessionLength} min`}
          trend="5 min longer"
          color="#8b5cf6"
        />
        <MetricCard
          icon={Target}
          label="Effectiveness"
          value={`${metrics.avgEffectiveness.toFixed(1)}/5.0`}
          trend="+0.3 points"
          color="#10b981"
        />
        <MetricCard
          icon={TrendingUp}
          label="Flow State Rate"
          value={`${metrics.flowStateRate}%`}
          trend="+8%"
          color="#f59e0b"
        />
      </div>

      {/* Hourly Heatmap */}
      <div className="chart-card">
        <h3>Peak Performance Hours</h3>
        <div className="heatmap-container">
          {Object.entries(hourlyHeatmap).sort(([a], [b]) => Number(a) - Number(b)).map(([hour, score]) => (
            <div key={hour} className="heatmap-bar">
              <div className="heatmap-label">{formatHour(hour)}</div>
              <div className="heatmap-bar-bg">
                <div 
                  className="heatmap-bar-fill" 
                  style={{ 
                    width: `${(score / 5) * 100}%`,
                    background: getHeatmapColor(score)
                  }}
                />
              </div>
              <div className="heatmap-value">{score.toFixed(1)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="chart-card">
        <h3>Activity Distribution</h3>
        <div className="category-breakdown">
          {Object.entries(categoryBreakdown).map(([category, data]) => (
            <div key={category} className="category-item">
              <div className="category-header">
                <span className="category-name">{getCategoryIcon(category)} {category}</span>
                <span className="category-percentage">{data.percentage}%</span>
              </div>
              <div className="category-bar">
                <div 
                  className="category-fill" 
                  style={{ 
                    width: `${data.percentage}%`,
                    background: getCategoryColor(category)
                  }}
                />
              </div>
              <div className="category-count">{data.count} sessions</div>
            </div>
          ))}
        </div>
      </div>

      {/* Effectiveness Timeline */}
      {effectivenessTimeline && effectivenessTimeline.length > 0 && (
        <div className="chart-card chart-card-large">
          <h3>Effectiveness Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={effectivenessTimeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis 
                dataKey="date" 
                stroke="var(--text-secondary)"
                tickFormatter={(date) => {
                  const d = new Date(date);
                  return `${d.getMonth() + 1}/${d.getDate()}`;
                }}
              />
              <YAxis 
                stroke="var(--text-secondary)"
                domain={[0, 5]}
                ticks={[0, 1, 2, 3, 4, 5]}
              />
              <Tooltip 
                contentStyle={{ 
                  background: 'var(--glass-bg)', 
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px'
                }}
                formatter={(value) => [`${value.toFixed(1)}/5.0`, 'Effectiveness']}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="avgScore" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={{ fill: '#10b981', r: 5 }}
                activeDot={{ r: 7 }}
                name="Effectiveness Score"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Advanced Analytics Coming Soon */}
      <div className="coming-soon-card">
        <div className="coming-soon-icon">📊</div>
        <h3>Advanced Analytics Coming Soon</h3>
        <p>Charts, graphs, and detailed insights</p>
      </div>

      {/* Promotional Banner */}
      <motion.div 
        className="promo-banner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="promo-content">
          <div className="promo-icon">🚀</div>
          <div className="promo-text">
            <h4>Unlock Premium Features</h4>
            <p>Get advanced AI insights, custom reports, and priority support</p>
          </div>
          <button className="promo-btn" onClick={() => setShowPremiumModal(true)}>
            Upgrade Now
          </button>
        </div>
      </motion.div>

      {/* Premium Modal */}
      <PremiumModal 
        isOpen={showPremiumModal} 
        onClose={() => setShowPremiumModal(false)} 
      />
    </div>
  );
};

// Helper Components
const MetricCard = ({ icon: Icon, label, value, trend, color }) => (
  <motion.div 
    className="metric-card"
    whileHover={{ scale: 1.02, y: -4 }}
  >
    <div className="metric-icon" style={{ color }}>
      <Icon size={24} />
    </div>
    <div className="metric-content">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      <div className="metric-trend">{trend}</div>
    </div>
  </motion.div>
);

// Helper Functions
const formatHour = (hour) => {
  const h = Number(hour);
  if (h === 0) return '12 AM';
  if (h < 12) return `${h} AM`;
  if (h === 12) return '12 PM';
  return `${h - 12} PM`;
};

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return `${date.getMonth() + 1}/${date.getDate()}`;
};

const getHeatmapColor = (score) => {
  if (score >= 4) return 'linear-gradient(135deg, #10b981, #059669)';
  if (score >= 3) return 'linear-gradient(135deg, #3b82f6, #2563eb)';
  if (score >= 2) return 'linear-gradient(135deg, #f59e0b, #d97706)';
  return 'linear-gradient(135deg, #ef4444, #dc2626)';
};

const getCategoryColor = (category) => {
  const colors = {
    'DEEP_FOCUS': '#3b82f6',
    'REACTIVE': '#f59e0b',
    'BATCH_PROCESSING': '#8b5cf6',
    'CREATIVE': '#ec4899',
    'LIGHT_TASKS': '#10b981'
  };
  return colors[category] || '#6b7280';
};

const getCategoryIcon = (category) => {
  const icons = {
    'DEEP_FOCUS': '🧠',
    'REACTIVE': '⚡',
    'BATCH_PROCESSING': '📦',
    'CREATIVE': '🎨',
    'LIGHT_TASKS': '✅'
  };
  return icons[category] || '📋';
};

export default Analytics;
