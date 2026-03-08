# NexusMind - Personal Cognitive Load Balancer

AI-powered task management system that learns your productivity patterns and suggests the best time to do each task.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## What's Working

✅ Login screen with dark theme
✅ Briefings dashboard
✅ Activity logging
✅ Smart recommendations
✅ Search and filters
✅ Favorites system
✅ Dark/Light theme toggle
✅ Mobile responsive

## AWS Backend (Already Deployed)

- **Lambda Functions**: 8 functions for tasks, activities, patterns, recommendations
- **DynamoDB Tables**: tasks, activities, patterns, profiles, briefings
- **API Gateway**: REST API endpoints

## Tech Stack

- React 18.2.0
- Vite 7.3.1
- Zustand (state)
- Framer Motion (animations)
- React Hot Toast (notifications)
- Lucide React (icons)
- Axios (API)

## Commands

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview build
```

## Project Structure

```
src/
├── components/
│   ├── common/          # Shared components
│   ├── cognitive/       # Activity & recommendations
│   ├── BriefingCard*    # Card components
│   ├── FilterBar*       # Filters
│   ├── SearchBar*       # Search
│   ├── LoginScreen*     # Login
│   └── ...
├── pages/               # Page components (Dashboard, Analytics, etc.)
├── store/               # Zustand store
├── utils/               # Utilities
├── App.jsx              # Main app
└── main.jsx             # Entry point
```

## Environment

- Node.js 16+
- npm 8+

## License

MIT
