// ===== SCROLL EFFECTS =====

/* --- Fade-in on scroll --- */
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(function (el) {
  observer.observe(el);
});

/* --- Top button visibility --- */
window.addEventListener('scroll', function () {
  const btn = document.getElementById('top-btn');
  if (btn) btn.classList.toggle('visible', window.scrollY > 300);
});
