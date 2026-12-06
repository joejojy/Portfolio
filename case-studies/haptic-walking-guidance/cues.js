(() => {
  'use strict';
  const buttons = Array.from(document.querySelectorAll('.cue-card'));
  const status = document.querySelector('.cue-status');
  let timers = [];
  const clear = () => {
    timers.forEach(clearTimeout);
    timers = [];
    buttons.forEach(button => {
      button.classList.remove('is-playing');
      button.querySelectorAll('i').forEach(pulse => pulse.classList.remove('is-active'));
    });
    if ('vibrate' in navigator) navigator.vibrate(0);
  };
  buttons.forEach(button => button.addEventListener('click', () => {
    clear();
    const pattern = button.dataset.pattern.split(',').map(Number);
    const pulses = Array.from(button.querySelectorAll('i'));
    button.classList.add('is-playing');
    const vibrationStarted = 'vibrate' in navigator && navigator.vibrate(pattern);
    status.textContent = 'Previewing: ' + button.dataset.cue + (vibrationStarted ? ' · Device vibration requested.' : ' · Visual preview.');
    let elapsed = 0;
    pattern.forEach((duration, index) => {
      if (index % 2 === 0) {
        const pulse = pulses[index / 2];
        timers.push(setTimeout(() => pulse.classList.add('is-active'), elapsed));
        timers.push(setTimeout(() => pulse.classList.remove('is-active'), elapsed + duration));
      }
      elapsed += duration;
    });
    timers.push(setTimeout(() => {
      button.classList.remove('is-playing');
      status.textContent = button.dataset.cue + ' preview complete. Choose any cue to play again.';
    }, elapsed + 180));
  }));
  window.addEventListener('pagehide', clear);
})();
