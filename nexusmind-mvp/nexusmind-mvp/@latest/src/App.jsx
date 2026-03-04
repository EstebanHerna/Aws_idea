import { useState, useEffect, useCallback } from 'react';
import { Moon, Sun, RefreshCw, Sparkles, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster, toast } from 'react-hot-toast';
import axios from 'axios';
import { useStore } from './store/useStore';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import BriefingCardEnhanced from './components/BriefingCardEnhanced';
import BriefingModal from './components/BriefingModal';
import SkeletonLoader from './components/SkeletonLoader';
import EmptyState from './components/EmptyState';
import StatsBar from './components/StatsBar';
import './App.css';

const API_URL = 'https://5pco9z85p9.execute-api.us-east-1.amazonaws.com/prod';

function App() {
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(null);

  const { 
    theme, 
    toggleTheme, 
    setBriefings, 
    getFilteredBriefings,
    searchQuery,
    setSearchQuery,
    toggleCommandPalette
  } = useStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    fetchBriefings();
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('.search-input')?.focus();
      }
      if (e.key === 'Escape') {
        setSearchQuery('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setSearchQuery]);

  const fetchBriefings = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`${API_URL}/briefings?userId=demo-user`);
      const briefingsData = response.data.briefings || [];
      setBriefings(briefingsData);
    } catch (error) {
      console.error('Error fetching briefings:', error);
      setError('Failed to load briefings');
      toast.error('Failed to load briefings');
    } finally {
      setLoading(false);
    }
  };

  const generateDemoBriefing = async () => {
    try {
      setGenerating(true);
      setError(null);
      
      const demoData = {
        userId: 'demo-user',
        meetingTitle: 'Q2 Product Strategy Review',
        meetingTime: new Date(Date.now() + 86400000).toISOString(),
        emailsContext: [
          {
            from: 'product@company.com',
            subject: 'Q2 Roadmap Draft',
            snippet: 'Please review the attached roadmap. We need to prioritize features based on customer feedback.'
          },
          {
            from: 'ceo@company.com',
            subject: 'Strategic Priorities',
            snippet: 'Focus on retention metrics and enterprise features this quarter.'
          }
        ]
      };
      
      await axios.post(`${API_URL}/briefings`, demoData);
      toast.success('Demo briefing generated!');
      await fetchBriefings();
    } catch (error) {
      console.error('Error generating briefing:', error);
      setError('Failed to generate briefing');
      toast.error('Failed to generate briefing');
    } finally {
      setGenerating(false);
    }
  };

  const filteredBriefings = getFilteredBriefings();

  return (
    <div className="app">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--glass-bg)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-color)',
            backdropFilter: 'blur(10px)',
          },
          success: {
            iconTheme: {
              primary: 'var(--success-color)',
              secondary: 'white',
            },
          },
          error: {
            iconTheme: {
              primary: 'var(--danger-color)',
              secondary: 'white',
            },
          },
        }}
      />

      <div className="animated-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <motion.header 
        className="header-enhanced"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="header-content-enhanced">
          <motion.div 
            className="logo-section"
            whileHover={{ scale: 1.02 }}
          >
            <div className="logo-icon">⚡</div>
            <div>
              <h1>NexusMind</h1>
              <p className="subtitle">Personal Cognitive Load Balancer</p>
            </div>
          </motion.div>

          <div className="header-actions-enhanced">
            <motion.button
              className="icon-btn"
              onClick={toggleTheme}
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>

            <motion.button
              className="action-btn-enhanced"
              onClick={fetchBriefings}
              disabled={loading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <RefreshCw size={18} className={loading ? 'spinning' : ''} />
              Refresh
            </motion.button>

            <motion.button
              className="action-btn-enhanced primary"
              onClick={generateDemoBriefing}
              disabled={generating}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Sparkles size={18} />
              {generating ? 'Generating...' : 'Generate Demo'}
            </motion.button>
          </div>
        </div>
      </motion.header>

      <main className="main-enhanced">
        <div className="container">
          <SearchBar />

          {!loading && !error && filteredBriefings.length > 0 && (
            <>
              <StatsBar briefings={filteredBriefings} />
              <FilterBar />
            </>
          )}

          <AnimatePresence mode="wait">
            {loading ? (
              <SkeletonLoader key="skeleton" />
            ) : error ? (
              <motion.div
                key="error"
                className="error-state-enhanced"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <div className="error-icon">⚠️</div>
                <h2>{error}</h2>
                <p>Please try again or check your connection</p>
                <motion.button
                  className="retry-btn"
                  onClick={fetchBriefings}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Try Again
                </motion.button>
              </motion.div>
            ) : filteredBriefings.length === 0 ? (
              searchQuery ? (
                <motion.div
                  key="no-results"
                  className="no-results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h2>No results found</h2>
                  <p>Try adjusting your search or filters</p>
                </motion.div>
              ) : (
                <EmptyState key="empty" onGenerateDemo={generateDemoBriefing} />
              )
            ) : (
              <motion.div
                key="grid"
                className="briefings-grid-enhanced"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {filteredBriefings.map((briefing, index) => (
                  <BriefingCardEnhanced
                    key={briefing.briefingId || index}
                    briefing={briefing}
                    index={index}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <BriefingModal />
    </div>
  );
}

export default App;
