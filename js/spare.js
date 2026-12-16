document.addEventListener("DOMContentLoaded", function () {
  const hero = document.querySelector(".home-parallax-hero");
  const layers = document.querySelectorAll(".home-parallax-hero [data-speed]");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!hero || !layers.length || prefersReducedMotion) {
    return;
  }

  let ticking = false;

  function updateParallax() {
    const rect = hero.getBoundingClientRect();
    const scrolled = Math.max(0, -rect.top);

    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      layers.forEach(function (layer) {
        const speed = parseFloat(layer.getAttribute("data-speed")) || 0;
        const offsetY = -Math.round(scrolled * speed);
        layer.style.transform = `translate3d(0, ${offsetY}px, 0)`;
      });
    }

    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });

  updateParallax();
});