// GRID/PODIUM — shared interactions

document.addEventListener('DOMContentLoaded', () => {

  // Stagger table row entrances
  document.querySelectorAll('table.standings tbody').forEach(tbody => {
    [...tbody.children].forEach((row, i) => {
      row.style.animationDelay = `${i * 70}ms`;
    });
  });

  // Odds bars animate to their data-pct once visible
  const odds = document.querySelectorAll('.odds-bar-fill');
  const oddsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.width = el.dataset.pct + '%';
        oddsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.3 });
  odds.forEach(el => oddsObserver.observe(el));

  // Generic scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => revealObserver.observe(el));

  // Count-up for stat numbers with data-count
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
      const duration = 900;
      const start = performance.now();
      function tick(now){
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target.toFixed(decimals);
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach(el => counterObserver.observe(el));

  // Mobile nav toggle (if present)
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.navlinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  }
});
