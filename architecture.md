 # Pomodoro Timer Web App Architecture

## Overview
This document summarizes the architecture proposal for a Pomodoro timer web app using Flask + HTML/CSS/JavaScript. The goal is to build a simple, extensible, user-friendly productivity tool.

## 1. Project Structure
```
/1.pomodoro/
  app.py
  requirements.txt
  templates/
    index.html
  static/
    css/
      styles.css
    js/
      timer.js
    assets/
      bell.mp3
```

- `app.py`: Flask app entry point
- `templates/index.html`: UI layout
- `static/css/styles.css`: styling
- `static/js/timer.js`: timer logic, state management, DOM updates

## 2. Flask Layer
- Route `GET /` returns `index.html`
- Serve static assets from `static/`
- Optional APIs: `POST /api/save-settings`, `GET /api/load-settings` for persistence and analytics

### 2.1 Additional backend capabilities
- User auth/session: `Flask-Login`
- Data persistence: SQLite / PostgreSQL
- Track completed sessions, total focus time, and history analysis

## 3. Frontend Layer
### 3.1 UI Elements
- Timer display (MM:SS)
- Mode display (Focus / Short Break / Long Break)
- Controls (Start / Pause / Reset)
- Session progress (cycle count)
- Settings (durations, auto-start toggle)
- Sound alerts and web push notifications

### 3.2 JavaScript State Management
- `state`: `mode`, `remainingSec`, `running`, `cycleCount`
- `settings`: `focusMin`, `shortBreakMin`, `longBreakMin`, `autoStartNext`
- Main loop uses `setInterval(1000)` to decrement `remainingSec`
- On `remainingSec === 0`, transition to next mode

### 3.3 Mode transition rules
- After 4 focus sessions → long break
- Otherwise, short break after focus
- After any break → focus

## 4. Persistence
- Client-side: `localStorage` for state/settings reload recovery
- Server-side (optional): API-backed persistence and user history

## 5. Extension ideas
- Browser Notifications (`Notification API`)
- Responsive UI and dark mode
- Keyboard shortcuts (Space/Enter)
- Analytics dashboard for focus time/session count/history

## 6. MVP Implementation Steps
1. Implement basic Flask route in `app.py`
2. Add UI components in `index.html`
3. Implement start/pause/reset logic in `timer.js`
4. Apply styles in `styles.css` matching mock
5. Add notification/sound and `localStorage` persistence
6. Add optional features: auth, history, analytics

---

## 7. Maintenance and deployment
- Tests: `pytest` for Flask + `Vitest`/`Jest` for JS
- Docs: update `README.md` for usage and setup
- Deployment: Vercel / Heroku / AWS Elastic Beanstalk / Cloud Run etc.

