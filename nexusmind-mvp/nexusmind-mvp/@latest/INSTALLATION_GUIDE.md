# 📦 NexusMind Installation Guide

## 🎯 Step-by-Step Installation (Windows)

### Method 1: Using Batch Files (Easiest) ⭐

1. **Navigate to the project folder:**
   ```
   nexusmind-mvp\nexusmind-mvp\@latest
   ```

2. **Double-click `install.bat`**
   - This will automatically install all dependencies
   - Wait for the installation to complete (may take 2-3 minutes)

3. **Double-click `start.bat`**
   - This will start the development server
   - Your browser will open automatically at `http://localhost:5173`

4. **Done! 🎉**

---

### Method 2: Using Command Prompt

1. **Open Command Prompt:**
   - Press `Win + R`
   - Type `cmd` and press Enter

2. **Navigate to project:**
   ```cmd
   cd C:\Users\buu\Downloads\Aws_idea\nexusmind-mvp\nexusmind-mvp\@latest
   ```

3. **Install dependencies:**
   ```cmd
   npm install
   ```

4. **Start the server:**
   ```cmd
   npm run dev
   ```

5. **Open browser:**
   - Go to `http://localhost:5173`

---

### Method 3: Using Git Bash (If Installed)

1. **Open Git Bash in the project folder**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm run dev
   ```

---

## ✅ Verify Installation

After starting the server, you should see:

```
  VITE v7.3.1  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

## 🎨 What You'll See

1. **Premium dark theme** with animated gradient background
2. **NexusMind header** with theme toggle and action buttons
3. **Search bar** at the top
4. **Empty state** with "Generate Demo" button
5. Click **"Generate Demo"** to create a sample briefing

## 🔧 Installed Dependencies

The following packages will be installed:

```json
{
  "framer-motion": "^11.0.0",      // Animations
  "lucide-react": "^0.344.0",      // Icons
  "recharts": "^2.12.0",           // Charts (ready for analytics)
  "react-hot-toast": "^2.4.1",     // Notifications
  "jspdf": "^2.5.1",               // PDF export
  "html2canvas": "^1.4.1",         // HTML to canvas
  "zustand": "^4.5.0"              // State management
}
```

## 🚨 Common Issues & Solutions

### Issue 1: PowerShell Execution Policy Error
**Error:** "execution of scripts is disabled on this system"

**Solution:** Use Command Prompt or the batch files instead.

---

### Issue 2: npm not recognized
**Error:** "'npm' is not recognized as an internal or external command"

**Solution:** 
1. Install Node.js from https://nodejs.org/
2. Restart Command Prompt
3. Try again

---

### Issue 3: Port 5173 already in use
**Error:** "Port 5173 is already in use"

**Solution:**
```cmd
npm run dev -- --port 3000
```

---

### Issue 4: Module not found
**Error:** "Cannot find module 'framer-motion'"

**Solution:**
```cmd
npm install
```

---

## 🎯 Quick Test

After installation, test these features:

1. ✅ Click "Generate Demo" button
2. ✅ Wait for briefing to appear
3. ✅ Click on a briefing card to open modal
4. ✅ Try the search bar (type anything)
5. ✅ Click the star icon to favorite
6. ✅ Click "Export PDF" button
7. ✅ Toggle dark/light theme (sun/moon icon)

## 📱 Mobile Testing

To test on mobile devices:

1. **Find your local IP:**
   ```cmd
   ipconfig
   ```
   Look for "IPv4 Address"

2. **Start with host flag:**
   ```cmd
   npm run dev -- --host
   ```

3. **Open on mobile:**
   ```
   http://YOUR_IP:5173
   ```

## 🎉 Success Checklist

- [ ] Dependencies installed without errors
- [ ] Development server starts successfully
- [ ] Browser opens to localhost:5173
- [ ] NexusMind interface loads
- [ ] Can generate demo briefing
- [ ] Animations are smooth
- [ ] Theme toggle works
- [ ] Search functionality works
- [ ] Modal opens when clicking cards

## 🆘 Still Having Issues?

1. **Check Node.js version:**
   ```cmd
   node --version
   ```
   Should be v16 or higher

2. **Clear npm cache:**
   ```cmd
   npm cache clean --force
   ```

3. **Delete and reinstall:**
   ```cmd
   rmdir /s /q node_modules
   del package-lock.json
   npm install
   ```

4. **Check for errors in console:**
   - Open browser DevTools (F12)
   - Look for red errors in Console tab

## 📞 Need Help?

- Check the main README.md for more details
- Review SETUP.md for technical information
- Ensure all prerequisites are met

---

**Happy coding! 🚀**

*NexusMind - Personal Cognitive Load Balancer*
