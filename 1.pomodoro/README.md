# Pomodoro Timer

A simple Pomodoro timer web application built with Flask and JavaScript.

## Setup

1. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Install JavaScript dependencies:
   ```bash
   npm install
   ```

## Running the Application

```bash
python app.py
```

Open http://127.0.0.1:5000/ in your browser.

## Running Tests

### Python Tests (Flask backend)
```bash
python -m pytest tests/ -v
```

### JavaScript Tests (Timer logic)
```bash
npm test
```

## Project Structure

- `app.py`: Flask application entry point
- `templates/index.html`: Main HTML template
- `static/css/styles.css`: Stylesheet
- `static/js/timer.js`: Timer logic (placeholder)
- `tests/`: Unit tests
  - `test_app.py`: Python tests for Flask app
  - `timer.test.js`: JavaScript tests for timer state