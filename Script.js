// Simple interactions: mobile menu, active nav on scroll, year
document.addEventListener('DOMContentLoaded', function () {
  // Insert current year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  menuToggle.addEventListener('click', function () {
    if (mainNav.style.display === 'flex') {
      mainNav.style.display = 'none';
      menuToggle.textContent = '☰';
    } else {
      mainNav.style.display = 'flex';
      mainNav.style.flexDirection = 'column';
      mainNav.style.position = 'absolute';
      mainNav.style.right = '1rem';
      mainNav.style.top = '64px';
      mainNav.style.background = 'rgba(255,255,255,0.98)';
      mainNav.style.padding = '0.6rem';
      mainNav.style.borderRadius = '10px';
      menuToggle.textContent = '✕';
    }
  });

  // Smooth scroll and active link highlight
  const navLinks = document.querySelectorAll('.nav-link');

  function setActiveLink() {
    const fromTop = window.scrollY + 120;
    navLinks.forEach(link => {
      const section = document.querySelector(link.getAttribute('href'));
      if (!section) return;
      if (section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  setActiveLink();
  window.addEventListener('scroll', setActiveLink);

  // Close mobile menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 900 && mainNav.style.display === 'flex') {
        mainNav.style.display = 'none';
        menuToggle.textContent = '☰';
      }
    });
  });

  // Add subtle entrance animations (optional simple approach)
  const cards = document.querySelectorAll('.card, .thumb, .partner, .contact-card');
  function revealOnScroll() {
    const trigger = window.innerHeight * 0.9;
    cards.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < trigger) {
        el.style.transform = 'translateY(0)';
        el.style.opacity = 1;
      } else {
        el.style.transform = 'translateY(12px)';
        el.style.opacity = 0;
      }
      // initial styles for transition
      el.style.transition = 'all 520ms cubic-bezier(.2,.9,.3,1)';
    });
  }
  revealOnScroll();
  window.addEventListener('scroll', revealOnScroll);
});