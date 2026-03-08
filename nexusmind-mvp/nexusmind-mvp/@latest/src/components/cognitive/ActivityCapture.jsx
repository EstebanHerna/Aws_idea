import { useState } from 'react';
import { X, Check, Brain } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { API_URL } from '../../config';
import './ActivityCapture.css';

const CATEGORY_OPTIONS = [
  { value: 'DEEP_FOCUS', label: 'Deep Focus', emoji: '🧠', desc: 'Coding, writing, analysis' },
  { value: 'REACTIVE', label: 'Meetings', emoji: '⚡', desc: 'Calls, presentations' },
  { value: 'BATCH_PROCESSING', label: 'Batch Tasks', emoji: '📧', desc: 'Emails, admin work' },
  { value: 'CREATIVE', label: 'Creative', emoji: '🎨', desc: 'Brainstorming, design' },
  { value: 'MAINTENANCE', label: 'Light Tasks', emoji: '🔧', desc: 'Organization, setup' },
];

function ActivityCapture({ onClose, onSubmit, userId }) {
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [duration, setDuration] = useState(60);
  const [effectiveness, setEffectiveness] = useState(3);
  const [flowState, setFlowState] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!description.trim()) return;

    setSubmitting(true);

    try {
      await axios.post(`${API_URL}/activities`, {
        userId: userId || 'demo-user',
        description: description.trim(),
        category: category || undefined,
        duration,
        effectivenessScore: effectiveness,
        flowState,
        source: 'manual_checkin'
      });

      toast.success('Activity logged successfully! 🎉', {
        duration: 3000,
        icon: '✅'
      });
      
      // Auto-close modal after success
      setTimeout(() => {
        onSubmit?.();
        onClose();
      }, 500);
    } catch (error) {
      console.error('Failed to log activity:', error);
      toast.error('Failed to log activity. Please try again.', {
        duration: 4000,
        icon: '❌'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="activity-modal"
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-header">
            <div className="header-left">
              <Brain size={24} className="header-icon" />
              <h2>Log Activity</h2>
            </div>
            <button onClick={onClose} className="close-btn" aria-label="Close">
              <X size={20} />
            </button>
          </div>

          <div className="modal-body">
            <div className="form-group">
              <label>What were you doing?</label>
              <input
                type="text"
                placeholder="e.g., Coding NexusMind features, Team standup, Email cleanup"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="text-input"
                autoFocus
              />
            </div>

            <div className="form-group">
              <label>Category <span className="label-hint">(auto-detected if blank)</span></label>
              <div className="category-grid">
                {CATEGORY_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    className={`category-btn ${category === opt.value ? 'active' : ''}`}
                    onClick={() => setCategory(category === opt.value ? '' : opt.value)}
                  >
                    <span className="emoji">{opt.emoji}</span>
                    <div className="category-text">
                      <span className="label">{opt.label}</span>
                      <span className="desc">{opt.desc}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Duration: <strong>{duration} minutes</strong></label>
              <input
                type="range"
                min="5"
                max="240"
                step="5"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="slider"
              />
              <div className="slider-labels">
                <span>5 min</span>
                <span>240 min</span>
              </div>
            </div>

            <div className="form-group">
              <label>How effective were you?</label>
              <div className="star-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    className={`star ${star <= effectiveness ? 'active' : ''}`}
                    onClick={() => setEffectiveness(star)}
                    aria-label={`${star} stars`}
                  >
                    ⭐
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={flowState}
                  onChange={(e) => setFlowState(e.target.checked)}
                />
                <span>I was in a flow state ("in the zone")</span>
              </label>
            </div>
          </div>

          <div className="modal-footer">
            <button onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!description.trim() || submitting}
              className="btn-primary"
            >
              {submitting ? (
                <>
                  <div className="btn-spinner"></div>
                  Logging...
                </>
              ) : (
                <>
                  Log Activity
                  <Check size={16} />
                </>
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default ActivityCapture;
