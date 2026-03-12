(function () {
  'use strict';

  // Current year in footer
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      navLinks.classList.toggle('show');
    });
  }

  // Smooth scroll for anchor links 
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (navLinks) navLinks.classList.remove('show');
      }
    });
  });

  // Contact form: open mailto with message
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('contact-name') && document.getElementById('contact-name').value) || '';
      var email = (document.getElementById('contact-email-field') && document.getElementById('contact-email-field').value) || '';
      var message = (document.getElementById('contact-message') && document.getElementById('contact-message').value) || '';
      var subject = 'Portfolio message from ' + (name || 'Someone');
      var body = (message || 'No message provided.') + '\n\n--\nSent from: ' + (email || '');
      var mailto = 'mailto:harisfayyaz71@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      window.location.href = mailto;
    });
  }
})();
