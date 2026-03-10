import { motion } from 'framer-motion';
import './DifficultySelector.css';

const DifficultySelector = ({ value, onChange, label = "Difficulty" }) => {
  const levels = [
    { value: 1, label: 'Very Easy', color: '#10b981', emoji: '😌', description: 'Light tasks, minimal effort' },
    { value: 2, label: 'Easy', color: '#3b82f6', emoji: '🙂', description: 'Simple tasks, low complexity' },
    { value: 3, label: 'Medium', color: '#f59e0b', emoji: '😐', description: 'Moderate effort required' },
    { value: 4, label: 'Hard', color: '#ef4444', emoji: '😤', description: 'Challenging, high focus needed' },
    { value: 5, label: 'Very Hard', color: '#8b5cf6', emoji: '🔥', description: 'Maximum effort, deep focus' }
  ];

  return (
    <div className="difficulty-selector">
      <label className="difficulty-label">{label}</label>
      <div className="difficulty-options">
        {levels.map((level) => (
          <motion.button
            key={level.value}
            type="button"
            className={`difficulty-option ${value === level.value ? 'active' : ''}`}
            onClick={() => onChange(level.value)}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: level.value * 0.05 }}
            style={{
              '--level-color': level.color,
              '--level-glow': `${level.color}40`
            }}
          >
            <div className="difficulty-content">
              <span className="difficulty-emoji">{level.emoji}</span>
              <div className="difficulty-info">
                <span className="difficulty-number">{level.value}</span>
                <span className="difficulty-text">{level.label}</span>
              </div>
            </div>
            <div className="difficulty-description">{level.description}</div>
            {value === level.value && (
              <motion.div
                className="difficulty-selected-indicator"
                layoutId="difficulty-indicator"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default DifficultySelector;