import { motion } from 'framer-motion';
import './SkeletonLoader.css';

function SkeletonLoader({ count = 6 }) {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: count }).map((_, index) => (
        <motion.div
          key={index}
          className="skeleton-card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        >
          <div className="skeleton-header">
            <div className="skeleton-title"></div>
            <div className="skeleton-icon"></div>
          </div>
          <div className="skeleton-meta">
            <div className="skeleton-text short"></div>
            <div className="skeleton-text short"></div>
          </div>
          <div className="skeleton-body">
            <div className="skeleton-text"></div>
            <div className="skeleton-text"></div>
            <div className="skeleton-text medium"></div>
          </div>
          <div className="skeleton-footer">
            <div className="skeleton-badge"></div>
            <div className="skeleton-actions">
              <div className="skeleton-action"></div>
              <div className="skeleton-action"></div>
              <div className="skeleton-action"></div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default SkeletonLoader;
