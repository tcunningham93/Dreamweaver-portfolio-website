const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');

//navbar
navbarToggle.addEventListener('click', () => {
    navbarToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');
});

//fade-in and out


const faders = document.querySelectorAll(".fade-in");
const sliders = document.querySelectorAll(".slide-in");

const appearOptions = {
  threshold: 0,
  rootMargin: "0px 0px -250px 0px"
};

const appearOnScroll = new IntersectionObserver(function(
  entries,
  appearOnScroll
) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) {
      return;
    } else {
      entry.target.classList.add("appear");
      appearOnScroll.unobserve(entry.target);
    }
  });
},
appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

sliders.forEach(slider => {
  appearOnScroll.observe(slider);
});
document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.querySelector(".navbar");
  const hero = document.querySelector(".projects-hero, .contact-hero, .page-hero, .fixed-landscape-hero, .hero");
  if (!navbar || !hero) return;

  let lastScrollY = window.scrollY;

  function updateNavbar() {
    const currentScrollY = window.scrollY;
    const scrollingUp = currentScrollY < lastScrollY;
    const heroBottom = hero.getBoundingClientRect().bottom;
    const navHeight = navbar.offsetHeight || 80;
    const pastHero = heroBottom <= navHeight;

    if (!pastHero) {
      navbar.classList.remove("navbar--hidden");
      navbar.classList.remove("navbar--scrolled-past-hero");
    } else {
      navbar.classList.add("navbar--scrolled-past-hero");

      if (scrollingUp) {
        navbar.classList.remove("navbar--hidden");
      } else if (currentScrollY > lastScrollY) {
        navbar.classList.add("navbar--hidden");
      }
    }

    lastScrollY = Math.max(currentScrollY, 0);
  }

  window.addEventListener("scroll", updateNavbar, { passive: true });
  window.addEventListener("resize", updateNavbar);
  updateNavbar();
});