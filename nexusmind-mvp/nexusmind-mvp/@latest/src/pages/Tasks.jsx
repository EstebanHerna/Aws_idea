import { useState, useEffect } from 'react';
import { Plus, Clock, Play, Pause, Square, Calendar, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import NexusOwl from '../components/common/NexusOwl';
import { API_URL } from '../config';
import './Tasks.css';

const Tasks = ({ user }) => {
  const [activeTab, setActiveTab] = useState('log'); // 'log' or 'create'
  const [completedTasks, setCompletedTasks] = useState([]);
  const [futureTasks, setFutureTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Log Activity Form State
  const [logForm, setLogForm] = useState({
    activity: '',
    weight: 3,
    category: 'DEEP_FOCUS',
    startTime: '',
    endTime: ''
  });

  // Create Future Task Form State
  const [createForm, setCreateForm] = useState({
    activity: '',
    difficulty: 3,
    category: 'DEEP_FOCUS',
    estimatedDuration: 60
  });

  // Timer State for Future Tasks
  const [activeTimer, setActiveTimer] = useState(null);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, [user]);

  // Timer Effect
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
      // Fetch completed tasks (logged activities)
      const completedResponse = await axios.get(`${API_URL}/activities?userId=${user}`);
      setCompletedTasks(completedResponse.data.activities || []);
      
      // Fetch future tasks
      const futureResponse = await axios.get(`${API_URL}/tasks?userId=${user}`);
      setFutureTasks(futureResponse.data.tasks || []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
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
        userId: user,
        activity: logForm.activity,
        weight: logForm.weight,
        category: logForm.category,
        startTime: logForm.startTime,
        endTime: logForm.endTime,
        duration: calculateDuration(logForm.startTime, logForm.endTime),
        timestamp: new Date().toISOString()
      };

      await axios.post(`${API_URL}/activities`, activityData);
      toast.success('Activity logged successfully! ✅');
      
      // Reset form
      setLogForm({
        activity: '',
        weight: 3,
        category: 'DEEP_FOCUS',
        startTime: '',
        endTime: ''
      });
      
      fetchTasks();
    } catch (error) {
      console.error('Error logging activity:', error);
      toast.error('Failed to log activity ❌');
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    
    if (!createForm.activity) {
      toast.error('Please enter an activity');
      return;
    }

    try {
      const taskData = {
        userId: user,
        activity: createForm.activity,
        difficulty: createForm.difficulty,
        category: createForm.category,
        estimatedDuration: createForm.estimatedDuration,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      // AI assigns optimal time based on user habits
      const response = await axios.post(`${API_URL}/tasks/assign`, taskData);
      const assignedTime = response.data.assignedTime;
      
      toast.success(`Task scheduled for ${new Date(assignedTime).toLocaleTimeString()}! 🎯`);
      
      // Reset form
      setCreateForm({
        activity: '',
        difficulty: 3,
        category: 'DEEP_FOCUS',
        estimatedDuration: 60
      });
      
      fetchTasks();
    } catch (error) {
      console.error('Error creating task:', error);
      toast.error('Failed to create task ❌');
    }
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
    const task = futureTasks.find(t => t.id === taskId);
    
    if (task) {
      try {
        // Log the completed task with actual duration
        await axios.post(`${API_URL}/activities`, {
          userId: user,
          activity: task.activity,
          weight: task.difficulty,
          category: task.category,
          startTime: new Date(Date.now() - duration * 1000).toISOString(),
          endTime: new Date().toISOString(),
          duration: duration,
          timestamp: new Date().toISOString()
        });
        
        // Mark task as completed
        await axios.patch(`${API_URL}/tasks/${taskId}`, { status: 'completed' });
        
        toast.success(`Task completed in ${formatTime(duration)}! 🎉`);
        fetchTasks();
      } catch (error) {
        toast.error('Failed to complete task');
      }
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

  const categories = [
    { value: 'DEEP_FOCUS', label: '🧠 Deep Focus', color: '#3b82f6' },
    { value: 'REACTIVE', label: '⚡ Reactive', color: '#f59e0b' },
    { value: 'BATCH_PROCESSING', label: '📦 Batch Processing', color: '#8b5cf6' },
    { value: 'CREATIVE', label: '🎨 Creative', color: '#ec4899' },
    { value: 'LIGHT_TASKS', label: '✅ Light Tasks', color: '#10b981' }
  ];

  return (
    <div className="page-container tasks-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Tasks</h1>
          <p className="page-subtitle">Log activities and manage future tasks</p>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="tasks-tabs">
        <button 
          className={`task-tab ${activeTab === 'log' ? 'active' : ''}`}
          onClick={() => setActiveTab('log')}
        >
          <Clock size={20} />
          Log Completed Activity
        </button>
        <button 
          className={`task-tab ${activeTab === 'create' ? 'active' : ''}`}
          onClick={() => setActiveTab('create')}
        >
          <Plus size={20} />
          Create Future Task
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'log' ? (
          <motion.div
            key="log"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="task-content"
          >
            {/* Log Activity Form */}
            <div className="task-form-card">
              <h2>Log Completed Activity</h2>
              <p className="form-description">Record an activity you've already completed</p>
              
              <form onSubmit={handleLogActivity} className="task-form">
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

                <div className="form-row">
                  <div className="form-group">
                    <label>Weight (1-5)</label>
                    <input
                      type="number"
                      min="1"
                      max="5"
                      value={logForm.weight}
                      onChange={(e) => setLogForm({ ...logForm, weight: parseInt(e.target.value) })}
                      required
                    />
                    <small>How demanding was this activity?</small>
                  </div>

                  <div className="form-group">
                    <label>Category</label>
                    <select
                      value={logForm.category}
                      onChange={(e) => setLogForm({ ...logForm, category: e.target.value })}
                      required
                    >
                      {categories.map(cat => (
                        <option key={cat.value} value={cat.value}>{cat.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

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

                <button type="submit" className="btn-primary btn-submit">
                  <Clock size={18} />
                  Log Activity
                </button>
              </form>
            </div>

            {/* Completed Tasks List */}
            <div className="tasks-list-section">
              <h3>Recently Logged Activities</h3>
              {completedTasks.length === 0 ? (
                <div className="empty-state-small">
                  <NexusOwl state="resting" size="medium" />
                  <p>No activities logged yet</p>
                </div>
              ) : (
                <div className="tasks-list">
                  {completedTasks.slice(0, 10).map((task, index) => (
                    <motion.div
                      key={index}
                      className="task-item completed"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className="task-icon">✅</div>
                      <div className="task-info">
                        <h4>{task.activity}</h4>
                        <div className="task-meta">
                          <span className="task-category">{categories.find(c => c.value === task.category)?.label}</span>
                          <span className="task-duration">{task.duration} min</span>
                          <span className="task-weight">Weight: {task.weight}/5</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="create"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="task-content"
          >
            {/* Create Future Task Form */}
            <div className="task-form-card">
              <h2>Create Future Task</h2>
              <p className="form-description">AI will assign the optimal time based on your habits</p>
              
              <form onSubmit={handleCreateTask} className="task-form">
                <div className="form-group">
                  <label>Activity Name</label>
                  <input
                    type="text"
                    value={createForm.activity}
                    onChange={(e) => setCreateForm({ ...createForm, activity: e.target.value })}
                    placeholder="e.g., Review quarterly reports"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Difficulty (1-5)</label>
                    <input
                      type="number"
                      min="1"
                      max="5"
                      value={createForm.difficulty}
                      onChange={(e) => setCreateForm({ ...createForm, difficulty: parseInt(e.target.value) })}
                      required
                    />
                    <small>How challenging is this task?</small>
                  </div>

                  <div className="form-group">
                    <label>Category</label>
                    <select
                      value={createForm.category}
                      onChange={(e) => setCreateForm({ ...createForm, category: e.target.value })}
                      required
                    >
                      {categories.map(cat => (
                        <option key={cat.value} value={cat.value}>{cat.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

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

                <button type="submit" className="btn-primary btn-submit">
                  <Zap size={18} />
                  Create Task (AI will schedule)
                </button>
              </form>
            </div>

            {/* Future Tasks List with Timer */}
            <div className="tasks-list-section">
              <h3>Scheduled Tasks</h3>
              {futureTasks.length === 0 ? (
                <div className="empty-state-small">
                  <NexusOwl state="thinking" size="medium" />
                  <p>No future tasks scheduled yet</p>
                </div>
              ) : (
                <div className="tasks-list">
                  {futureTasks.map((task, index) => (
                    <motion.div
                      key={task.id || index}
                      className="task-item future"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className="task-icon">
                        <Calendar size={20} />
                      </div>
                      <div className="task-info">
                        <h4>{task.activity}</h4>
                        <div className="task-meta">
                          <span className="task-category">{categories.find(c => c.value === task.category)?.label}</span>
                          <span className="task-time">
                            {task.assignedTime ? new Date(task.assignedTime).toLocaleTimeString() : 'Scheduling...'}
                          </span>
                          <span className="task-duration">{task.estimatedDuration} min</span>
                        </div>
                      </div>
                      
                      {/* Timer Controls */}
                      <div className="task-timer">
                        {activeTimer === task.id ? (
                          <>
                            <div className="timer-display">{formatTime(timerSeconds)}</div>
                            <div className="timer-controls">
                              {timerRunning ? (
                                <button className="btn-timer pause" onClick={pauseTimer}>
                                  <Pause size={16} />
                                </button>
                              ) : (
                                <button className="btn-timer resume" onClick={resumeTimer}>
                                  <Play size={16} />
                                </button>
                              )}
                              <button className="btn-timer stop" onClick={() => stopTimer(task.id)}>
                                <Square size={16} />
                              </button>
                            </div>
                          </>
                        ) : (
                          <button className="btn-timer start" onClick={() => startTimer(task.id)}>
                            <Play size={16} />
                            Start
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Tasks;
