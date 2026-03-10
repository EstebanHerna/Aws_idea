# Quick Start Guide - Ultra Improvements

## 🚀 Running the Application

### 1. Install Dependencies (if not already done)
```bash
cd nexusmind-mvp/nexusmind-mvp/@latest
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:5173`

## ✨ New Features to Try

### Dashboard
1. **Hero Section**: See personalized greeting and current time
2. **Right Now Widget**: Check your current focus mode
3. **FAB Menu**: Click the + button (bottom right) to see quick actions
   - Log Activity
   - View Tasks
   - Calendar

### Analytics
1. Navigate to Analytics page (sidebar)
2. **Productivity Score**: See your score out of 100 with ring indicator
3. Change time period: 7 Days / 30 Days / 90 Days
4. Scroll to see all metrics and charts

### Tasks with Timer
1. Go to Tasks page
2. Find any task card
3. **Start Timer**: Click "Start Timer" button
4. **Pause/Resume**: Use controls while timer is running
5. **Stop**: Click stop button to complete
6. See completion time in toast notification

### Bulk Actions
1. In Tasks page, click "Select Multiple"
2. Checkboxes appear on all cards
3. Click cards to select them (or "Select All")
4. Use **Export** or **Delete** buttons
5. Click "Cancel" to exit bulk mode

## 🎨 Theme Toggle
- Click theme button in sidebar (below NexusOwl)
- Switch between dark/light themes
- NexusOwl sleeps in light theme 😴

## 📱 Mobile Testing
1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select mobile device
4. Test responsive features:
   - Hamburger menu
   - Collapsible layouts
   - Touch-friendly buttons

## 🧪 Testing Features

### Timer Test
```
1. Start timer on Task A
2. Try starting timer on Task B → Should show error
3. Pause timer on Task A
4. Resume timer
5. Stop timer → See total time
```

### Bulk Actions Test
```
1. Enable bulk mode
2. Select 3 tasks
3. Check "3 selected" appears
4. Click Export → Success toast
5. Click Delete → Confirmation dialog
6. Cancel bulk mode
```

### Productivity Score Test
```
1. Go to Analytics
2. Change period to 7 days
3. Watch ring animate
4. Hover over score card
5. Check trend indicator
```

## 🎯 Key Interactions

### NexusOwl States
- **Dashboard**: Focused (breathing)
- **Analytics**: Focused (in archetype card)
- **Empty states**: Resting (floating)
- **Light theme**: Resting (sleeping)

### Animations to Notice
- FAB menu expand/collapse
- Timer pulse effect
- Card hover lift
- Score ring fill
- Stats card stagger

## 🔧 Troubleshooting

### Timer not starting?
- Check if another timer is already running
- Stop existing timer first

### Bulk mode not working?
- Make sure you have tasks loaded
- Try refreshing the page

### Score not showing?
- Need at least 5 activities logged
- Check API connection in console

### Styles not loading?
- Clear browser cache
- Hard refresh (Ctrl+Shift+R)

## 📊 Data Requirements

### For Analytics to Work
- Minimum 5 activities logged
- Activities should have:
  - Effectiveness rating (1-5)
  - Category (DEEP_FOCUS, REACTIVE, etc.)
  - Timestamp

### For Timer to Work
- Task must have:
  - Valid briefingId (createAt or createdAt)
  - Meeting title

## 🎉 Demo Mode

### Generate Demo Data
1. Go to Tasks page
2. Click "Generate Demo" button
3. Demo task created with sample data
4. Try timer on demo task
5. Check Analytics after logging activities

## 💡 Pro Tips

1. **Keyboard Shortcuts**: 
   - ESC to close modals
   - Click outside to dismiss

2. **Quick Navigation**:
   - Use sidebar for main pages
   - FAB menu for quick actions

3. **Productivity Tracking**:
   - Log activities regularly
   - Check Analytics weekly
   - Monitor productivity score trend

4. **Task Management**:
   - Star important tasks
   - Use timer for focus sessions
   - Bulk delete completed tasks

5. **Theme Preference**:
   - Dark theme for night work
   - Light theme for day work
   - Preference saved automatically

## 🐛 Known Limitations

1. Timer doesn't persist on page refresh (by design)
2. Bulk delete doesn't call API yet (demo mode)
3. Export creates toast but doesn't download (placeholder)
4. Productivity score uses mock trend data

## 📚 Documentation

- `ULTRA_IMPROVEMENTS_COMPLETE.md` - Full feature list
- `VISUAL_GUIDE.md` - Visual examples
- `README.md` - Project overview

## 🆘 Need Help?

Check browser console for:
- API errors
- State updates
- Component renders

All features log helpful messages!

---

Happy productivity tracking! 🚀✨
