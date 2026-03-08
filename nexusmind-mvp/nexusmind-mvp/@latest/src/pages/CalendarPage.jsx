import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { useStore } from '../store/useStore';
import { API_URL } from '../config';
import './CalendarPage.css';

const CalendarPage = ({ user }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('week'); // 'week' or 'day'
  const [briefings, setBriefings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBriefings();
  }, [user]);

  const fetchBriefings = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/briefings?userId=${user}`);
      setBriefings(response.data.briefings || []);
    } catch (error) {
      console.error('Error fetching briefings:', error);
      toast.error('Failed to load calendar data');
    } finally {
      setLoading(false);
    }
  };

  const getWeekDays = () => {
    const start = new Date(currentDate);
    start.setDate(start.getDate() - start.getDay()); // Start from Sunday
    
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      return date;
    });
  };

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const weekDays = getWeekDays();

  const previousWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const nextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const formatHour = (hour) => {
    if (hour === 0) return '12 AM';
    if (hour < 12) return `${hour} AM`;
    if (hour === 12) return '12 PM';
    return `${hour - 12} PM`;
  };

  const formatWeekRange = () => {
    const start = weekDays[0];
    const end = weekDays[6];
    return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  };

  const getEventsForDay = (date) => {
    return briefings.filter(briefing => {
      const briefingDate = new Date(briefing.meetingTime || briefing.createAt);
      return briefingDate.toDateString() === date.toDateString();
    });
  };

  const getEventAtHour = (date, hour) => {
    const events = getEventsForDay(date);
    return events.find(event => {
      const eventDate = new Date(event.meetingTime || event.createAt);
      return eventDate.getHours() === hour;
    });
  };

  const isPeakHour = (hour) => {
    // Peak hours: 9-11 AM and 2-4 PM
    return (hour >= 9 && hour <= 11) || (hour >= 14 && hour <= 16);
  };

  const getCurrentTimePosition = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    return ((hours * 60 + minutes) / (24 * 60)) * 100;
  };

  if (loading) {
    return (
      <div className="page-container calendar-page">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading calendar...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container calendar-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Calendar</h1>
          <p className="page-subtitle">Your schedule at a glance</p>
        </div>
      </div>

      {/* Calendar Header */}
      <div className="calendar-header">
        <div className="calendar-nav">
          <button className="nav-btn" onClick={previousWeek}>
            <ChevronLeft size={20} />
          </button>
          <h2 className="calendar-title">{formatWeekRange()}</h2>
          <button className="nav-btn" onClick={nextWeek}>
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="calendar-actions">
          <button className="btn-secondary" onClick={goToToday}>
            <CalendarIcon size={18} />
            Today
          </button>
          <div className="view-toggle">
            <button 
              className={view === 'week' ? 'active' : ''}
              onClick={() => setView('week')}
            >
              Week
            </button>
            <button 
              className={view === 'day' ? 'active' : ''}
              onClick={() => setView('day')}
            >
              Day
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="calendar-container">
        <div className="calendar-grid">
          {/* Time Column */}
          <div className="time-column">
            <div className="time-header">Time</div>
            {hours.map(hour => (
              <div key={hour} className="time-slot">
                {formatHour(hour)}
              </div>
            ))}
          </div>

          {/* Day Columns */}
          {weekDays.map((day, dayIndex) => (
            <div key={dayIndex} className="day-column">
              <div className={`day-header ${isToday(day) ? 'today' : ''}`}>
                <div className="day-name">
                  {day.toLocaleDateString('en-US', { weekday: 'short' })}
                </div>
                <div className="day-number">
                  {day.getDate()}
                </div>
              </div>

              <div className="day-content">
                {hours.map(hour => {
                  const event = getEventAtHour(day, hour);
                  const isPeak = isPeakHour(hour);

                  return (
                    <div 
                      key={hour} 
                      className={`calendar-slot ${isPeak ? 'peak-hour' : ''}`}
                    >
                      {event && (
                        <motion.div
                          className="event-block"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          whileHover={{ scale: 1.02 }}
                        >
                          <div className="event-title">{event.meetingTitle}</div>
                          <div className="event-time">
                            <Clock size={12} />
                            {formatHour(hour)}
                          </div>
                        </motion.div>
                      )}
                      {isPeak && !event && (
                        <div className="peak-indicator">
                          <span className="peak-dot"></span>
                          <span className="peak-label">Peak</span>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Current Time Indicator */}
                {isToday(day) && (
                  <div 
                    className="current-time-line"
                    style={{ top: `${getCurrentTimePosition()}%` }}
                  >
                    <div className="time-dot"></div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="calendar-legend">
        <div className="legend-item">
          <div className="legend-color event"></div>
          <span>Scheduled Events</span>
        </div>
        <div className="legend-item">
          <div className="legend-color peak"></div>
          <span>Peak Performance Hours</span>
        </div>
        <div className="legend-item">
          <div className="legend-color current"></div>
          <span>Current Time</span>
        </div>
      </div>

      {/* Stats */}
      <div className="calendar-stats">
        <div className="stat-item">
          <div className="stat-value">{briefings.length}</div>
          <div className="stat-label">Total Events</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{getEventsForDay(new Date()).length}</div>
          <div className="stat-label">Today</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">
            {weekDays.reduce((acc, day) => acc + getEventsForDay(day).length, 0)}
          </div>
          <div className="stat-label">This Week</div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
