// =========================
// Glide
// =========================
const isMobile = window.innerWidth < 768;

const heroGlide = new Glide('.hero-slider', {
  type: 'carousel',
  perView: 1,
  gap: 0,
  autoplay: isMobile ? false : 4000,
  animationDuration: isMobile ? 450 : 650,
  hoverpause: true,
  swipeThreshold: 80,
  dragThreshold: 120
});

heroGlide.mount();

// =========================
// AOS
// =========================
AOS.init({
  duration: 900,
  once: true,
  offset: 40
});

// =========================
// Lightbox
// =========================
lightbox.option({
  resizeDuration: 200,
  wrapAround: true,
  fadeDuration: 250,
  imageFadeDuration: 250
});

// =========================
// Vanilla Tilt
// =========================
if (window.VanillaTilt) {
  VanillaTilt.init(document.querySelectorAll('.feature-card, .plan-card'), {
    max: 10,
    speed: 400,
    glare: true,
    'max-glare': 0.2
  });
}

// =========================
// Leaflet map
// =========================
const map = L.map('map').setView([-22.9519, -43.2105], 11);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

L.marker([-22.9519, -43.2105])
  .addTo(map)
  .bindPopup('<strong>Christ the Redeemer</strong><br>One of Rio’s most iconic landmarks.');

L.marker([-22.9486, -43.1566])
  .addTo(map)
  .bindPopup('<strong>Sugarloaf Mountain</strong><br>Scenic viewpoint with cable car access.');

L.marker([-22.9711, -43.1822])
  .addTo(map)
  .bindPopup('<strong>Copacabana Beach</strong><br>Famous beachfront with a lively atmosphere.');

L.marker([-22.9868, -43.2049])
  .addTo(map)
  .bindPopup('<strong>Ipanema</strong><br>Known for beach culture and sunset views.');

window.addEventListener('load', () => {
  map.invalidateSize();
});

// =========================
// Smooth scroll
// =========================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));

    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// =========================
// Mobile navigation
// =========================
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');

    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  });

  navItems.forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

