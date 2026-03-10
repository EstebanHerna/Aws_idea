import { useState, useEffect } from 'react';
import { Play, Pause, Square } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { useStore } from '../store/useStore';
import './TaskTimer.css';

const TaskTimer = ({ briefingId, briefingTitle }) => {
  const { activeTimer, startTimer, stopTimer, pauseTimer, resumeTimer, getTimerElapsed } = useStore();
  const [elapsed, setElapsed] = useState(0);
  const isActive = activeTimer?.briefingId === briefingId;
  const isPaused = isActive && !activeTimer?.startTime;

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setElapsed(getTimerElapsed());
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, getTimerElapsed]);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    if (activeTimer && activeTimer.briefingId !== briefingId) {
      toast.error('Stop the current timer first');
      return;
    }
    startTimer(briefingId);
    toast.success(`Timer started for ${briefingTitle}`);
  };

  const handlePause = () => {
    pauseTimer();
    toast('Timer paused');
  };

  const handleResume = () => {
    resumeTimer();
    toast.success('Timer resumed');
  };

  const handleStop = () => {
    const totalSeconds = stopTimer();
    const minutes = Math.floor(totalSeconds / 60);
    toast.success(`Task completed in ${minutes} minutes!`);
  };

  if (!isActive) {
    return (
      <motion.button
        className="timer-btn timer-start"
        onClick={handleStart}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Play size={16} />
        <span>Start Timer</span>
      </motion.button>
    );
  }

  return (
    <div className="timer-active">
      <div className="timer-display">
        <div className="timer-pulse" />
        <span className="timer-time">{formatTime(elapsed)}</span>
      </div>
      <div className="timer-controls">
        {isPaused ? (
          <motion.button
            className="timer-btn timer-resume"
            onClick={handleResume}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Play size={16} />
          </motion.button>
        ) : (
          <motion.button
            className="timer-btn timer-pause"
            onClick={handlePause}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Pause size={16} />
          </motion.button>
        )}
        <motion.button
          className="timer-btn timer-stop"
          onClick={handleStop}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Square size={16} />
        </motion.button>
      </div>
    </div>
  );
};

export default TaskTimer;
