// ===== Scroll Animations & Counter =====

// ===== Navbar scroll effect =====
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

function handleScroll() {
  const scrollY = window.scrollY;

  // Navbar glassmorphism
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top button
  if (scrollY > 300) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}

window.addEventListener('scroll', handleScroll, { passive: true });

// Back to top click
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Counter Animation =====
function animateCounter(element, targetValue, duration) {
  duration = duration || 2000;
  const start = performance.now();
  const startVal = 0;

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // ease out
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(startVal + (targetValue - startVal) * eased);
    element.textContent = current;
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = targetValue;
    }
  }
  requestAnimationFrame(update);
}

// ===== Intersection Observer for scroll reveal & counters =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

// Observe elements after DOM ready
document.addEventListener('DOMContentLoaded', () => {
  // Observe scroll-reveal elements (re-query after products render)
  setTimeout(() => {
    document.querySelectorAll('.scroll-reveal').forEach(el => revealObserver.observe(el));
  }, 100);

  // Observe stat counters
  document.querySelectorAll('.stat-number[data-target]').forEach(el => counterObserver.observe(el));
});

// Expose for testing
window._animations = { animateCounter, handleScroll };
