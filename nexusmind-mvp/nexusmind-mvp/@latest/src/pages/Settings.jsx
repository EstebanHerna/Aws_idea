import { useState } from 'react';
import { Moon, Sun, Bell, Download, Upload, Trash2, User, Zap, Save, Camera } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { useStore } from '../store/useStore';
import NexusOwl from '../components/common/NexusOwl';
import './Settings.css';

const Settings = ({ user }) => {
  const { theme, toggleTheme } = useStore();
  const [activeTab, setActiveTab] = useState('appearance');
  const [avatarUrl, setAvatarUrl] = useState(localStorage.getItem('nexusmind-avatar') || '');
  const [settings, setSettings] = useState(() => {
    // Load settings from localStorage on initialization
    const savedSettings = localStorage.getItem('nexusmind_settings');
    return savedSettings ? JSON.parse(savedSettings) : {
      // Appearance
      theme: theme,
      
      // Notifications
      enableNotifications: true,
      taskReminders: true,
      peakHoursAlert: true,
      dailySummary: true,
      
      // Profile
      displayName: user,
      email: '',
      timezone: 'America/New_York',
      
      // Preferences
      defaultView: 'dashboard',
      taskSortBy: 'fitScore',
      showRecommendations: true,
      autoLogActivities: false,
      
      // Data
      dataRetention: 90,
      exportFormat: 'json'
    };
  });

  const tabs = [
    { id: 'appearance', label: 'Appearance', icon: Sun },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'preferences', label: 'Preferences', icon: Zap },
    { id: 'data', label: 'Data & Privacy', icon: Download },
    { id: 'about', label: 'About', icon: Zap }
  ];

  const handleSave = () => {
    // Save settings to localStorage
    localStorage.setItem('nexusmind_settings', JSON.stringify(settings));
    if (avatarUrl) {
      localStorage.setItem('nexusmind-avatar', avatarUrl);
    }
    toast.success('Settings saved successfully! ✅');
  };

  const handleAvatarChange = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const imageUrl = event.target.result;
          setAvatarUrl(imageUrl);
          localStorage.setItem('nexusmind-avatar', imageUrl);
          toast.success('Avatar updated! 📸');
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const removeAvatar = () => {
    setAvatarUrl('');
    localStorage.removeItem('nexusmind-avatar');
    toast.success('Avatar removed! 🗑️');
  };

  const handleExportData = () => {
    const data = {
      user,
      settings,
      exportedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nexusmind-data-${Date.now()}.json`;
    a.click();
    
    toast.success('Data exported successfully! 📦');
  };

  const handleImportData = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          setSettings(data.settings);
          toast.success('Data imported successfully! 📥');
        } catch (error) {
          toast.error('Invalid file format ❌');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleClearData = () => {
    if (confirm('Are you sure you want to clear all your data? This cannot be undone.')) {
      localStorage.clear();
      toast.success('All data cleared! 🗑️');
      setTimeout(() => window.location.reload(), 1000);
    }
  };

  return (
    <div className="page-container settings-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Customize your experience</p>
        </div>
        <button className="btn-primary" onClick={handleSave}>
          <Save size={18} />
          Save Changes
        </button>
      </div>

      <div className="settings-layout">
        {/* Tabs Sidebar */}
        <div className="settings-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon size={20} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="settings-content">
          {activeTab === 'appearance' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="settings-section"
            >
              <h2>Appearance</h2>
              <p className="section-description">Customize how NexusMind looks</p>

              <div className="setting-item">
                <div className="setting-info">
                  <div className="setting-label">Theme</div>
                  <div className="setting-description">
                    Choose between light and dark mode
                  </div>
                </div>
                <button 
                  className="theme-toggle-btn"
                  onClick={() => {
                    toggleTheme();
                    setSettings({ ...settings, theme: theme === 'dark' ? 'light' : 'dark' });
                  }}
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun size={20} />
                      <span>Light Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon size={20} />
                      <span>Dark Mode</span>
                    </>
                  )}
                </button>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <div className="setting-label">Mascot Animations</div>
                  <div className="setting-description">
                    Nexus the Owl animations
                  </div>
                </div>
                <label className="toggle-switch">
                  <input type="checkbox" defaultChecked />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="mascot-preview">
                <NexusOwl state="celebrating" size="large" />
                <p>Nexus says hi! 👋</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'notifications' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="settings-section"
            >
              <h2>Notifications</h2>
              <p className="section-description">Manage your notification preferences</p>

              <div className="setting-item">
                <div className="setting-info">
                  <div className="setting-label">Enable Notifications</div>
                  <div className="setting-description">
                    Receive notifications from NexusMind
                  </div>
                </div>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={settings.enableNotifications}
                    onChange={(e) => setSettings({ ...settings, enableNotifications: e.target.checked })}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <div className="setting-label">Task Reminders</div>
                  <div className="setting-description">
                    Get reminded about upcoming tasks
                  </div>
                </div>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={settings.taskReminders}
                    onChange={(e) => setSettings({ ...settings, taskReminders: e.target.checked })}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <div className="setting-label">Peak Hours Alert</div>
                  <div className="setting-description">
                    Notify when you're in peak productivity hours
                  </div>
                </div>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={settings.peakHoursAlert}
                    onChange={(e) => setSettings({ ...settings, peakHoursAlert: e.target.checked })}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <div className="setting-label">Daily Summary</div>
                  <div className="setting-description">
                    Receive a daily productivity summary
                  </div>
                </div>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={settings.dailySummary}
                    onChange={(e) => setSettings({ ...settings, dailySummary: e.target.checked })}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="settings-section"
            >
              <h2>Profile</h2>
              <p className="section-description">Manage your profile information</p>

              <div className="profile-avatar">
                <div className="avatar-circle">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Avatar" className="avatar-image" />
                  ) : (
                    user.charAt(0).toUpperCase()
                  )}
                </div>
                <div className="avatar-actions">
                  <button className="btn-secondary" onClick={handleAvatarChange}>
                    <Camera size={16} />
                    Change Avatar
                  </button>
                  {avatarUrl && (
                    <button className="btn-danger-outline" onClick={removeAvatar}>
                      Remove
                    </button>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label>Display Name</label>
                <input 
                  type="text" 
                  value={settings.displayName}
                  onChange={(e) => setSettings({ ...settings, displayName: e.target.value })}
                  placeholder="Your name"
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  placeholder="your@email.com"
                />
              </div>

              <div className="form-group">
                <label>Timezone</label>
                <select 
                  className="dark-compatible-select"
                  value={settings.timezone}
                  onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                >
                  <option value="America/New_York">Eastern Time (ET)</option>
                  <option value="America/Chicago">Central Time (CT)</option>
                  <option value="America/Denver">Mountain Time (MT)</option>
                  <option value="America/Los_Angeles">Pacific Time (PT)</option>
                  <option value="Europe/London">London (GMT)</option>
                  <option value="Europe/Paris">Paris (CET)</option>
                  <option value="Asia/Tokyo">Tokyo (JST)</option>
                </select>
              </div>
            </motion.div>
          )}

          {activeTab === 'preferences' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="settings-section"
            >
              <h2>Preferences</h2>
              <p className="section-description">Customize your workflow</p>

              <div className="form-group">
                <label>Default View</label>
                <select 
                  className="dark-compatible-select"
                  value={settings.defaultView}
                  onChange={(e) => setSettings({ ...settings, defaultView: e.target.value })}
                >
                  <option value="dashboard">Dashboard</option>
                  <option value="tasks">Tasks</option>
                  <option value="analytics">Analytics</option>
                  <option value="calendar">Calendar</option>
                </select>
              </div>

              <div className="form-group">
                <label>Default Task Sort</label>
                <select 
                  className="dark-compatible-select"
                  value={settings.taskSortBy}
                  onChange={(e) => setSettings({ ...settings, taskSortBy: e.target.value })}
                >
                  <option value="fitScore">Best Fit Now</option>
                  <option value="deadline">Deadline</option>
                  <option value="priority">Priority</option>
                  <option value="created">Created Date</option>
                </select>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <div className="setting-label">Show Recommendations</div>
                  <div className="setting-description">
                    Display AI-powered task recommendations
                  </div>
                </div>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={settings.showRecommendations}
                    onChange={(e) => setSettings({ ...settings, showRecommendations: e.target.checked })}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <div className="setting-label">Auto-log Activities</div>
                  <div className="setting-description">
                    Automatically track completed tasks
                  </div>
                </div>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={settings.autoLogActivities}
                    onChange={(e) => setSettings({ ...settings, autoLogActivities: e.target.checked })}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </motion.div>
          )}

          {activeTab === 'data' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="settings-section"
            >
              <h2>Data & Privacy</h2>
              <p className="section-description">Manage your data and privacy settings</p>

              <div className="form-group">
                <label>Data Retention</label>
                <select 
                  className="dark-compatible-select"
                  value={settings.dataRetention}
                  onChange={(e) => setSettings({ ...settings, dataRetention: parseInt(e.target.value) })}
                >
                  <option value="30">30 days</option>
                  <option value="90">90 days</option>
                  <option value="180">6 months</option>
                  <option value="365">1 year</option>
                  <option value="-1">Forever</option>
                </select>
                <small>How long to keep your activity data</small>
              </div>

              <div className="data-actions">
                <button className="data-action-btn export" onClick={handleExportData}>
                  <Download size={20} />
                  <div>
                    <div className="action-title">Export Data</div>
                    <div className="action-description">Download all your data</div>
                  </div>
                </button>

                <button className="data-action-btn import" onClick={handleImportData}>
                  <Upload size={20} />
                  <div>
                    <div className="action-title">Import Data</div>
                    <div className="action-description">Restore from backup</div>
                  </div>
                </button>

                <button className="data-action-btn danger" onClick={handleClearData}>
                  <Trash2 size={20} />
                  <div>
                    <div className="action-title">Clear All Data</div>
                    <div className="action-description">Delete everything (cannot be undone)</div>
                  </div>
                </button>
              </div>

              <div className="privacy-info">
                <h3>Privacy Information</h3>
                <ul>
                  <li>Your data is stored locally in your browser</li>
                  <li>We use AWS services for backend processing</li>
                  <li>No data is shared with third parties</li>
                  <li>You can export or delete your data anytime</li>
                </ul>
              </div>
            </motion.div>
          )}

          {activeTab === 'about' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="settings-section"
            >
              <h2>About NexusMind</h2>
              <p className="section-description">AI-Powered Cognitive Load Balancer</p>

              <div className="about-card">
                <div className="about-logo">
                  <NexusOwl state="focused" size="xlarge" />
                </div>
                <div className="about-info">
                  <h3>NexusMind v1.0.0</h3>
                  <p>Your intelligent productivity companion powered by AWS AI</p>
                </div>
              </div>

              <div className="about-features">
                <h3>Key Features</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <span className="feature-icon">🧠</span>
                    <h4>Cognitive Profiling</h4>
                    <p>AI analyzes your work patterns</p>
                  </div>
                  <div className="feature-card">
                    <span className="feature-icon">📊</span>
                    <h4>Real-time Analytics</h4>
                    <p>Track productivity metrics</p>
                  </div>
                  <div className="feature-card">
                    <span className="feature-icon">⚡</span>
                    <h4>Smart Recommendations</h4>
                    <p>Personalized task suggestions</p>
                  </div>
                  <div className="feature-card">
                    <span className="feature-icon">🎯</span>
                    <h4>Peak Performance</h4>
                    <p>Identify your best hours</p>
                  </div>
                </div>
              </div>

              <div className="about-tech">
                <h3>Built With</h3>
                <div className="tech-stack">
                  <span className="tech-badge">React</span>
                  <span className="tech-badge">AWS Lambda</span>
                  <span className="tech-badge">DynamoDB</span>
                  <span className="tech-badge">API Gateway</span>
                  <span className="tech-badge">Framer Motion</span>
                  <span className="tech-badge">Recharts</span>
                </div>
              </div>

              <div className="about-footer">
                <p>Made with ❤️ for the AWS AI League</p>
                <p className="version-info">© 2024 NexusMind. All rights reserved.</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
