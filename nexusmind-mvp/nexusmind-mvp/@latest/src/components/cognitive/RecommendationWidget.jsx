import { useState, useEffect } from 'react';
import { Lightbulb, Clock, Target, RefreshCw, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { API_URL } from '../../config';
import './RecommendationWidget.css';

function RecommendationWidget({ userId }) {
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecommendation();
    const interval = setInterval(fetchRecommendation, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, [userId]);

  const fetchRecommendation = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/recommendations?userId=${userId}`);
      setRecommendation(response.data);
    } catch (error) {
      console.error('Failed to fetch recommendation:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <motion.div
        className="recommendation-widget loading"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <RefreshCw size={20} className="spin" />
        <span>Loading recommendation...</span>
      </motion.div>
    );
  }

  if (!recommendation) return null;

  const confidenceColor =
    recommendation.confidence > 0.7 ? '#10b981' :
    recommendation.confidence > 0.4 ? '#f59e0b' : '#6b7280';

  return (
    <motion.div
      className="recommendation-widget"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="widget-glow"></div>
      
      <div className="widget-header">
        <Lightbulb size={20} />
        <span>AI Recommendation</span>
        <Zap size={16} className="pulse-icon" />
      </div>

      <div className="widget-content">
        <h3>{recommendation.recommendation}</h3>

        {recommendation.confidence > 0 && (
          <div className="confidence-indicator">
            <div className="confidence-label">Confidence</div>
            <div className="confidence-bar">
              <motion.div
                className="confidence-fill"
                initial={{ width: 0 }}
                animate={{ width: `${recommendation.confidence * 100}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                style={{ backgroundColor: confidenceColor }}
              />
            </div>
            <div className="confidence-value">
              {Math.round(recommendation.confidence * 100)}%
            </div>
          </div>
        )}

        {recommendation.idealDuration && (
          <div className="meta-info">
            <Clock size={16} />
            <span>Ideal: {recommendation.idealDuration} min</span>
          </div>
        )}

        {recommendation.reasoning && recommendation.reasoning.length > 0 && (
          <div className="reasoning-list">
            {recommendation.reasoning.map((reason, i) => (
              <motion.div
                key={i}
                className="reason-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Target size={14} />
                <span>{reason}</span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default RecommendationWidget;
