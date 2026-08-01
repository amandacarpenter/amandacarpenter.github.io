/* Amanda Carpenter — portfolio behaviour.
   Everything here is progressive enhancement: the page is complete without it. */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- Current year ---------- */
  var year = document.getElementById('year');
  if (year) { year.textContent = String(new Date().getFullYear()); }

  /* ---------- Theme toggle ---------- */
  var toggle = document.getElementById('theme-toggle');

  function syncToggle() {
    if (!toggle) { return; }
    var dark = root.getAttribute('data-theme') === 'dark';
    toggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
    var label = toggle.querySelector('.visually-hidden');
    if (label) { label.textContent = dark ? 'Switch to light theme' : 'Switch to dark theme'; }
  }

  if (toggle) {
    syncToggle();
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('atc-theme', next); } catch (e) { /* storage blocked */ }
      syncToggle();
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById('menu-btn');
  var mobileNav = document.getElementById('mobile-nav');

  function setMenu(open) {
    if (!menuBtn || !mobileNav) { return; }
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileNav.hidden = !open;
    var label = menuBtn.querySelector('.visually-hidden');
    if (label) { label.textContent = open ? 'Close menu' : 'Open menu'; }
  }

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setMenu(false); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  /* ---------- Header border on scroll ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Scroll reveal + active nav (skipped when motion is reduced) ---------- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var reveals = document.querySelectorAll('.reveal');

  if (reduceMotion) {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add('is-in'); });
  } else {
    // Deliberately position-based rather than IntersectionObserver-only: fast scrolling
    // can coalesce observer entries and leave content stuck at opacity 0.
    var pending = Array.prototype.slice.call(reveals);
    var ticking = false;

    var check = function () {
      ticking = false;
      var limit = window.innerHeight * 0.92;
      pending = pending.filter(function (el) {
        if (el.getBoundingClientRect().top < limit) {
          el.classList.add('is-in');
          return false;
        }
        return true;
      });
      if (!pending.length) {
        window.removeEventListener('scroll', request);
        window.removeEventListener('resize', request);
      }
    };

    var request = function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(check); }
    };

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    check();
    // Safety net: never leave content permanently hidden.
    window.setTimeout(function () {
      Array.prototype.forEach.call(reveals, function (el) { el.classList.add('is-in'); });
    }, 6000);
  }

  /* ---------- Active section in primary nav ---------- */
  var navLinks = document.querySelectorAll('.nav a[href^="#"]');
  if (navLinks.length && 'IntersectionObserver' in window) {
    var sections = [];
    Array.prototype.forEach.call(navLinks, function (link) {
      var el = document.getElementById(link.getAttribute('href').slice(1));
      if (el) { sections.push({ el: el, link: link }); }
    });

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var match = sections.filter(function (s) { return s.el === entry.target; })[0];
        if (!match) { return; }
        if (entry.isIntersecting) {
          Array.prototype.forEach.call(navLinks, function (l) { l.removeAttribute('aria-current'); });
          match.link.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (s) { spy.observe(s.el); });
  }
})();
