import { X, Download, Share2, Star, Calendar, Clock, Printer } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';
import { exportBriefingAsPDF } from '../utils/exportPDF';
import toast from 'react-hot-toast';
import './BriefingModal.css';

function BriefingModal() {
  const { selectedBriefing, setSelectedBriefing, favorites, toggleFavorite } = useStore();
  const isFavorite = selectedBriefing && favorites.includes(selectedBriefing.briefingId);

  if (!selectedBriefing) return null;

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleExport = async () => {
    try {
      await exportBriefingAsPDF(selectedBriefing);
      toast.success('Briefing exported as PDF!');
    } catch (error) {
      toast.error('Failed to export PDF');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: selectedBriefing.meetingTitle,
          text: selectedBriefing.briefing?.substring(0, 200) + '...',
        });
        toast.success('Shared successfully!');
      } catch (error) {
        if (error.name !== 'AbortError') {
          toast.error('Failed to share');
        }
      }
    } else {
      navigator.clipboard.writeText(selectedBriefing.briefing || '');
      toast.success('Copied to clipboard!');
    }
  };

  const handlePrint = () => {
    window.print();
    toast.success('Opening print dialog...');
  };

  const handleFavorite = () => {
    toggleFavorite(selectedBriefing.briefingId);
    toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites');
  };

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setSelectedBriefing(null)}
      >
        <motion.div
          className="modal-content"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          id="briefing-modal-content"
        >
          <div className="modal-header">
            <div className="modal-title-section">
              <h2>{selectedBriefing.meetingTitle}</h2>
              <div className="modal-meta">
                <span className="meta-item">
                  <Calendar size={16} />
                  {formatDate(selectedBriefing.meetingTime)}
                </span>
                <span className="meta-item">
                  <Clock size={16} />
                  Generated: {formatDate(selectedBriefing.createAt || selectedBriefing.createdAt)}
                </span>
              </div>
            </div>
            
            <motion.button
              className="modal-close"
              onClick={() => setSelectedBriefing(null)}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={24} />
            </motion.button>
          </div>

          <div className="modal-actions">
            <motion.button
              className={`modal-action-btn ${isFavorite ? 'active' : ''}`}
              onClick={handleFavorite}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Star size={18} fill={isFavorite ? 'currentColor' : 'none'} />
              {isFavorite ? 'Favorited' : 'Favorite'}
            </motion.button>

            <motion.button
              className="modal-action-btn"
              onClick={handleExport}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={18} />
              Export PDF
            </motion.button>

            <motion.button
              className="modal-action-btn"
              onClick={handleShare}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Share2 size={18} />
              Share
            </motion.button>

            <motion.button
              className="modal-action-btn"
              onClick={handlePrint}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Printer size={18} />
              Print
            </motion.button>
          </div>

          <div className="modal-body">
            <div className="briefing-full-content">
              {selectedBriefing.briefing?.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default BriefingModal;
