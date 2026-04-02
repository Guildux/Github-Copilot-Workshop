// Test for timer.js

const { state, settings } = require('../static/js/timer.js');

describe('Timer State', () => {
  test('initial state is correct', () => {
    expect(state.mode).toBe('focus');
    expect(state.remainingSec).toBe(1500);
    expect(state.running).toBe(false);
    expect(state.cycle).toBe(1);
  });

  test('initial settings are correct', () => {
    expect(settings.focusMin).toBe(25);
    expect(settings.shortBreakMin).toBe(5);
    expect(settings.longBreakMin).toBe(15);
    expect(settings.autoStartNext).toBe(true);
  });
});

// TODO: Add tests for timer functions when implemented