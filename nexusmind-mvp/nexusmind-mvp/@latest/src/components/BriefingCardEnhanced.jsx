import { Star, Download, Share2, Eye, Calendar, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { exportBriefingAsPDF } from '../utils/exportPDF';
import TaskTimer from './TaskTimer';
import toast from 'react-hot-toast';
import './BriefingCardEnhanced.css';

function BriefingCardEnhanced({ briefing, index }) {
  const { favorites, toggleFavorite, setSelectedBriefing } = useStore();
  const briefingId = briefing.createAt || briefing.createdAt;
  const isFavorite = favorites.includes(briefingId);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleExport = async (e) => {
    e.stopPropagation();
    try {
      await exportBriefingAsPDF(briefing);
      toast.success('Briefing exported as PDF!');
    } catch (error) {
      toast.error('Failed to export PDF');
    }
  };

  const handleShare = async (e) => {
    e.stopPropagation();
    if (navigator.share) {
      try {
        await navigator.share({
          title: briefing.meetingTitle,
          text: briefing.briefing?.substring(0, 200) + '...',
        });
        toast.success('Shared successfully!');
      } catch (error) {
        if (error.name !== 'AbortError') {
          toast.error('Failed to share');
        }
      }
    } else {
      navigator.clipboard.writeText(briefing.briefing || '');
      toast.success('Copied to clipboard!');
    }
  };

  const handleFavorite = (e) => {
    e.stopPropagation();
    toggleFavorite(briefingId);
    toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites', {
      icon: isFavorite ? '💔' : '⭐'
    });
  };

  return (
    <motion.div
      className="briefing-card-enhanced"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={() => setSelectedBriefing(briefing)}
    >
      <div className="card-glow"></div>
      
      <div className="card-header-enhanced">
        <div className="card-title-section">
          <h3 className="card-title">{briefing.meetingTitle}</h3>
          <div className="card-meta">
            <span className="meta-item">
              <Calendar size={14} />
              {formatDate(briefing.meetingTime)}
            </span>
            <span className="meta-item">
              <Clock size={14} />
              {formatDate(briefing.createAt || briefing.createdAt)}
            </span>
          </div>
        </div>
        
        <motion.button
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavorite}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Star size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </motion.button>
      </div>

      <div className="card-body-enhanced">
        <p className="briefing-preview">
          {briefing.briefing?.substring(0, 200)}...
        </p>
        
        <div className="card-timer">
          <TaskTimer 
            briefingId={briefingId} 
            briefingTitle={briefing.meetingTitle}
          />
        </div>
      </div>

      <div className="card-footer-enhanced">
        <span className={`status-badge ${briefing.status?.toLowerCase()}`}>
          {briefing.status || 'Ready'}
        </span>
        
        <div className="card-actions">
          <motion.button
            className="action-btn"
            onClick={(e) => { e.stopPropagation(); setSelectedBriefing(briefing); }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="View Details"
          >
            <Eye size={16} />
          </motion.button>
          
          <motion.button
            className="action-btn"
            onClick={handleExport}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Export PDF"
          >
            <Download size={16} />
          </motion.button>
          
          <motion.button
            className="action-btn"
            onClick={handleShare}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Share"
          >
            <Share2 size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default BriefingCardEnhanced;
