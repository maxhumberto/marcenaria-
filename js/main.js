// ============================================================
// MARCENARIA – main.js
// Light / Dark mode toggle + nav scroll + tabs + form
// ============================================================

(function () {
  'use strict';

  /* ---- Theme Toggle ---- */
  const html = document.documentElement;
  const btn  = document.getElementById('themeToggle');
  const lbl  = document.getElementById('toggleLabel');

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    if (lbl) lbl.textContent = theme === 'dark' ? '☀️' : '🌙';
    try { localStorage.setItem('marcenaria-theme', theme); } catch(e){}
  }

  // Load saved preference
  const saved = (function() {
    try { return localStorage.getItem('marcenaria-theme'); } catch(e){ return null; }
  })();
  if (saved) {
    applyTheme(saved);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  }

  if (btn) {
    btn.addEventListener('click', function () {
      const current = html.getAttribute('data-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---- Header scroll shadow ---- */
  var header = document.getElementById('header');
  window.addEventListener('scroll', function () {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 10);
    }
  }, { passive: true });

  /* ---- Active nav link on scroll ---- */
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav__link');

  function setActiveNav() {
    var scrollY = window.scrollY + 100;
    sections.forEach(function(sec) {
      var top = sec.offsetTop;
      var height = sec.offsetHeight;
      var id = sec.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(function(a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }
  window.addEventListener('scroll', setActiveNav, { passive: true });

  /* ---- Smooth-scroll nav links ---- */
  navLinks.forEach(function(a) {
    a.addEventListener('click', function(e) {
      var href = a.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        var target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---- Ambientes Tabs ---- */
  var tabs = document.querySelectorAll('.tab');
  var ambItems = document.querySelectorAll('.ambiente-img');

  tabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      tabs.forEach(function(t) { t.classList.remove('active'); });
      tab.classList.add('active');
      var cat = tab.getAttribute('data-tab');
      ambItems.forEach(function(item) {
        if (cat === 'todos' || item.getAttribute('data-cat') === cat) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* ---- Contact Form ---- */
  window.submitForm = function(e) {
    e.preventDefault();
    var form = document.getElementById('contactForm');
    var success = document.getElementById('formSuccess');
    if (!form || !success) return;

    var btn = form.querySelector('button[type="submit"]');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Enviando...';
    }

    // Simulate async send (replace with real fetch/EmailJS/Formspree)
    setTimeout(function() {
      success.classList.add('show');
      form.reset();
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Enviar Mensagem';
      }
      setTimeout(function() { success.classList.remove('show'); }, 6000);
    }, 900);
  };

  /* ---- Fade-in on scroll (Intersection Observer) ---- */
  if ('IntersectionObserver' in window) {
    var fadeEls = document.querySelectorAll(
      '.servico-card, .projeto-card, .depoimento, .diferencial, .step, .empresa__content, .contato__form'
    );
    fadeEls.forEach(function(el) { el.classList.add('fade-in'); });

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    fadeEls.forEach(function(el) { observer.observe(el); });
  }

})();
