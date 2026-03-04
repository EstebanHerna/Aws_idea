import { SlidersHorizontal, Calendar, Star, Tag } from 'lucide-react';
import { useStore } from '../store/useStore';
import { motion } from 'framer-motion';
import './FilterBar.css';

function FilterBar() {
  const { sortBy, setSortBy, filterTag, setFilterTag } = useStore();

  const sortOptions = [
    { value: 'date', label: 'Meeting Date', icon: Calendar },
    { value: 'created', label: 'Created Date', icon: Calendar },
    { value: 'title', label: 'Title', icon: Tag }
  ];

  const filterOptions = [
    { value: 'all', label: 'All', icon: Tag },
    { value: 'favorites', label: 'Favorites', icon: Star }
  ];

  return (
    <motion.div 
      className="filter-bar"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      <div className="filter-section">
        <SlidersHorizontal size={18} className="filter-icon" />
        <span className="filter-label">Sort:</span>
        <div className="filter-buttons">
          {sortOptions.map(option => (
            <button
              key={option.value}
              onClick={() => setSortBy(option.value)}
              className={`filter-btn ${sortBy === option.value ? 'active' : ''}`}
            >
              <option.icon size={14} />
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <span className="filter-label">Filter:</span>
        <div className="filter-buttons">
          {filterOptions.map(option => (
            <button
              key={option.value}
              onClick={() => setFilterTag(option.value)}
              className={`filter-btn ${filterTag === option.value ? 'active' : ''}`}
            >
              <option.icon size={14} />
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default FilterBar;
