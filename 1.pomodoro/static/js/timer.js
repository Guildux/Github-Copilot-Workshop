// Pomodoro Timer JavaScript
// Placeholder for timer logic

let state = {
    mode: 'focus',
    remainingSec: 1500, // 25 minutes
    running: false,
    cycle: 1
};

let settings = {
    focusMin: 25,
    shortBreakMin: 5,
    longBreakMin: 15,
    autoStartNext: true
};

// TODO: Implement timer logic, controls, etc.

console.log('Timer JS loaded');

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { state, settings };
}