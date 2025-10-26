// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Check system preference or saved theme
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  
  if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️';
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    themeToggle.textContent = '🌙';
  }
}

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  
  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'light');
    themeToggle.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  }
});

// Mobile Menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const menuOverlay = document.getElementById('menuOverlay');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

function toggleMenu() {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  menuOverlay.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

hamburger.addEventListener('click', toggleMenu);
menuOverlay.addEventListener('click', toggleMenu);

mobileNavLinks.forEach(link => {
  link.addEventListener('click', toggleMenu);
});

// Hamburger animation
hamburger.addEventListener('click', function() {
  this.classList.toggle('active');
});

// Modal functionality
const cards = document.querySelectorAll('.project-card');
const modal = document.getElementById('previewModal');
const iframe = document.getElementById('previewFrame');
const closeBtn = document.getElementById('closeModal');
const openSiteBtn = document.getElementById('openSite');

let currentSite = "";

cards.forEach(card => {
  card.addEventListener('click', () => {
    currentSite = card.dataset.site;
    iframe.src = currentSite;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

closeBtn.addEventListener('click', closeModal);
openSiteBtn.addEventListener('click', () => {
  window.open(currentSite, '_blank');
});

function closeModal() {
  modal.classList.remove('active');
  iframe.src = "";
  document.body.style.overflow = '';
}

// Close modal on outside click
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// Navbar hide on scroll
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    if (currentScroll > lastScroll && !mobileMenu.classList.contains('active')) {
      navbar.style.top = "-80px";
    } else {
      navbar.style.top = "0";
    }
  } else {
    navbar.style.top = "0";
  }
  
  lastScroll = currentScroll;
});

// Fade-in on scroll
const fadeElems = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

fadeElems.forEach(el => observer.observe(el));

// Initialize
initTheme();