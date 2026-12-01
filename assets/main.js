// Theme toggle (light / dark / system) and footer year.
// Everything is wrapped in try/catch so the site still works if storage is blocked.
(function () {
  var root = document.documentElement;
  var KEY = 'theme';

  function readStoredTheme() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function storeTheme(value) {
    try {
      localStorage.setItem(KEY, value);
    } catch (e) { /* ignore */ }
  }

  function applyTheme(value) {
    if (value === 'light' || value === 'dark') {
      root.setAttribute('data-theme', value);
    } else {
      root.removeAttribute('data-theme');
    }
  }

  function currentEffectiveTheme() {
    var explicit = root.getAttribute('data-theme');
    if (explicit) return explicit;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  // Apply the saved preference as early as possible to avoid a flash.
  applyTheme(readStoredTheme());

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.querySelector('.theme-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var next = currentEffectiveTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        storeTheme(next);
      });
    }

    var years = document.querySelectorAll('[data-year]');
    for (var i = 0; i < years.length; i++) {
      years[i].textContent = new Date().getFullYear();
    }
  });
})();
