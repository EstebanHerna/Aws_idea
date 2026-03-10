import { useState, useEffect } from 'react';
import { Clock, ChevronUp, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './TimeSelector.css';

const TimeSelector = ({ value, onChange, label, placeholder = "Select time" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hours, setHours] = useState('12');
  const [minutes, setMinutes] = useState('00');
  const [period, setPeriod] = useState('AM');

  // Parse initial value
  useEffect(() => {
    if (value) {
      const [time, ampm] = value.split(' ');
      if (time && ampm) {
        const [h, m] = time.split(':');
        setHours(h);
        setMinutes(m);
        setPeriod(ampm);
      } else if (time) {
        // 24-hour format
        const [h, m] = time.split(':');
        const hour24 = parseInt(h);
        const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24;
        const ampm = hour24 >= 12 ? 'PM' : 'AM';
        setHours(hour12.toString().padStart(2, '0'));
        setMinutes(m);
        setPeriod(ampm);
      }
    }
  }, [value]);

  const updateTime = (newHours, newMinutes, newPeriod) => {
    setHours(newHours);
    setMinutes(newMinutes);
    setPeriod(newPeriod);
    
    // Convert to 24-hour format for form submission
    let hour24 = parseInt(newHours);
    if (newPeriod === 'PM' && hour24 !== 12) hour24 += 12;
    if (newPeriod === 'AM' && hour24 === 12) hour24 = 0;
    
    const timeString = `${hour24.toString().padStart(2, '0')}:${newMinutes}`;
    onChange(timeString);
  };

  const adjustHours = (direction) => {
    const currentHour = parseInt(hours);
    let newHour;
    
    if (direction === 'up') {
      newHour = currentHour === 12 ? 1 : currentHour + 1;
    } else {
      newHour = currentHour === 1 ? 12 : currentHour - 1;
    }
    
    updateTime(newHour.toString().padStart(2, '0'), minutes, period);
  };

  const adjustMinutes = (direction) => {
    const currentMinute = parseInt(minutes);
    let newMinute;
    
    if (direction === 'up') {
      newMinute = currentMinute === 55 ? 0 : currentMinute + 5;
    } else {
      newMinute = currentMinute === 0 ? 55 : currentMinute - 5;
    }
    
    updateTime(hours, newMinute.toString().padStart(2, '0'), period);
  };

  const togglePeriod = () => {
    const newPeriod = period === 'AM' ? 'PM' : 'AM';
    updateTime(hours, minutes, newPeriod);
  };

  const displayTime = value ? `${hours}:${minutes} ${period}` : placeholder;

  return (
    <div className="time-selector">
      {label && <label className="time-selector-label">{label}</label>}
      
      <div className="time-selector-container">
        <motion.button
          type="button"
          className={`time-selector-trigger ${isOpen ? 'open' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Clock size={20} className="time-icon" />
          <span className="time-display">{displayTime}</span>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="time-selector-dropdown"
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <div className="time-picker">
                {/* Hours */}
                <div className="time-column">
                  <button
                    type="button"
                    className="time-adjust-btn"
                    onClick={() => adjustHours('up')}
                  >
                    <ChevronUp size={16} />
                  </button>
                  <div className="time-value hours">{hours}</div>
                  <button
                    type="button"
                    className="time-adjust-btn"
                    onClick={() => adjustHours('down')}
                  >
                    <ChevronDown size={16} />
                  </button>
                </div>

                <div className="time-separator">:</div>

                {/* Minutes */}
                <div className="time-column">
                  <button
                    type="button"
                    className="time-adjust-btn"
                    onClick={() => adjustMinutes('up')}
                  >
                    <ChevronUp size={16} />
                  </button>
                  <div className="time-value minutes">{minutes}</div>
                  <button
                    type="button"
                    className="time-adjust-btn"
                    onClick={() => adjustMinutes('down')}
                  >
                    <ChevronDown size={16} />
                  </button>
                </div>

                {/* AM/PM */}
                <div className="time-column period-column">
                  <motion.button
                    type="button"
                    className={`period-btn ${period === 'AM' ? 'active' : ''}`}
                    onClick={() => updateTime(hours, minutes, 'AM')}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    AM
                  </motion.button>
                  <motion.button
                    type="button"
                    className={`period-btn ${period === 'PM' ? 'active' : ''}`}
                    onClick={() => updateTime(hours, minutes, 'PM')}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    PM
                  </motion.button>
                </div>
              </div>

              {/* Quick Time Buttons */}
              <div className="quick-times">
                <h4>Quick Select</h4>
                <div className="quick-time-grid">
                  {[
                    { label: 'Now', time: new Date() },
                    { label: '9:00 AM', hours: '09', minutes: '00', period: 'AM' },
                    { label: '12:00 PM', hours: '12', minutes: '00', period: 'PM' },
                    { label: '2:00 PM', hours: '02', minutes: '00', period: 'PM' },
                    { label: '5:00 PM', hours: '05', minutes: '00', period: 'PM' },
                    { label: '6:00 PM', hours: '06', minutes: '00', period: 'PM' }
                  ].map((quickTime, index) => (
                    <motion.button
                      key={index}
                      type="button"
                      className="quick-time-btn"
                      onClick={() => {
                        if (quickTime.time) {
                          // Current time
                          const now = new Date();
                          const hour24 = now.getHours();
                          const minute = now.getMinutes();
                          const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24;
                          const ampm = hour24 >= 12 ? 'PM' : 'AM';
                          updateTime(
                            hour12.toString().padStart(2, '0'),
                            minute.toString().padStart(2, '0'),
                            ampm
                          );
                        } else {
                          updateTime(quickTime.hours, quickTime.minutes, quickTime.period);
                        }
                        setIsOpen(false);
                      }}
                      whileHover={{ scale: 1.05, backgroundColor: 'var(--primary-color)' }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {quickTime.label}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="time-selector-actions">
                <button
                  type="button"
                  className="time-action-btn cancel"
                  onClick={() => setIsOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="time-action-btn confirm"
                  onClick={() => setIsOpen(false)}
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="time-selector-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default TimeSelector;