# Pomodoro Timer Incremental Implementation Plan

## Phase 1: Setup (1–2 days)

1. Create folder structure:
   - `1.pomodoro/`
   - `1.pomodoro/templates/`
   - `1.pomodoro/static/css/`
   - `1.pomodoro/static/js/`
   - `1.pomodoro/static/assets/`

2. Add core files:
   - `1.pomodoro/app.py`
   - `1.pomodoro/requirements.txt`
   - `1.pomodoro/templates/index.html`
   - `1.pomodoro/static/css/styles.css`
   - `1.pomodoro/static/js/timer.js`
   - `1.pomodoro/static/assets/bell.mp3`

3. Install dependencies:
   - Flask
   - (optional) Flask-Login, Flask-SQLAlchemy

4. Verify basic run:
   - `FLASK_APP=app.py flask run`
   - Open `http://127.0.0.1:5000/`

## Phase 2: Basic Flask + UI Blueprint (1 day)

1. `app.py`:
   - `app = Flask(__name__)`
   - route `/` renders `index.html`

2. `index.html`:
   - timer text placeholder
   - mode label
   - Start/Pause/Reset buttons
   - cycle/progress indicator

3. CSS quick layout similar screenshot, card centered.

4. Validate page loads and elements exist.

## Phase 3: Timer logic + controls (1 day)

1. JS state:
   - `state = { mode: 'focus', remainingSec: 1500, running: false, cycle: 0 }`
   - `settings = { focusMin: 25, shortBreakMin: 5, longBreakMin: 15, autoStartNext: true }`

2. Core functions:
   - `formatTime(sec)`
   - `render()`, `renderTimer()`, `renderMode()`
   - `tick()` with `setInterval(1000)`

3. Transition rules:
   - focus → short break (or long break every 4th)
   - break → focus

4. control handlers:
   - start/pause/reset

5. On complete session: sound + mode change.

## Phase 4: UX & persistence (1 day)

1. add completed count and cycle UI
2. localStorage support (settings + stats + optional running state)
3. notification API (`Notification`) and fallback
4. bell sound playback

## Phase 5: Settings panel + responsive UI (1–2 days)

1. settings inputs for durations
2. auto-start toggle
3. save + load from localStorage
4. progress ring and style matching mock

## Phase 6: Backend persistence + auth (optional 2+ days)

1. SQLite models: users, sessions
2. APIs:
   - `POST /api/save-settings`
   - `GET /api/load-settings`
   - `POST /api/save-session`
   - `GET /api/sessions`
3. Flask-Login authentication
4. Protected views for history

## Phase 7: Analytics & tests (1–2 days)

1. metrics dashboard (total focus minutes, daily sessions)
2. Chart.js or similar graph
3. theme toggle: dark/light
4. tests:
   - pytest for Flask routes
   - vitest/jest for timer logic

## Iteration milestones (low risk)

- M1: Flask route + static HTML loads
- M2: timer start/pause/reset and mode flow
- M3: audio + notifications
- M4: localStorage persistence
- M5: settings + styling polish
- M6: optional DB + auth
- M7: analytics + tests
