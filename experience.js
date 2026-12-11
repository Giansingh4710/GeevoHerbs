// Content stays visible without JavaScript. Motion is optional and can be paused.
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.querySelector('.motion-toggle');
  let paused = reducedMotion.matches;
  const updateMotion = () => {
    document.body.classList.toggle('motion-paused', paused);
    toggle.hidden = reducedMotion.matches;
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? 'Play motion' : 'Pause motion';
  };
  if (toggle) {
    toggle.hidden = false;
    updateMotion();
    toggle.addEventListener('click', () => { paused = !paused; updateMotion(); });
    reducedMotion.addEventListener('change', () => { paused = reducedMotion.matches; updateMotion(); });
  }
  if (!reducedMotion.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-waiting');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach((element) => {
      // Do not hide anything already visible, including restored scroll positions.
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add('is-waiting');
        observer.observe(element);
      }
    });
  }
})();
