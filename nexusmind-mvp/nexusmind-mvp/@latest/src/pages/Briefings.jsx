import { useState, useEffect } from 'react';
import { RefreshCw, Sparkles, CheckSquare, Trash2, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { useStore } from '../store/useStore';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import BriefingCardEnhanced from '../components/BriefingCardEnhanced';
import BriefingModal from '../components/BriefingModal';
import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import StatsBar from '../components/StatsBar';
import NexusOwl from '../components/common/NexusOwl';
import { API_URL } from '../config';
import './Briefings.css';

const Briefings = ({ user }) => {
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [bulkMode, setBulkMode] = useState(false);
  const [selectedBriefings, setSelectedBriefings] = useState([]);
  
  const { 
    setBriefings, 
    getFilteredBriefings,
    searchQuery,
    filterTag,
    setFilterTag
  } = useStore();

  useEffect(() => {
    fetchBriefings();
  }, [user]);

  const fetchBriefings = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/briefings?userId=${user}`);
      setBriefings(response.data.briefings || []);
      toast.success('Briefings refreshed! ✅');
    } catch (error) {
      console.error('Error fetching briefings:', error);
      toast.error('Failed to load briefings ❌');
    } finally {
      setLoading(false);
    }
  };

  const generateDemoBriefing = async () => {
    try {
      setGenerating(true);
      const demoData = {
        userId: user,
        meetingTitle: 'Q2 Product Strategy Review',
        meetingTime: new Date(Date.now() + 86400000).toISOString(),
        emailsContext: [
          {
            from: 'product@company.com',
            subject: 'Q2 Roadmap Draft',
            snippet: 'Please review the attached roadmap.'
          }
        ]
      };
      
      await axios.post(`${API_URL}/briefings`, demoData);
      toast.success('Demo briefing generated! 🎉');
      await fetchBriefings();
    } catch (error) {
      console.error('Error generating briefing:', error);
      toast.error('Failed to generate briefing ❌');
    } finally {
      setGenerating(false);
    }
  };

  const toggleBriefingSelection = (briefingId) => {
    setSelectedBriefings(prev => 
      prev.includes(briefingId) 
        ? prev.filter(id => id !== briefingId)
        : [...prev, briefingId]
    );
  };

  const selectAllBriefings = () => {
    if (selectedBriefings.length === filteredBriefings.length) {
      setSelectedBriefings([]);
    } else {
      setSelectedBriefings(filteredBriefings.map(b => b.createAt || b.createdAt));
    }
  };

  const handleBulkDelete = async () => {
    if (selectedBriefings.length === 0) return;
    
    if (!confirm(`Delete ${selectedBriefings.length} briefings?`)) return;
    
    try {
      toast.success(`${selectedBriefings.length} briefings deleted`);
      setSelectedBriefings([]);
      setBulkMode(false);
      await fetchBriefings();
    } catch (error) {
      toast.error('Failed to delete briefings');
    }
  };

  const handleBulkExport = () => {
    if (selectedBriefings.length === 0) return;
    toast.success(`Exporting ${selectedBriefings.length} briefings...`);
  };

  const filteredBriefings = getFilteredBriefings();

  return (
    <div className="page-container briefings-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Briefings</h1>
          <p className="page-subtitle">AI-generated meeting preparations</p>
        </div>
        <div className="header-actions">
          <button 
            className="btn-secondary" 
            onClick={fetchBriefings}
            disabled={loading}
          >
            <RefreshCw size={18} className={loading ? 'spinning' : ''} />
            Refresh
          </button>
          <button 
            className="btn-primary" 
            onClick={generateDemoBriefing}
            disabled={generating}
          >
            <Sparkles size={18} />
            {generating ? 'Generating...' : 'Generate Demo'}
          </button>
        </div>
      </div>

      <SearchBar />

      {!loading && filteredBriefings.length > 0 && (
        <>
          <StatsBar briefings={filteredBriefings} />
          <FilterBar />
          
          {/* Bulk Actions Bar */}
          <div className="bulk-actions-bar">
            <button 
              className={`btn-bulk-toggle ${bulkMode ? 'active' : ''}`}
              onClick={() => {
                setBulkMode(!bulkMode);
                setSelectedBriefings([]);
              }}
            >
              <CheckSquare size={18} />
              {bulkMode ? 'Cancel' : 'Select Multiple'}
            </button>
            
            {bulkMode && (
              <div className="bulk-actions">
                <button 
                  className="btn-bulk-select"
                  onClick={selectAllBriefings}
                >
                  {selectedBriefings.length === filteredBriefings.length ? 'Deselect All' : 'Select All'}
                </button>
                
                {selectedBriefings.length > 0 && (
                  <>
                    <span className="bulk-count">{selectedBriefings.length} selected</span>
                    <button 
                      className="btn-bulk-action btn-export"
                      onClick={handleBulkExport}
                    >
                      <Download size={16} />
                      Export
                    </button>
                    <button 
                      className="btn-bulk-action btn-delete"
                      onClick={handleBulkDelete}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </>
      )}

      <AnimatePresence mode="wait">
        {loading ? (
          <SkeletonLoader key="skeleton" />
        ) : filteredBriefings.length === 0 ? (
          filterTag === 'favorites' ? (
            <motion.div
              key="no-favorites"
              className="empty-state"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <NexusOwl state="resting" size="large" />
              <h2>No favorites yet</h2>
              <p>Star your important briefings to find them here quickly</p>
              <button className="btn-primary" onClick={() => setFilterTag('all')}>
                View All Briefings
              </button>
            </motion.div>
          ) : searchQuery ? (
            <div className="empty-state">
              <h2>No results found</h2>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            <EmptyState key="empty" onGenerateDemo={generateDemoBriefing} />
          )
        ) : (
          <motion.div
            key="grid"
            className="briefings-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {filteredBriefings.map((briefing, index) => {
              const briefingId = briefing.createAt || briefing.createdAt;
              const isSelected = selectedBriefings.includes(briefingId);
              
              return (
                <div 
                  key={briefingId}
                  className={`briefing-wrapper ${bulkMode ? 'bulk-mode' : ''} ${isSelected ? 'selected' : ''}`}
                >
                  {bulkMode && (
                    <div 
                      className="bulk-checkbox"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBriefingSelection(briefingId);
                      }}
                    >
                      <input 
                        type="checkbox" 
                        checked={isSelected}
                        onChange={() => {}}
                      />
                    </div>
                  )}
                  <BriefingCardEnhanced
                    briefing={briefing}
                    index={index}
                  />
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <BriefingModal />
    </div>
  );
};

export default Briefings;
