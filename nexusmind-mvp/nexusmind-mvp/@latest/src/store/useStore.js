import { create } from 'zustand';

export const useStore = create((set, get) => ({
  // Theme
  theme: localStorage.getItem('nexusmind-theme') || 'dark',
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('nexusmind-theme', newTheme);
    return { theme: newTheme };
  }),

  // Briefings
  briefings: [],
  setBriefings: (briefings) => set({ briefings }),
  
  // Favorites - using createAt as unique ID
  favorites: JSON.parse(localStorage.getItem('nexusmind-favorites') || '[]'),
  toggleFavorite: (briefingId) => set((state) => {
    const newFavorites = state.favorites.includes(briefingId)
      ? state.favorites.filter(id => id !== briefingId)
      : [...state.favorites, briefingId];
    localStorage.setItem('nexusmind-favorites', JSON.stringify(newFavorites));
    return { favorites: newFavorites };
  }),
  isFavorite: (briefingId) => {
    const { favorites } = get();
    return favorites.includes(briefingId);
  },

  // Search & Filters
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  sortBy: 'date',
  setSortBy: (sortBy) => set({ sortBy }),
  
  filterTag: 'all',
  setFilterTag: (tag) => set({ filterTag: tag }),

  // UI State
  selectedBriefing: null,
  setSelectedBriefing: (briefing) => set({ selectedBriefing: briefing }),
  
  isSettingsOpen: false,
  toggleSettings: () => set((state) => ({ isSettingsOpen: !state.isSettingsOpen })),
  
  isCommandPaletteOpen: false,
  toggleCommandPalette: () => set((state) => ({ isCommandPaletteOpen: !state.isCommandPaletteOpen })),

  // Task Timer
  activeTimer: null, // { briefingId, startTime, elapsed }
  startTimer: (briefingId) => set({
    activeTimer: {
      briefingId,
      startTime: Date.now(),
      elapsed: 0
    }
  }),
  stopTimer: () => {
    const { activeTimer } = get();
    if (activeTimer) {
      const totalTime = Math.floor((Date.now() - activeTimer.startTime + activeTimer.elapsed) / 1000);
      set({ activeTimer: null });
      return totalTime; // Return total seconds
    }
    return 0;
  },
  pauseTimer: () => set((state) => {
    if (state.activeTimer) {
      return {
        activeTimer: {
          ...state.activeTimer,
          elapsed: state.activeTimer.elapsed + (Date.now() - state.activeTimer.startTime),
          startTime: null
        }
      };
    }
    return state;
  }),
  resumeTimer: () => set((state) => {
    if (state.activeTimer && !state.activeTimer.startTime) {
      return {
        activeTimer: {
          ...state.activeTimer,
          startTime: Date.now()
        }
      };
    }
    return state;
  }),
  getTimerElapsed: () => {
    const { activeTimer } = get();
    if (!activeTimer) return 0;
    if (activeTimer.startTime) {
      return Math.floor((Date.now() - activeTimer.startTime + activeTimer.elapsed) / 1000);
    }
    return Math.floor(activeTimer.elapsed / 1000);
  },

  // Filtered briefings
  getFilteredBriefings: () => {
    const { briefings, searchQuery, sortBy, filterTag, favorites } = get();
    
    let filtered = [...briefings];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(b => 
        b.meetingTitle?.toLowerCase().includes(query) ||
        b.briefing?.toLowerCase().includes(query)
      );
    }

    // Tag filter
    if (filterTag !== 'all') {
      if (filterTag === 'favorites') {
        filtered = filtered.filter(b => favorites.includes(b.createAt || b.createdAt));
      }
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.meetingTime) - new Date(a.meetingTime);
        case 'title':
          return (a.meetingTitle || '').localeCompare(b.meetingTitle || '');
        case 'created':
          return new Date(b.createAt || b.createdAt) - new Date(a.createAt || a.createdAt);
        default:
          return 0;
      }
    });

    return filtered;
  }
}));
