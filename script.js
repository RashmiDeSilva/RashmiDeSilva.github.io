document.documentElement.classList.add('js');

const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const themeLabel = document.querySelector('.theme-label');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
const navLinks = [...document.querySelectorAll('.nav-link')];

let savedTheme = null;
try { savedTheme = localStorage.getItem('rashmi-portfolio-theme'); } catch (_) { /* Storage can be unavailable for local files. */ }
if (savedTheme === 'light') root.dataset.theme = 'light';

function updateThemeButton() {
  const light = root.dataset.theme === 'light';
  themeToggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
  themeLabel.textContent = light ? 'Dark' : 'Light';
}
updateThemeButton();

themeToggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('rashmi-portfolio-theme', root.dataset.theme); } catch (_) { /* Keep the selected theme for this page view. */ }
  updateThemeButton();
});

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('is-open', !isOpen);
});

navLinks.forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}));

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === '#' + id));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  const animatedSectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle('animations-paused', !entry.isIntersecting));
  }, { rootMargin: '220px 0px' });
  document.querySelectorAll('main section[id]').forEach((section) => {
    sectionObserver.observe(section);
    section.classList.add('animations-paused');
    animatedSectionObserver.observe(section);
  });
} else {
  document.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
}

document.getElementById('footer-year').textContent = new Date().getFullYear();
