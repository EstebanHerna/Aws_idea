import { FileText, Star, TrendingUp, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import './StatsBar.css';

function StatsBar({ briefings }) {
  const { favorites } = useStore();

  const stats = [
    {
      icon: FileText,
      label: 'Total Briefings',
      value: briefings.length,
      color: 'var(--primary-color)'
    },
    {
      icon: Star,
      label: 'Favorites',
      value: favorites.length,
      color: 'var(--warning-color)'
    },
    {
      icon: Calendar,
      label: 'This Month',
      value: briefings.filter(b => {
        const date = new Date(b.createAt || b.createdAt);
        const now = new Date();
        return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
      }).length,
      color: 'var(--success-color)'
    },
    {
      icon: TrendingUp,
      label: 'Latest',
      value: briefings.length > 0 
        ? new Date(briefings[0].createAt || briefings[0].createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        : 'N/A',
      color: 'var(--info-color)'
    }
  ];

  return (
    <div className="stats-bar-enhanced">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          className="stat-card-enhanced"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          whileHover={{ y: -4, scale: 1.02 }}
        >
          <div className="stat-icon" style={{ color: stat.color }}>
            <stat.icon size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default StatsBar;
