import { motion } from 'framer-motion';
import './CategorySelector.css';

const CategorySelector = ({ value, onChange, label = "Category" }) => {
  const categories = [
    { value: 'DEEP_FOCUS', label: 'Deep Focus', emoji: '🧠', color: '#3b82f6', description: 'Complex tasks requiring sustained attention' },
    { value: 'REACTIVE', label: 'Reactive', emoji: '⚡', color: '#f59e0b', description: 'Quick responses and urgent tasks' },
    { value: 'BATCH_PROCESSING', label: 'Batch Processing', emoji: '📦', color: '#8b5cf6', description: 'Repetitive tasks done in batches' },
    { value: 'CREATIVE', label: 'Creative', emoji: '🎨', color: '#ec4899', description: 'Brainstorming and creative work' },
    { value: 'LIGHT_TASKS', label: 'Light Tasks', emoji: '✅', color: '#10b981', description: 'Simple, low-effort activities' }
  ];

  return (
    <div className="category-selector">
      <label className="category-label">{label}</label>
      <div className="category-options">
        {categories.map((category, index) => (
          <motion.button
            key={category.value}
            type="button"
            className={`category-option ${value === category.value ? 'active' : ''}`}
            onClick={() => onChange(category.value)}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            style={{
              '--category-color': category.color,
              '--category-glow': `${category.color}40`
            }}
          >
            <div className="category-content">
              <span className="category-emoji">{category.emoji}</span>
              <div className="category-info">
                <span className="category-text">{category.label}</span>
                <span className="category-description">{category.description}</span>
              </div>
            </div>
            {value === category.value && (
              <motion.div
                className="category-selected-indicator"
                layoutId="category-indicator"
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

export default CategorySelector;