/* ============================================
   SHIYANI MBANJWA PORTFOLIO — MAIN.JS
   EmailJS · Nav · Animations · Filters
   ============================================ */

// ── EmailJS Config ── Replace with your actual keys from emailjs.com
var EMAILJS_PUBLIC_KEY  = 'Yod9WDVzpWF6xLE-C';
var EMAILJS_SERVICE_ID  = 'service_vpuxsok';
var EMAILJS_TEMPLATE_ID = 'template_37hsq1i';

// ── Init EmailJS ──────────────────────────────
if (typeof emailjs !== 'undefined') {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

// ── DOM Ready ────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {

  initNav();
  initScrollEffects();
  initSkillBars();
  initContactForm();
  initProjectFilters();

});

// ════════════════════════════════════════════
// NAVBAR
// ════════════════════════════════════════════
function initNav() {
  var navbar    = document.getElementById('navbar');
  var hamburger = document.getElementById('hamburger');
  var navLinks  = document.getElementById('nav-links');

  // Scroll shadow
  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      // Animate hamburger lines
      var spans = hamburger.querySelectorAll('span');
      if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity   = '';
        spans[2].style.transform = '';
      }
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        var spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity   = '';
        spans[2].style.transform = '';
      });
    });
  }
}

// ════════════════════════════════════════════
// SCROLL ANIMATIONS
// ════════════════════════════════════════════
function initScrollEffects() {
  // Add fade-up class to animatable elements
  var targets = document.querySelectorAll(
    '.skill-card, .svc-card, .proj-card, .cert-card, .qs-item, .cd-item, .edu-item, .stat'
  );

  targets.forEach(function (el, i) {
    el.classList.add('fade-up');
    el.style.transitionDelay = (i % 4) * 0.1 + 's';
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(function (el) { observer.observe(el); });
}

// ════════════════════════════════════════════
// SKILL BARS (about.html)
// ════════════════════════════════════════════
function initSkillBars() {
  var bars = document.querySelectorAll('.sb-fill');
  if (!bars.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        el.style.width = el.getAttribute('data-width') + '%';
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(function (bar) { observer.observe(bar); });
}

// ════════════════════════════════════════════
// CONTACT FORM (EmailJS)
// ════════════════════════════════════════════
function initContactForm() {
  var sendBtn  = document.getElementById('send-btn');
  if (!sendBtn) return;

  var btnText    = document.getElementById('btn-text');
  var btnLoading = document.getElementById('btn-loading');
  var alertEl    = document.getElementById('form-alert');

  sendBtn.addEventListener('click', function () {
    var name    = (document.getElementById('name')    || {}).value || '';
    var email   = (document.getElementById('email')   || {}).value || '';
    var subject = (document.getElementById('subject') || {}).value || '';
    var message = (document.getElementById('message') || {}).value || '';

    // Validate
    if (!name.trim() || !email.trim() || !message.trim()) {
      showAlert('error', '⚠️ Please fill in all required fields (Name, Email, Message).');
      return;
    }

    if (!isValidEmail(email)) {
      showAlert('error', '⚠️ Please enter a valid email address.');
      return;
    }

    // Loading state
    setLoading(true);
    hideAlert();

    var templateParams = {
      from_name:  name.trim(),
      from_email: email.trim(),
      subject:    subject.trim() || 'Portfolio Contact',
      message:    message.trim(),
      to_email:   'shiyanimbanjwa@gmail.com'
    };

    if (typeof emailjs === 'undefined' || EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
      // Demo mode — simulate success
      setTimeout(function () {
        setLoading(false);
        showAlert('success', '✅ Message sent! I will get back to you soon. (Demo mode — configure EmailJS keys in main.js)');
        resetForm();
      }, 1200);
      return;
    }

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
      .then(function () {
        setLoading(false);
        showAlert('success', '✅ Message sent! I will get back to you soon.');
        resetForm();
      })
      .catch(function (err) {
        setLoading(false);
        console.error('EmailJS error:', err);
        showAlert('error', '❌ Could not send message. Please email me directly at shiyanimbanjwa@gmail.com');
      });
  });

  function setLoading(loading) {
    sendBtn.disabled = loading;
    if (btnText)    btnText.classList.toggle('hidden', loading);
    if (btnLoading) btnLoading.classList.toggle('hidden', !loading);
  }

  function showAlert(type, msg) {
    if (!alertEl) return;
    alertEl.textContent = msg;
    alertEl.className = 'form-alert ' + type;
  }

  function hideAlert() {
    if (!alertEl) return;
    alertEl.className = 'form-alert hidden';
  }

  function resetForm() {
    ['name', 'email', 'subject', 'message'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.value = '';
    });
  }
}

// ════════════════════════════════════════════
// PROJECT FILTERS (projects.html)
// ════════════════════════════════════════════
function initProjectFilters() {
  var filterBtns = document.querySelectorAll('.filter-btn');
  var projCards  = document.querySelectorAll('.proj-card');
  if (!filterBtns.length) return;

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Active state
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      var filter = btn.getAttribute('data-filter');

      projCards.forEach(function (card) {
        if (filter === 'all') {
          card.classList.remove('hidden');
        } else {
          var tags = (card.getAttribute('data-tags') || '').split(' ');
          if (tags.indexOf(filter) > -1) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        }
      });
    });
  });
}

// ════════════════════════════════════════════
// UTILS
// ════════════════════════════════════════════
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ════════════════════════════════════════════
// DARK / LIGHT THEME TOGGLE
// ════════════════════════════════════════════
function initTheme() {
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;

  btn.addEventListener('click', function () {
    var html = document.documentElement;
    var current = html.getAttribute('data-theme') || 'dark';
    var next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  initTheme();
});

// ════════════════════════════════════════════
// LOADING SCREEN
// ════════════════════════════════════════════
(function () {
  var loader = document.getElementById('loader');
  if (!loader) return;

  // Hide after 2.6s — enough for bar + text animations
  window.addEventListener('load', function () {
    setTimeout(function () {
      loader.classList.add('hide');
      // Remove from DOM after transition
      setTimeout(function () {
        loader.style.display = 'none';
      }, 700);
    }, 2600);
  });
})();
