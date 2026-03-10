import { useState, useEffect } from 'react';
import { Plus, Star, Calendar, Clock, Play, Pause, Square, MoreVertical, RefreshCw, CheckSquare, Trash2, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { useStore } from '../store/useStore';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import NexusOwl from '../components/common/NexusOwl';
import DifficultySelector from '../components/DifficultySelector';
import CategorySelector from '../components/CategorySelector';
import TimeSelector from '../components/TimeSelector';
import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import { API_URL } from '../config';
import './Tasks.css';

const Tasks = ({ user }) => {
  const [tasks, setTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showLogModal, setShowLogModal] = useState(false);
  const [bulkMode, setBulkMode] = useState(false);
  const [selectedTasks, setSelectedTasks] = useState([]);
  const [favorites, setFavorites] = useState(new Set());

  const { 
    searchQuery,
    setSearchQuery,
    filterTag,
    setFilterTag,
    sortBy,
    setSortBy
  } = useStore();

  // Timer state
  const [activeTimer, setActiveTimer] = useState(null);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  // Create task form
  const [createForm, setCreateForm] = useState({
    activity: '',
    difficulty: 3,
    category: 'DEEP_FOCUS',
    estimatedDuration: 60
  });

  // Log activity form
  const [logForm, setLogForm] = useState({
    activity: '',
    weight: 3,
    category: 'DEEP_FOCUS',
    startTime: '',
    endTime: ''
  });

  // CRITICAL: Force close all modals and cleanup
  const forceCloseAllModals = () => {
    // Close modal states
    setShowCreateModal(false);
    setShowLogModal(false);
    
    // Force remove ALL modal overlays from DOM
    setTimeout(() => {
      const overlays = document.querySelectorAll('.modal-overlay, [role="dialog"]');
      overlays.forEach(overlay => {
        if (overlay && overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
      });
      
      // Restore body scroll and pointer events
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.pointerEvents = '';
      document.body.style.touchAction = '';
    }, 50);
  };

  useEffect(() => {
    fetchTasks();
    
    // Load favorites
    const savedFavorites = localStorage.getItem('task-favorites');
    if (savedFavorites) {
      setFavorites(new Set(JSON.parse(savedFavorites)));
    }

    // Load tasks from localStorage
    const savedTasks = localStorage.getItem(`tasks-${user}`);
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }

    // Load completed tasks from localStorage
    const savedCompleted = localStorage.getItem(`completed-tasks-${user}`);
    if (savedCompleted) {
      setCompletedTasks(JSON.parse(savedCompleted));
    }
  }, [user]);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem(`tasks-${user}`, JSON.stringify(tasks));
    }
  }, [tasks, user]);

  // Save completed tasks to localStorage whenever they change
  useEffect(() => {
    if (completedTasks.length > 0) {
      localStorage.setItem(`completed-tasks-${user}`, JSON.stringify(completedTasks));
    }
  }, [completedTasks, user]);

  // Timer effect
  useEffect(() => {
    let interval;
    if (timerRunning && activeTimer) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerRunning, activeTimer]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      // Fetch future tasks
      const tasksResponse = await axios.get(`${API_URL}/tasks?userId=${user}`);
      setTasks(tasksResponse.data.tasks || []);
      
      // Fetch completed tasks
      const completedResponse = await axios.get(`${API_URL}/activities?userId=${user}`);
      setCompletedTasks(completedResponse.data.activities || []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    
    if (!createForm.activity) {
      toast.error('Please enter a task name');
      return;
    }

    // Close modal IMMEDIATELY
    forceCloseAllModals();

    try {
      const taskData = {
        id: Date.now().toString(),
        userId: user,
        activity: createForm.activity,
        difficulty: createForm.difficulty,
        category: createForm.category,
        estimatedDuration: createForm.estimatedDuration,
        status: 'pending',
        createdAt: new Date().toISOString(),
        assignedTime: new Date(Date.now() + Math.random() * 86400000).toISOString()
      };

      setTasks(prev => [...prev, taskData]);
      toast.success(`Task scheduled! 🎯`);
      
      // Reset form
      setCreateForm({
        activity: '',
        difficulty: 3,
        category: 'DEEP_FOCUS',
        estimatedDuration: 60
      });
    } catch (error) {
      console.error('Error creating task:', error);
      toast.error('Failed to create task ❌');
    }
  };

  const handleLogActivity = async (e) => {
    e.preventDefault();
    
    if (!logForm.activity || !logForm.startTime || !logForm.endTime) {
      toast.error('Please fill all fields');
      return;
    }

    // Close modal IMMEDIATELY
    forceCloseAllModals();

    try {
      const activityData = {
        id: Date.now().toString(),
        userId: user,
        activity: logForm.activity,
        weight: logForm.weight,
        category: logForm.category,
        startTime: logForm.startTime,
        endTime: logForm.endTime,
        duration: calculateDuration(logForm.startTime, logForm.endTime),
        timestamp: new Date().toISOString()
      };

      setCompletedTasks(prev => [activityData, ...prev]);
      toast.success('Activity logged successfully! ✅');
      
      // Reset form
      setLogForm({
        activity: '',
        weight: 3,
        category: 'DEEP_FOCUS',
        startTime: '',
        endTime: ''
      });
    } catch (error) {
      console.error('Error logging activity:', error);
      toast.error('Failed to log activity ❌');
    }
  };

  const toggleFavorite = (taskId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(taskId)) {
      newFavorites.delete(taskId);
    } else {
      newFavorites.add(taskId);
    }
    setFavorites(newFavorites);
    localStorage.setItem('task-favorites', JSON.stringify([...newFavorites]));
  };

  const startTimer = (taskId) => {
    setActiveTimer(taskId);
    setTimerSeconds(0);
    setTimerRunning(true);
    toast.success('Timer started! ⏱️');
  };

  const pauseTimer = () => {
    setTimerRunning(false);
    toast('Timer paused');
  };

  const resumeTimer = () => {
    setTimerRunning(true);
    toast.success('Timer resumed! ⏱️');
  };

  const stopTimer = async (taskId) => {
    setTimerRunning(false);
    
    const duration = timerSeconds;
    const task = tasks.find(t => t.id === taskId);
    
    if (task) {
      const completedActivity = {
        id: Date.now().toString(),
        userId: user,
        activity: task.activity,
        weight: task.difficulty,
        category: task.category,
        startTime: new Date(Date.now() - duration * 1000).toISOString(),
        endTime: new Date().toISOString(),
        duration: Math.floor(duration / 60), // Convert to minutes
        timestamp: new Date().toISOString()
      };
      
      setCompletedTasks(prev => [completedActivity, ...prev]);
      setTasks(prev => prev.filter(t => t.id !== taskId));
      
      toast.success(`Task completed in ${formatTime(duration)}! 🎉`);
    }
    
    setActiveTimer(null);
    setTimerSeconds(0);
  };

  const calculateDuration = (start, end) => {
    const startDate = new Date(`2000-01-01T${start}`);
    const endDate = new Date(`2000-01-01T${end}`);
    return Math.floor((endDate - startDate) / 1000 / 60); // minutes
  };

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs}h ${mins}m ${secs}s`;
    }
    return `${mins}m ${secs}s`;
  };

  const getFilteredAndSortedTasks = () => {
    let filtered = [...tasks];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(task => 
        task.activity?.toLowerCase().includes(query)
      );
    }

    // Tag filter (favorites)
    if (filterTag === 'favorites') {
      filtered = filtered.filter(task => favorites.has(task.id));
    }

    // Sort tasks
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'created':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'title':
          return (a.activity || '').localeCompare(b.activity || '');
        default:
          // Default: favorites first, then by difficulty
          const aFav = favorites.has(a.id);
          const bFav = favorites.has(b.id);
          if (aFav && !bFav) return -1;
          if (!aFav && bFav) return 1;
          return b.difficulty - a.difficulty;
      }
    });

    return filtered;
  };

  const toggleTaskSelection = (taskId) => {
    setSelectedTasks(prev => 
      prev.includes(taskId) 
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    );
  };

  const selectAllTasks = () => {
    if (selectedTasks.length === filteredTasks.length) {
      setSelectedTasks([]);
    } else {
      setSelectedTasks(filteredTasks.map(t => t.id));
    }
  };

  const handleBulkDelete = async () => {
    if (selectedTasks.length === 0) return;
    
    if (!confirm(`Delete ${selectedTasks.length} tasks?`)) return;
    
    try {
      setTasks(prev => prev.filter(t => !selectedTasks.includes(t.id)));
      toast.success(`${selectedTasks.length} tasks deleted`);
      setSelectedTasks([]);
      setBulkMode(false);
    } catch (error) {
      toast.error('Failed to delete tasks');
    }
  };

  const handleBulkExport = () => {
    if (selectedTasks.length === 0) return;
    toast.success(`Exporting ${selectedTasks.length} tasks...`);
  };

  const filteredTasks = getFilteredAndSortedTasks();

  return (
    <div className="page-container tasks-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Tasks</h1>
          <p className="page-subtitle">Manage your future and completed tasks</p>
        </div>
        <div className="header-actions">
          <button 
            className="btn-secondary" 
            onClick={fetchTasks}
            disabled={loading}
          >
            <RefreshCw size={18} className={loading ? 'spinning' : ''} />
            Refresh
          </button>
          <button 
            className="btn-secondary" 
            onClick={() => setShowLogModal(true)}
          >
            <Clock size={18} />
            Log Activity
          </button>
          <button 
            className="btn-primary" 
            onClick={() => setShowCreateModal(true)}
          >
            <Plus size={18} />
            Create Task
          </button>
        </div>
      </div>

      <SearchBar />

      {!loading && filteredTasks.length > 0 && (
        <>
          <FilterBar />
          
          {/* Bulk Actions Bar */}
          <div className="bulk-actions-bar">
            <button 
              className={`btn-bulk-toggle ${bulkMode ? 'active' : ''}`}
              onClick={() => {
                setBulkMode(!bulkMode);
                setSelectedTasks([]);
              }}
            >
              <CheckSquare size={18} />
              {bulkMode ? 'Cancel' : 'Select Multiple'}
            </button>
            
            {bulkMode && (
              <div className="bulk-actions">
                <button 
                  className="btn-bulk-select"
                  onClick={selectAllTasks}
                >
                  {selectedTasks.length === filteredTasks.length ? 'Deselect All' : 'Select All'}
                </button>
                
                {selectedTasks.length > 0 && (
                  <>
                    <span className="bulk-count">{selectedTasks.length} selected</span>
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
        ) : filteredTasks.length === 0 ? (
          filterTag === 'favorites' ? (
            <motion.div
              key="no-favorites"
              className="empty-state"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <NexusOwl state="resting" size="large" />
              <h2>No favorite tasks yet</h2>
              <p>Star your important tasks to find them here quickly</p>
              <button className="btn-primary" onClick={() => setFilterTag('all')}>
                View All Tasks
              </button>
            </motion.div>
          ) : searchQuery ? (
            <div className="empty-state">
              <NexusOwl state="resting" size="large" />
              <h2>No results found</h2>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="empty-state">
              <NexusOwl state="resting" size="large" />
              <h3>No tasks scheduled yet</h3>
              <p>Create your first task to get started!</p>
              <button className="btn-primary" onClick={() => setShowCreateModal(true)}>
                <Plus size={18} />
                Create Task
              </button>
            </div>
          )
        ) : (
          <motion.div
            key="grid"
            className="briefings-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {filteredTasks.map((task, index) => {
              const isSelected = selectedTasks.includes(task.id);
              
              return (
                <div 
                  key={task.id}
                  className={`briefing-wrapper ${bulkMode ? 'bulk-mode' : ''} ${isSelected ? 'selected' : ''}`}
                >
                  {bulkMode && (
                    <div 
                      className="bulk-checkbox"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleTaskSelection(task.id);
                      }}
                    >
                      <input 
                        type="checkbox" 
                        checked={isSelected}
                        onChange={() => {}}
                      />
                    </div>
                  )}
                  <TaskCard
                    task={task}
                    index={index}
                    isFavorite={favorites.has(task.id)}
                    onToggleFavorite={() => toggleFavorite(task.id)}
                    activeTimer={activeTimer}
                    timerSeconds={timerSeconds}
                    timerRunning={timerRunning}
                    onStartTimer={() => startTimer(task.id)}
                    onPauseTimer={pauseTimer}
                    onResumeTimer={resumeTimer}
                    onStopTimer={() => stopTimer(task.id)}
                    formatTime={formatTime}
                  />
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completed Tasks Section */}
      {completedTasks.length > 0 && (
        <div className="tasks-section completed-section">
          <h2 className="section-title">
            <Clock size={20} />
            Completed Tasks ({completedTasks.length})
          </h2>
          
          <div className="completed-tasks-list">
            {completedTasks.slice(0, 10).map((task, index) => (
              <CompletedTaskCard key={task.id} task={task} index={index} />
            ))}
          </div>
        </div>
      )}

      {/* Create Task Modal */}
      {showCreateModal && (
        <TaskModal
          title="Create Future Task"
          onClose={forceCloseAllModals}
          onSubmit={handleCreateTask}
        >
          <div className="form-group">
            <label>Task Name</label>
            <input
              type="text"
              value={createForm.activity}
              onChange={(e) => setCreateForm({ ...createForm, activity: e.target.value })}
              placeholder="e.g., Review quarterly reports"
              required
            />
          </div>

          <DifficultySelector
            value={createForm.difficulty}
            onChange={(value) => setCreateForm({ ...createForm, difficulty: value })}
          />

          <CategorySelector
            value={createForm.category}
            onChange={(value) => setCreateForm({ ...createForm, category: value })}
          />

          <div className="form-group">
            <label>Estimated Duration (minutes)</label>
            <input
              type="number"
              min="5"
              step="5"
              value={createForm.estimatedDuration}
              onChange={(e) => setCreateForm({ ...createForm, estimatedDuration: parseInt(e.target.value) })}
              required
            />
          </div>
        </TaskModal>
      )}

      {/* Log Activity Modal */}
      {showLogModal && (
        <TaskModal
          title="Log Completed Activity"
          onClose={forceCloseAllModals}
          onSubmit={handleLogActivity}
        >
          <div className="form-group">
            <label>Activity Name</label>
            <input
              type="text"
              value={logForm.activity}
              onChange={(e) => setLogForm({ ...logForm, activity: e.target.value })}
              placeholder="e.g., Wrote project proposal"
              required
            />
          </div>

          <DifficultySelector
            label="Weight"
            value={logForm.weight}
            onChange={(value) => setLogForm({ ...logForm, weight: value })}
          />

          <CategorySelector
            value={logForm.category}
            onChange={(value) => setLogForm({ ...logForm, category: value })}
          />

          <div className="form-row">
            <TimeSelector
              label="Start Time"
              value={logForm.startTime}
              onChange={(value) => setLogForm({ ...logForm, startTime: value })}
              placeholder="Select start time"
            />

            <TimeSelector
              label="End Time"
              value={logForm.endTime}
              onChange={(value) => setLogForm({ ...logForm, endTime: value })}
              placeholder="Select end time"
            />
          </div>

          {logForm.startTime && logForm.endTime && (
            <div className="duration-display">
              Duration: {calculateDuration(logForm.startTime, logForm.endTime)} minutes
            </div>
          )}
        </TaskModal>
      )}
    </div>
  );
};

// Task Card Component - BEAUTIFUL DESIGN
const TaskCard = ({ 
  task, 
  index, 
  isFavorite, 
  onToggleFavorite, 
  activeTimer, 
  timerSeconds, 
  timerRunning, 
  onStartTimer, 
  onPauseTimer, 
  onResumeTimer, 
  onStopTimer, 
  formatTime 
}) => {
  const categories = {
    'DEEP_FOCUS': { label: '🧠 Deep Focus', color: '#3b82f6', emoji: '🧠' },
    'REACTIVE': { label: '⚡ Reactive', color: '#f59e0b', emoji: '⚡' },
    'BATCH_PROCESSING': { label: '📦 Batch Processing', color: '#8b5cf6', emoji: '📦' },
    'CREATIVE': { label: '🎨 Creative', color: '#ec4899', emoji: '🎨' },
    'LIGHT_TASKS': { label: '✅ Light Tasks', color: '#10b981', emoji: '✅' }
  };

  const getDifficultyInfo = (difficulty) => {
    const levels = [
      { color: '#10b981', label: 'Very Easy', emoji: '😌' },
      { color: '#3b82f6', label: 'Easy', emoji: '🙂' },
      { color: '#f59e0b', label: 'Medium', emoji: '😐' },
      { color: '#ef4444', label: 'Hard', emoji: '😰' },
      { color: '#8b5cf6', label: 'Very Hard', emoji: '🔥' }
    ];
    return levels[difficulty - 1] || levels[2];
  };

  const difficultyInfo = getDifficultyInfo(task.difficulty);
  const categoryInfo = categories[task.category] || categories['DEEP_FOCUS'];

  return (
    <motion.div
      className="briefing-card-enhanced task-card-enhanced"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
    >
      {/* Header with title and actions */}
      <div className="task-card-header">
        <div className="task-header-main">
          <div className="task-title-row">
            <h3 className="task-title">{task.activity}</h3>
            <div className="task-actions">
              <button
                className={`favorite-btn ${isFavorite ? 'active' : ''}`}
                onClick={onToggleFavorite}
                title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Star size={18} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
          
          {/* Badges row */}
          <div className="task-badges-row">
            <span 
              className="task-badge difficulty-badge"
              style={{ 
                backgroundColor: `${difficultyInfo.color}20`, 
                color: difficultyInfo.color,
                borderColor: `${difficultyInfo.color}40`
              }}
            >
              <span className="badge-emoji">{difficultyInfo.emoji}</span>
              <span className="badge-text">Level {task.difficulty}</span>
            </span>
            <span 
              className="task-badge category-badge"
              style={{ 
                backgroundColor: `${categoryInfo.color}20`, 
                color: categoryInfo.color,
                borderColor: `${categoryInfo.color}40`
              }}
            >
              <span className="badge-emoji">{categoryInfo.emoji}</span>
              <span className="badge-text">{categoryInfo.label.replace(/^[^\s]+\s/, '')}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Info section */}
      <div className="task-info-section">
        <div className="task-info-item">
          <Calendar size={16} className="info-icon" />
          <div className="info-content">
            <span className="info-label">Scheduled</span>
            <span className="info-value">
              {task.assignedTime 
                ? new Date(task.assignedTime).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })
                : 'Not scheduled'}
            </span>
          </div>
        </div>

        <div className="task-info-item">
          <Clock size={16} className="info-icon" />
          <div className="info-content">
            <span className="info-label">Duration</span>
            <span className="info-value">{task.estimatedDuration} min</span>
          </div>
        </div>
      </div>

      {/* Action section */}
      <div className="task-action-section">
        {activeTimer === task.id ? (
          <div className="timer-active-section">
            <div className="timer-display-box">
              <Clock size={20} className="timer-icon" />
              <span className="timer-time">{formatTime(timerSeconds)}</span>
            </div>
            <div className="timer-controls-row">
              {timerRunning ? (
                <button className="btn-timer-action pause" onClick={onPauseTimer}>
                  <Pause size={16} />
                  <span>Pause</span>
                </button>
              ) : (
                <button className="btn-timer-action resume" onClick={onResumeTimer}>
                  <Play size={16} />
                  <span>Resume</span>
                </button>
              )}
              <button className="btn-timer-action complete" onClick={onStopTimer}>
                <Square size={16} />
                <span>Complete</span>
              </button>
            </div>
          </div>
        ) : (
          <button className="btn-start-task-new" onClick={onStartTimer}>
            <Play size={18} />
            <span>Start Task</span>
          </button>
        )}
      </div>
    </motion.div>
  );
};

// Completed Task Card Component - ULTRA PREMIUM DESIGN
const CompletedTaskCard = ({ task, index }) => {
  const categories = {
    'DEEP_FOCUS': { label: 'Deep Focus', color: '#6366f1', gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)', emoji: '🧠', bg: 'rgba(99, 102, 241, 0.1)' },
    'REACTIVE': { label: 'Reactive', color: '#f59e0b', gradient: 'linear-gradient(135deg, #f59e0b, #fb923c)', emoji: '⚡', bg: 'rgba(245, 158, 11, 0.1)' },
    'BATCH_PROCESSING': { label: 'Batch Processing', color: '#8b5cf6', gradient: 'linear-gradient(135deg, #8b5cf6, #a855f7)', emoji: '📦', bg: 'rgba(139, 92, 246, 0.1)' },
    'CREATIVE': { label: 'Creative', color: '#ec4899', gradient: 'linear-gradient(135deg, #ec4899, #f472b6)', emoji: '🎨', bg: 'rgba(236, 72, 153, 0.1)' },
    'LIGHT_TASKS': { label: 'Light Tasks', color: '#10b981', gradient: 'linear-gradient(135deg, #10b981, #34d399)', emoji: '✅', bg: 'rgba(16, 185, 129, 0.1)' }
  };

  const categoryInfo = categories[task.category] || categories['DEEP_FOCUS'];

  return (
    <motion.div
      className="completed-task-premium"
      initial={{ opacity: 0, x: -30, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ 
        delay: index * 0.05,
        type: "spring",
        stiffness: 200,
        damping: 20
      }}
      whileHover={{ 
        x: 8, 
        scale: 1.02,
        boxShadow: `0 16px 48px ${categoryInfo.bg}`
      }}
    >
      {/* Animated gradient border */}
      <div className="completed-border-glow" style={{ background: categoryInfo.gradient }} />
      
      {/* Left side - Animated Checkmark */}
      <div className="completed-check-container">
        <motion.div 
          className="completed-check-circle"
          style={{ background: categoryInfo.gradient }}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            delay: index * 0.05 + 0.2,
            type: "spring",
            stiffness: 300,
            damping: 15
          }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.05 + 0.4 }}
          >
            ✓
          </motion.div>
        </motion.div>
        <div className="completed-pulse-ring" style={{ borderColor: categoryInfo.color }} />
      </div>
      
      {/* Main content */}
      <div className="completed-content-premium">
        {/* Header with title and date */}
        <div className="completed-header-premium">
          <div className="completed-title-section">
            <span className="completed-emoji-large">{categoryInfo.emoji}</span>
            <h4 className="completed-title-premium">{task.activity}</h4>
          </div>
          <motion.div 
            className="completed-date-premium"
            whileHover={{ scale: 1.1 }}
          >
            <Calendar size={14} />
            <span>{new Date(task.timestamp).toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric' 
            })}</span>
          </motion.div>
        </div>
        
        {/* Stats row with beautiful badges */}
        <div className="completed-stats-premium">
          <motion.div 
            className="stat-badge-premium category-stat"
            style={{ 
              background: categoryInfo.bg,
              borderColor: categoryInfo.color
            }}
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <span className="stat-icon">{categoryInfo.emoji}</span>
            <span className="stat-text" style={{ color: categoryInfo.color }}>
              {categoryInfo.label}
            </span>
          </motion.div>
          
          <motion.div 
            className="stat-badge-premium duration-stat"
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <Clock size={14} className="stat-icon" />
            <span className="stat-text">{task.duration} min</span>
          </motion.div>
          
          <motion.div 
            className="stat-badge-premium weight-stat"
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <span className="stat-icon">⚖️</span>
            <span className="stat-text">Weight {task.weight}/5</span>
          </motion.div>
        </div>
        
        {/* Time range with beautiful styling */}
        {task.startTime && task.endTime && (
          <motion.div 
            className="completed-time-premium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.05 + 0.3 }}
          >
            <div className="time-icon-premium">
              <Clock size={14} />
            </div>
            <span className="time-text-premium">
              {new Date(`2000-01-01T${task.startTime}`).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </span>
            <span className="time-arrow">→</span>
            <span className="time-text-premium">
              {new Date(`2000-01-01T${task.endTime}`).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </span>
          </motion.div>
        )}
      </div>
      
      {/* Success indicator */}
      <motion.div 
        className="completed-success-indicator"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: index * 0.05 + 0.5 }}
      >
        🎉
      </motion.div>
    </motion.div>
  );
};

// Task Modal Component - FIXED
const TaskModal = ({ title, children, onClose, onSubmit }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(e);
  };

  const handleOverlayClick = (e) => {
    // Only close if clicking directly on overlay
    if (e.target.classList.contains('modal-overlay')) {
      onClose();
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={handleOverlayClick}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        pointerEvents: 'auto',
        touchAction: 'auto'
      }}
    >
      <div
        className="task-modal"
        onClick={(e) => e.stopPropagation()}
        style={{
          pointerEvents: 'auto',
          touchAction: 'auto'
        }}
      >
        <div className="modal-header">
          <h2>{title}</h2>
          <button 
            type="button"
            className="modal-close" 
            onClick={onClose}
          >
            ×
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-form">
          {children}
          
          <div className="modal-actions">
            <button 
              type="button" 
              className="btn-secondary" 
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Tasks;