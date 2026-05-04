// ============================================
// Kuliner Arek Sidoarjo — script.js
// Letakkan file ini di: assets/js/script.js
// ============================================

// Hamburger menu toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('slide');
});

// Tutup menu saat salah satu link diklik (mobile)
navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('slide');
  });
});
