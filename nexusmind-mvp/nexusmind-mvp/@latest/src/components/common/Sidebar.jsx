import { NavLink, useNavigate } from 'react-router-dom';
import { Home, CheckSquare, Activity, Calendar, Settings, Menu, X, LogOut, Moon, Sun, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useStore } from '../../store/useStore';
import NexusOwl from './NexusOwl';
import './Sidebar.css';

const Sidebar = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [owlState, setOwlState] = useState('focused');
  const navigate = useNavigate();
  const { theme, toggleTheme } = useStore();

  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/tasks', icon: CheckSquare, label: 'Tasks' },
    { path: '/briefings', icon: FileText, label: 'Briefings' },
    { path: '/analytics', icon: Activity, label: 'Analytics' },
    { path: '/calendar', icon: Calendar, label: 'Calendar' },
    { path: '/settings', icon: Settings, label: 'Settings' }
  ];

  const handleLogoClick = () => {
    setOwlState('celebrating');
    navigate('/dashboard');
    setTimeout(() => setOwlState('focused'), 1200);
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button className="mobile-menu-btn" onClick={toggleSidebar}>
        <Menu size={24} />
      </button>

      {/* Overlay for mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="sidebar-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={`sidebar ${isOpen ? 'open' : ''}`}
        initial={false}
        animate={{
          x: isOpen ? 0 : undefined
        }}
      >
        {/* Close button for mobile */}
        <button className="sidebar-close-btn" onClick={toggleSidebar}>
          <X size={20} />
        </button>

        {/* Logo Section */}
        <div className="sidebar-logo" onClick={handleLogoClick}>
          <div className="logo-icon-wrapper">
            <NexusOwl state={owlState} size="medium" />
          </div>
          <div className="logo-text">
            <h1 className="logo-gradient">NexusMind</h1>
            <p className="tagline">Cognitive Load Balancer</p>
          </div>
        </div>

        {/* User Badge */}
        {user && (
          <div className="sidebar-user">
            <div className="user-avatar-sidebar">
              {localStorage.getItem('nexusmind-avatar') ? (
                <img 
                  src={localStorage.getItem('nexusmind-avatar')} 
                  alt="Avatar" 
                  className="avatar-image-sidebar" 
                />
              ) : (
                user.charAt(0).toUpperCase()
              )}
            </div>
            <div className="user-info">
              <span className="user-name-sidebar">{user}</span>
              <span className="user-status">Active</span>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.exact}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
              onClick={() => setIsOpen(false)}
            >
              <item.icon size={20} className="nav-icon" />
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Mascot Widget */}
        <div className="sidebar-mascot-widget">
          <NexusOwl state="resting" size="small" />
          <p className="mascot-tip">
            {getRandomTip()}
          </p>
        </div>

        {/* Theme Toggle */}
        <button className="sidebar-theme-toggle" onClick={toggleTheme}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </button>

        {/* Logout Button */}
        {user && (
          <button className="sidebar-logout" onClick={onLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        )}

        {/* Footer */}
        <div className="sidebar-footer">
          <p className="version">v1.0.0</p>
        </div>
      </motion.aside>
    </>
  );
};

// Helper function for random tips
const getRandomTip = () => {
  const tips = [
    "Deep focus hours ahead",
    "Perfect time for creative work",
    "Take a break soon",
    "You're on a roll!",
    "Stay focused, you've got this",
    "Remember to log activities",
    "Check your analytics",
    "Great productivity today!"
  ];
  return tips[Math.floor(Math.random() * tips.length)];
};

export default Sidebar;
