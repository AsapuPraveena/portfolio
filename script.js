/* ============================================================
   SCRIPT.JS — Praveena Asapu Portfolio
   ============================================================
   WHAT THIS FILE DOES:
   1. Navbar — changes background when you scroll down
   2. Hamburger Menu — opens/closes nav on mobile
   3. Active nav link — highlights the current section link
   4. Smooth fade-in animations — elements appear as you scroll
   5. Close mobile menu — when a link is clicked
   ============================================================ */


/* ─────────────────────────────────────────────
   Step 1: Wait until the whole page has loaded
   before running any JavaScript
───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function () {

  /* ── Grab references to the HTML elements we need ── */
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const allNavLinks = document.querySelectorAll('.nav-link');

  /* All the sections we want to watch for scroll highlighting */
  const sections = document.querySelectorAll('section[id]');

  /* All elements we want to animate in on scroll */
  const fadeElements = document.querySelectorAll('.fade-up');


  /* ─────────────────────────────────────────────
     FEATURE 1: Navbar background change on scroll
     When user scrolls more than 50px down, add a
     class "scrolled" that makes the navbar solid
  ───────────────────────────────────────────── */
  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }


  /* ─────────────────────────────────────────────
     FEATURE 2: Highlight active nav link
     Finds which section is currently visible
     and adds "active" class to that nav link
  ───────────────────────────────────────────── */
  function highlightActiveLink() {
    let currentSection = '';

    sections.forEach(function (section) {
      /* 
        getBoundingClientRect() returns info about where
        an element is on screen. If the top of the section
        is above halfway down the screen, consider it active.
      */
      const sectionTop = section.getBoundingClientRect().top;
      const threshold  = window.innerHeight / 2;

      if (sectionTop < threshold) {
        currentSection = section.getAttribute('id');
      }
    });

    /* Remove "active" from all links, then add to the matching one */
    allNavLinks.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  }


  /* ─────────────────────────────────────────────
     FEATURE 3: Scroll-triggered fade-in animations
     Uses IntersectionObserver — a browser API that
     fires when an element enters/exits the screen
  ───────────────────────────────────────────── */
  /*
    threshold: 0.15 means: fire when 15% of the element is visible.
    We then add the CSS class "visible" which triggers the CSS transition.
  */
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        /* Once the animation has run, we stop watching the element.
           This prevents it from re-animating on scroll back up. */
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  /* Tell the observer to watch every ".fade-up" element */
  fadeElements.forEach(function (el) {
    observer.observe(el);
  });


  /* ─────────────────────────────────────────────
     FEATURE 4: Hamburger menu toggle (mobile only)
     Clicking the ☰ button opens/closes nav links
  ───────────────────────────────────────────── */
  hamburger.addEventListener('click', function () {
    /* Toggle means: add if missing, remove if present */
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');

    /* Accessibility: tell screen readers if menu is open */
    const isOpen = navLinks.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });


  /* ─────────────────────────────────────────────
     FEATURE 5: Close mobile menu when a link is clicked
     Without this, the menu stays open after navigation
  ───────────────────────────────────────────── */
  allNavLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    });
  });


  /* ─────────────────────────────────────────────
     CONNECT scroll event to our handler functions
     Both functions run every time the page scrolls
  ───────────────────────────────────────────── */
  window.addEventListener('scroll', function () {
    handleNavbarScroll();
    highlightActiveLink();
  });

  /* Also run once on page load so state is correct immediately */
  handleNavbarScroll();
  highlightActiveLink();


  /* ─────────────────────────────────────────────
     FEATURE 6: Add "fade-up" class to all cards
     and section content automatically.
     This way we don't have to add it manually
     to every element in the HTML.
  ───────────────────────────────────────────── */
  const animateOnLoad = [
    '.about-card',
    '.skill-category',
    '.project-card',
    '.contact-card',
    '.resume-box',
    '.hero-text',
    '.hero-visual',
  ];

  animateOnLoad.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el, index) {
      el.classList.add('fade-up');

      /* Stagger the animation: each card appears slightly later than the previous */
      el.style.transitionDelay = (index * 0.1) + 's';

      /* Start observing this element for the fade-in effect */
      observer.observe(el);
    });
  });

  /* The hero section elements should be visible right away */
  document.querySelectorAll('.hero-text, .hero-visual').forEach(function (el) {
    /* Short delay so the page loads first, then animates in */
    setTimeout(function () {
      el.classList.add('visible');
    }, 100);
  });

}); // End of DOMContentLoaded
