import { useState, useEffect } from 'react';
import { Plus, Star, Calendar, Clock, Play, Pause, Square, Search, MoreVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import NexusOwl from '../components/common/NexusOwl';
import DifficultySelector from '../components/DifficultySelector';
import CategorySelector from '../components/CategorySelector';
import { API_URL } from '../config';
import './Tasks.css';

const Tasks = ({ user }) => {
  const [tasks, setTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showLogModal, setShowLogModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  const [sortBy, setSortBy] = useState('priority'); // priority, difficulty, date, favorites
  const [favorites, setFavorites] = useState(new Set());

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

  useEffect(() => {
    fetchTasks();
    const savedFavorites = localStorage.getItem('task-favorites');
    if (savedFavorites) {
      setFavorites(new Set(JSON.parse(savedFavorites)));
    }
  }, [user]);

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
        assignedTime: new Date(Date.now() + Math.random() * 86400000).toISOString() // Random time within 24h
      };

      setTasks(prev => [...prev, taskData]);
      toast.success(`Task scheduled! 🎯`);
      
      setCreateForm({
        activity: '',
        difficulty: 3,
        category: 'DEEP_FOCUS',
        estimatedDuration: 60
      });
      setShowCreateModal(false);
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
      
      setLogForm({
        activity: '',
        weight: 3,
        category: 'DEEP_FOCUS',
        startTime: '',
        endTime: ''
      });
      setShowLogModal(false);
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
    let filtered = tasks.filter(task => {
      const matchesSearch = task.activity.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDifficulty = filterDifficulty === 'all' || task.difficulty === parseInt(filterDifficulty);
      return matchesSearch && matchesDifficulty;
    });

    // Sort tasks
    filtered.sort((a, b) => {
      if (sortBy === 'favorites') {
        const aFav = favorites.has(a.id);
        const bFav = favorites.has(b.id);
        if (aFav && !bFav) return -1;
        if (!aFav && bFav) return 1;
      }
      
      if (sortBy === 'difficulty') {
        return b.difficulty - a.difficulty;
      }
      
      if (sortBy === 'date') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      
      // Default priority: favorites first, then by difficulty
      const aFav = favorites.has(a.id);
      const bFav = favorites.has(b.id);
      if (aFav && !bFav) return -1;
      if (!aFav && bFav) return 1;
      return b.difficulty - a.difficulty;
    });

    return filtered;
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

      {/* Search and Filters */}
      <div className="tasks-controls">
        <div className="search-container">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filters-container">
          <select
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Difficulties</option>
            <option value="1">Very Easy</option>
            <option value="2">Easy</option>
            <option value="3">Medium</option>
            <option value="4">Hard</option>
            <option value="5">Very Hard</option>
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="priority">Priority</option>
            <option value="favorites">Favorites First</option>
            <option value="difficulty">Difficulty</option>
            <option value="date">Creation Date</option>
          </select>
        </div>
      </div>

      {/* Future Tasks */}
      <div className="tasks-section">
        <h2 className="section-title">
          <Calendar size={20} />
          Future Tasks ({filteredTasks.length})
        </h2>
        
        {loading ? (
          <div className="loading-state">
            <NexusOwl state="thinking" size="large" />
            <p>Loading tasks...</p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="empty-state">
            <NexusOwl state="resting" size="large" />
            <h3>No tasks scheduled yet</h3>
            <p>Create your first task to get started!</p>
            <button className="btn-primary" onClick={() => setShowCreateModal(true)}>
              <Plus size={18} />
              Create Task
            </button>
          </div>
        ) : (
          <div className="tasks-grid">
            {filteredTasks.map((task, index) => (
              <TaskCard
                key={task.id}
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
            ))}
          </div>
        )}
      </div>

      {/* Completed Tasks */}
      <div className="tasks-section">
        <h2 className="section-title">
          <Clock size={20} />
          Completed Tasks ({completedTasks.length})
        </h2>
        
        {completedTasks.length === 0 ? (
          <div className="empty-state-small">
            <NexusOwl state="sleeping" size="medium" />
            <p>No completed tasks yet</p>
          </div>
        ) : (
          <div className="completed-tasks-list">
            {completedTasks.slice(0, 10).map((task, index) => (
              <CompletedTaskCard key={task.id} task={task} index={index} />
            ))}
          </div>
        )}
      </div>

      {/* Create Task Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <TaskModal
            title="Create Future Task"
            onClose={() => setShowCreateModal(false)}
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
      </AnimatePresence>

      {/* Log Activity Modal */}
      <AnimatePresence>
        {showLogModal && (
          <TaskModal
            title="Log Completed Activity"
            onClose={() => setShowLogModal(false)}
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
              <div className="form-group">
                <label>Start Time</label>
                <input
                  type="time"
                  value={logForm.startTime}
                  onChange={(e) => setLogForm({ ...logForm, startTime: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>End Time</label>
                <input
                  type="time"
                  value={logForm.endTime}
                  onChange={(e) => setLogForm({ ...logForm, endTime: e.target.value })}
                  required
                />
              </div>
            </div>

            {logForm.startTime && logForm.endTime && (
              <div className="duration-display">
                Duration: {calculateDuration(logForm.startTime, logForm.endTime)} minutes
              </div>
            )}
          </TaskModal>
        )}
      </AnimatePresence>
    </div>
  );
};

// Task Card Component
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
    'DEEP_FOCUS': { label: '🧠 Deep Focus', color: '#3b82f6' },
    'REACTIVE': { label: '⚡ Reactive', color: '#f59e0b' },
    'BATCH_PROCESSING': { label: '📦 Batch Processing', color: '#8b5cf6' },
    'CREATIVE': { label: '🎨 Creative', color: '#ec4899' },
    'LIGHT_TASKS': { label: '✅ Light Tasks', color: '#10b981' }
  };

  const getDifficultyColor = (difficulty) => {
    const colors = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];
    return colors[difficulty - 1] || '#6b7280';
  };

  return (
    <motion.div
      className="task-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <div className="task-card-header">
        <h3 className="task-title">{task.activity}</h3>
        <button
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={onToggleFavorite}
        >
          <Star size={16} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="task-meta">
        <span 
          className="task-difficulty"
          style={{ backgroundColor: `${getDifficultyColor(task.difficulty)}20`, color: getDifficultyColor(task.difficulty) }}
        >
          Difficulty: {task.difficulty}/5
        </span>
        <span 
          className="task-category"
          style={{ backgroundColor: `${categories[task.category]?.color}20`, color: categories[task.category]?.color }}
        >
          {categories[task.category]?.label}
        </span>
        <span className="task-duration">
          {task.estimatedDuration} min
        </span>
      </div>

      <div className="task-schedule">
        <Calendar size={16} />
        <span>
          {task.assignedTime ? new Date(task.assignedTime).toLocaleString() : 'Scheduling...'}
        </span>
      </div>

      <div className="task-timer">
        {activeTimer === task.id ? (
          <>
            <div className="timer-display">{formatTime(timerSeconds)}</div>
            <div className="timer-controls">
              {timerRunning ? (
                <button className="btn-timer pause" onClick={onPauseTimer}>
                  <Pause size={16} />
                </button>
              ) : (
                <button className="btn-timer resume" onClick={onResumeTimer}>
                  <Play size={16} />
                </button>
              )}
              <button className="btn-timer stop" onClick={onStopTimer}>
                <Square size={16} />
              </button>
            </div>
          </>
        ) : (
          <button className="btn-timer start" onClick={onStartTimer}>
            <Play size={16} />
            Start Task
          </button>
        )}
      </div>
    </motion.div>
  );
};

// Completed Task Card Component
const CompletedTaskCard = ({ task, index }) => {
  const categories = {
    'DEEP_FOCUS': { label: '🧠 Deep Focus', color: '#3b82f6' },
    'REACTIVE': { label: '⚡ Reactive', color: '#f59e0b' },
    'BATCH_PROCESSING': { label: '📦 Batch Processing', color: '#8b5cf6' },
    'CREATIVE': { label: '🎨 Creative', color: '#ec4899' },
    'LIGHT_TASKS': { label: '✅ Light Tasks', color: '#10b981' }
  };

  return (
    <motion.div
      className="completed-task-card"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.03 }}
    >
      <div className="completed-icon">✅</div>
      <div className="completed-info">
        <h4>{task.activity}</h4>
        <div className="completed-meta">
          <span className="completed-category" style={{ color: categories[task.category]?.color }}>
            {categories[task.category]?.label}
          </span>
          <span className="completed-duration">{task.duration} min</span>
          <span className="completed-weight">Weight: {task.weight}/5</span>
          <span className="completed-time">
            {new Date(task.timestamp).toLocaleDateString()}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

// Task Modal Component
const TaskModal = ({ title, children, onClose, onSubmit }) => {
  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="task-modal"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={onSubmit} className="modal-form">
          {children}
          
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default Tasks;