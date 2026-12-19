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

const olistGallery = document.querySelector('.olist-art');
if (olistGallery) {
  const slides = [...olistGallery.querySelectorAll('.olist-gallery-slide')];
  const imageLink = olistGallery.querySelector('.olist-image-link');
  const image = imageLink.querySelector('img');
  const status = olistGallery.querySelector('.olist-gallery-status');
  let currentSlide = 0;

  function showOlistSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    const slide = slides[currentSlide];
    image.src = slide.dataset.src;
    image.alt = slide.dataset.alt;
    imageLink.style.aspectRatio = slide.dataset.ratio || '16 / 9';
    imageLink.href = slide.dataset.src;
    imageLink.setAttribute('aria-label', 'Open the ' + slide.dataset.title + ' screenshot');
    status.textContent = slide.dataset.title;
    slides.forEach((button, position) => {
      if (position === currentSlide) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  }

  slides.forEach((button, index) => button.addEventListener('click', () => showOlistSlide(index)));
  olistGallery.querySelector('.olist-gallery-prev').addEventListener('click', () => showOlistSlide(currentSlide - 1));
  olistGallery.querySelector('.olist-gallery-next').addEventListener('click', () => showOlistSlide(currentSlide + 1));
}

const projectSlides = {
  "assets/dataco-executive-overview.webp": [
    [
      "assets/dataco-executive-overview.webp",
      "Executive Overview"
    ],
    [
      "assets/dataco-shipping-customer.webp",
      "Shipping & Customer Performance"
    ],
    [
      "assets/dataco-delivery-trends.webp",
      "Delivery Trends & Time Analysis"
    ],
    [
      "assets/dataco-product-category.webp",
      "Product & Category Performance"
    ],
    [
      "assets/dataco-geographic-region.webp",
      "Geographic & Regional Performance"
    ]
  ],
  "assets/agri-market-agent-demo.webp": [
    [
      "assets/agri-market-agent-demo.webp",
      "Crop memory and price lookup workflow"
    ],
    [
      "assets/agri-market-agent-price-results.webp",
      "Example market-price response"
    ]
  ],
  'assets/invigo-product-management.webp': [
    ['assets/invigo-product-management.webp', 'Product Management'],
    ['assets/invigo-add-product.webp', 'Add Product'],
    ['assets/invigo-product-list.webp', 'Product List'],
    ['assets/invigo-edit-product.webp', 'Edit Product'],
    ['assets/invigo-product-details.webp', 'Product Details'],
    ['assets/invigo-archived-products.webp', 'Archived Products']
  ],
  'assets/student-wellbeing-cover.svg': [
    ['assets/student-wellbeing-cover.svg', 'Student Depression Prediction'],
    ['assets/student-model-comparison.webp', 'Model Comparison'],
    ['assets/student-f1-comparison.webp', 'F1 Score Comparison'],
    ['assets/student-logistic-confusion.webp', 'Logistic Regression Confusion Matrix'],
    ['assets/student-correlation.webp', 'Feature Correlation']
  ],
  'assets/medcost-insight-dashboard.webp': [
    ['assets/medcost-insight-dashboard.webp', 'MedCost Dashboard'],
    ['assets/medcost-actual-predicted.webp', 'Actual vs Predicted'],
    ['assets/medcost-residuals.webp', 'Residuals'],
    ['assets/medcost-model-comparison.webp', 'Model Comparison'],
    ['assets/medcost-pca.webp', 'PCA Analysis']
  ]
};

function setUpProjectImages(frame, image, slides, controlsTarget) {
  const openLink = document.createElement('a');
  openLink.className = 'project-image-open';
  openLink.target = '_blank';
  openLink.rel = 'noreferrer';
  openLink.href = image.getAttribute('src');
  openLink.setAttribute('aria-label', 'Open image: ' + image.alt);
  frame.append(openLink);
  if (!slides.length) {
    const title = frame.closest('.project-card')?.querySelector('h3')?.textContent.trim() || 'Project image';
    slides = [[image.getAttribute('src'), title]];
  }

  const navigation = document.createElement('div');
  navigation.className = 'project-gallery-nav';
  const status = document.createElement('span');
  status.className = 'project-gallery-status';
  status.setAttribute('aria-live', 'polite');
  const controls = document.createElement('div');
  controls.className = 'project-gallery-steps';
  const previous = document.createElement('button');
  previous.type = 'button';
  previous.className = 'project-gallery-step';
  previous.textContent = '←';
  previous.setAttribute('aria-label', 'Previous project image');
  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'project-gallery-step';
  next.textContent = '→';
  next.setAttribute('aria-label', 'Next project image');
  previous.disabled = next.disabled = slides.length === 1;
  const dots = slides.map(([, title], position) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'project-gallery-dot';
    dot.setAttribute('aria-label', title);
    dot.title = title;
    dot.addEventListener('click', () => {
      index = position;
      update();
    });
    return dot;
  });
  controls.append(previous, ...dots, next);
  navigation.append(status, controls);
  controlsTarget.after(navigation);
  let index = 0;

  function update() {
    const [src, title] = slides[index];
    image.src = src;
    image.alt = title;
    openLink.href = src;
    openLink.setAttribute('aria-label', 'Open image: ' + title);
    status.textContent = title;
    dots.forEach((dot, position) => {
      if (position === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }
  previous.addEventListener('click', () => {
    index = (index - 1 + slides.length) % slides.length;
    update();
  });
  next.addEventListener('click', () => {
    index = (index + 1) % slides.length;
    update();
  });
  update();
}

document.querySelectorAll('.project-card .project-visual').forEach((visual) => {
  const image = visual.querySelector('.project-shot');
  if (!image) return;
  const slides = projectSlides[image.getAttribute('src')] || [];
  setUpProjectImages(visual, image, slides, visual);
});

const medcostImage = document.querySelector('.dashboard-frame .dashboard-shot');
if (medcostImage) {
  const frame = medcostImage.closest('.dashboard-frame');
  const figure = frame.closest('.featured-art');
  figure.classList.add('medcost-gallery');
  setUpProjectImages(frame, medcostImage, projectSlides[medcostImage.getAttribute('src')] || [], frame);
}
