const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const studies = [...document.querySelectorAll('.motion-example')].map(card => ({
  card,
  image: card.querySelector('img'),
  button: card.querySelector('.motion-toggle'),
  name: card.dataset.name,
  timer: null
}));

function stop(study) {
  window.clearTimeout(study.timer);
  study.timer = null;
  study.image.src = study.image.dataset.static;
  study.button.setAttribute('aria-pressed', 'false');
  study.button.textContent = reducedMotion.matches ? 'Motion reduced' : `Play ${study.name}`;
  study.button.disabled = reducedMotion.matches;
}

for (const study of studies) {
  study.button.hidden = false;
  stop(study);
  study.button.addEventListener('click', () => {
    if (reducedMotion.matches) return;
    if (study.button.getAttribute('aria-pressed') === 'true') {
      stop(study);
      return;
    }
    study.image.src = study.image.dataset.motion;
    study.button.setAttribute('aria-pressed', 'true');
    study.button.textContent = `Pause ${study.name}`;
    if (study.card.dataset.duration) {
      study.timer = window.setTimeout(() => stop(study), Number(study.card.dataset.duration));
    }
  });
}

reducedMotion.addEventListener('change', () => studies.forEach(stop));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) studies.forEach(stop);
});
window.addEventListener('pagehide', () => studies.forEach(stop));
