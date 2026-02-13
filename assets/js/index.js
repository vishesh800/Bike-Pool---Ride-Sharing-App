// Fade-in animation on scroll
function revealOnScroll() {
  document.querySelectorAll('.fade-in').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', () => {
  revealOnScroll();
  // Animate stats
  animateStat('stat-users', 0, 1200, 1200);
  animateStat('stat-rides', 0, 350, 1200);
  animateStat('stat-km', 0, 18000, 1200);
});
function animateStat(id, start, end, duration) {
  const el = document.getElementById(id);
  let startTime = null;
  function animate(time) {
    if (!startTime) startTime = time;
    const progress = Math.min((time - startTime) / duration, 1);
    el.textContent = Math.floor(progress * (end - start) + start).toLocaleString();
    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  }
  requestAnimationFrame(animate);
} 