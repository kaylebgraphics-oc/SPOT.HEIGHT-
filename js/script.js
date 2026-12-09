/* ==========================================================================
   SPOT HEIGHT LIMITED — script.js
   Vanilla JavaScript only. Organized into small, focused modules.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  initHeader();
  initMobileNav();
  initActiveNavLink();
  initSmoothScroll();
  initScrollReveal();
  initBackToTop();
  initProjectFilter();
  initLightbox();
  initTestimonials();
  initContactForm();
  initYear();
});

/* --------------------------------------------------------------------------
   Header: sticky / solid on scroll
   -------------------------------------------------------------------------- */
function initHeader() {
  var header = document.querySelector('.site-header');
  if (!header) return;

  function applyState() {
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  applyState();
  window.addEventListener('scroll', applyState, { passive: true });
}

/* --------------------------------------------------------------------------
   Mobile navigation toggle
   -------------------------------------------------------------------------- */
function initMobileNav() {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when a nav link is clicked (mobile)
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      toggle.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   Highlight active navigation link based on current page
   -------------------------------------------------------------------------- */
function initActiveNavLink() {
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-list a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

/* --------------------------------------------------------------------------
   Smooth scroll for in-page anchors
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var headerOffset = 90;
      var top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
}

/* --------------------------------------------------------------------------
   Scroll reveal animation (IntersectionObserver)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  items.forEach(function (el) { observer.observe(el); });
}

/* --------------------------------------------------------------------------
   Back to top button
   -------------------------------------------------------------------------- */
function initBackToTop() {
  var btn = document.querySelector('.back-to-top');
  if (!btn) return;

  function toggleVisibility() {
    if (window.scrollY > 500) {
      btn.classList.add('is-visible');
    } else {
      btn.classList.remove('is-visible');
    }
  }

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   Project filtering (Projects / Gallery pages)
   -------------------------------------------------------------------------- */
function initProjectFilter() {
  var filterBar = document.querySelector('.filter-bar');
  var cards = document.querySelectorAll('[data-category]');
  var emptyState = document.querySelector('.gallery-empty');
  if (!filterBar || !cards.length) return;

  filterBar.addEventListener('click', function (e) {
    var btn = e.target.closest('.filter-btn');
    if (!btn) return;

    filterBar.querySelectorAll('.filter-btn').forEach(function (b) {
      b.classList.remove('is-active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('is-active');
    btn.setAttribute('aria-pressed', 'true');

    var category = btn.getAttribute('data-filter');
    var visibleCount = 0;

    cards.forEach(function (card) {
      var cats = (card.getAttribute('data-category') || '').split(' ');
      var show = category === 'all' || cats.indexOf(category) !== -1;
      card.style.display = show ? '' : 'none';
      if (show) visibleCount++;
    });

    if (emptyState) {
      emptyState.classList.toggle('is-visible', visibleCount === 0);
    }
  });
}

/* --------------------------------------------------------------------------
   Lightbox image viewer with prev/next controls
   -------------------------------------------------------------------------- */
function initLightbox() {
  var triggers = document.querySelectorAll('[data-lightbox]');
  var lightbox = document.querySelector('.lightbox');
  if (!triggers.length || !lightbox) return;

  var imgEl = lightbox.querySelector('.lightbox-inner img');
  var titleEl = lightbox.querySelector('.lightbox-caption h3');
  var descEl = lightbox.querySelector('.lightbox-caption p');
  var counterEl = lightbox.querySelector('.lightbox-counter');
  var closeBtn = lightbox.querySelector('.lightbox-close');
  var prevBtn = lightbox.querySelector('.lightbox-prev');
  var nextBtn = lightbox.querySelector('.lightbox-next');

  var items = Array.prototype.map.call(triggers, function (el) {
    return {
      src: el.getAttribute('data-lightbox'),
      title: el.getAttribute('data-title') || '',
      desc: el.getAttribute('data-desc') || ''
    };
  });

  var currentIndex = 0;
  var lastFocused = null;

  function openAt(index) {
    currentIndex = (index + items.length) % items.length;
    var item = items[currentIndex];
    imgEl.src = item.src;
    imgEl.alt = item.title;
    titleEl.textContent = item.title;
    descEl.textContent = item.desc;
    counterEl.textContent = (currentIndex + 1) + ' / ' + items.length;
    lastFocused = document.activeElement;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  triggers.forEach(function (el, index) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      openAt(index);
    });
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', function () { openAt(currentIndex - 1); });
  nextBtn.addEventListener('click', function () { openAt(currentIndex + 1); });

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') openAt(currentIndex - 1);
    if (e.key === 'ArrowRight') openAt(currentIndex + 1);
  });
}

/* --------------------------------------------------------------------------
   Testimonials data structure
   Ready for genuine client testimonials to be added later.
   Each entry: { quote, name, role, company }
   Leave quote empty ("") to render as an open placeholder card.
   -------------------------------------------------------------------------- */
var testimonialData = [
  { quote: '', name: '', role: '', company: '' },
  { quote: '', name: '', role: '', company: '' },
  { quote: '', name: '', role: '', company: '' },
  { quote: '', name: '', role: '', company: '' }
];

function initTestimonials() {
  var mount = document.querySelector('[data-testimonials]');
  if (!mount) return;

  var markup = testimonialData.map(function () {
    return (
      '<div class="testimonial-card reveal">' +
        '<div class="quote-mark" aria-hidden="true">&ldquo;</div>' +
        '<p class="testimonial-text">Add verified client feedback here.</p>' +
        '<div class="testimonial-attr">' +
          '<div class="testimonial-avatar" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 21a8 8 0 1 0-16 0"/><circle cx="12" cy="8" r="4"/></svg>' +
          '</div>' +
          '<div><strong>Client Testimonial</strong><span>Name and organization to be added</span></div>' +
        '</div>' +
      '</div>'
    );
  }).join('');

  mount.innerHTML = markup;
  initScrollReveal();
}

/* --------------------------------------------------------------------------
   Contact form validation (sends via WhatsApp or email)
   -------------------------------------------------------------------------- */
function initContactForm() {
  var form = document.querySelector('#contact-form');
  if (!form) return;

  var successBox = document.querySelector('.form-success');

  var validators = {
    name: function (v) { return v.trim().length >= 2; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); },
    phone: function (v) { return v.trim() === '' || /^[+0-9()\-\s]{7,20}$/.test(v.trim()); },
    service: function (v) { return v.trim() !== ''; },
    message: function (v) { return v.trim().length >= 10; }
  };

  var errorMessages = {
    name: 'Please enter your full name.',
    email: 'Please enter a valid email address.',
    phone: 'Please enter a valid phone number.',
    service: 'Please select the service you require.',
    message: 'Please provide a brief message (at least 10 characters).'
  };

  function validateField(field) {
    var name = field.name;
    if (!validators[name]) return true;
    var group = field.closest('.form-group');
    var valid = validators[name](field.value);
    if (group) {
      group.classList.toggle('has-error', !valid);
      var errorEl = group.querySelector('.form-error');
      if (errorEl) errorEl.textContent = errorMessages[name] || 'This field is invalid.';
    }
    return valid;
  }

  form.querySelectorAll('input, select, textarea').forEach(function (field) {
    field.addEventListener('blur', function () { validateField(field); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var fields = form.querySelectorAll('input[name], select[name], textarea[name]');
    var allValid = true;
    fields.forEach(function (field) {
      if (validators[field.name] && !validateField(field)) {
        allValid = false;
      }
    });

    if (!allValid) {
      var firstError = form.querySelector('.has-error input, .has-error select, .has-error textarea');
      if (firstError) firstError.focus();
      if (successBox) successBox.classList.remove('is-visible');
      return;
    }

    // Build the message and hand it to WhatsApp or the email app.
    var serviceSelect = form.querySelector('#service');
    var serviceLabel = serviceSelect.options[serviceSelect.selectedIndex].text;
    var lines = [
      'Hello Spot Height Limited,',
      '',
      'Name: ' + form.querySelector('#name').value.trim(),
      'Email: ' + form.querySelector('#email').value.trim(),
      'Phone: ' + (form.querySelector('#phone').value.trim() || 'N/A'),
      'Service Required: ' + serviceLabel,
      '',
      'Message:',
      form.querySelector('#message').value.trim()
    ];
    var text = lines.join('\n');
    var channel = (e.submitter && e.submitter.value) || 'whatsapp';

    if (channel === 'email') {
      window.location.href = 'mailto:spotheightconcept@gmail.com' +
        '?subject=' + encodeURIComponent('Website enquiry: ' + serviceLabel) +
        '&body=' + encodeURIComponent(text);
    } else {
      window.open('https://wa.me/2347060654163?text=' + encodeURIComponent(text), '_blank', 'noopener');
    }
  });
}

/* --------------------------------------------------------------------------
   Footer year
   -------------------------------------------------------------------------- */
function initYear() {
  var yearEls = document.querySelectorAll('[data-year]');
  var year = new Date().getFullYear();
  yearEls.forEach(function (el) { el.textContent = year; });
}
