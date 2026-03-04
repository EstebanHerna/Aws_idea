import { FileText, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import './EmptyState.css';

function EmptyState({ onGenerateDemo }) {
  return (
    <motion.div
      className="empty-state-enhanced"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="empty-icon"
        animate={{ 
          y: [0, -10, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ 
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <FileText size={80} strokeWidth={1.5} />
      </motion.div>
      
      <h2>No briefings yet</h2>
      <p>Get started by generating your first AI-powered meeting briefing</p>
      
      <motion.button
        className="generate-demo-btn"
        onClick={onGenerateDemo}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Sparkles size={20} />
        Generate Demo Briefing
      </motion.button>

      <div className="empty-features">
        <div className="feature-item">
          <div className="feature-icon">✨</div>
          <div className="feature-text">AI-powered summaries</div>
        </div>
        <div className="feature-item">
          <div className="feature-icon">📊</div>
          <div className="feature-text">Smart insights</div>
        </div>
        <div className="feature-item">
          <div className="feature-icon">⚡</div>
          <div className="feature-text">Instant generation</div>
        </div>
      </div>
    </motion.div>
  );
}

export default EmptyState;
