// Theme toggle: switches data-theme on <html>, saves the choice,
// and follows the OS setting until the user picks one.
(function () {
  var STORAGE_KEY = 'theme';
  var root = document.documentElement;
  var media = window.matchMedia('(prefers-color-scheme: dark)');

  function getStored() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function store(theme) {
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) { /* storage blocked */ }
  }

  // Same rule as the inline head script in index.html: only these values count.
  function isValid(theme) {
    return theme === 'light' || theme === 'dark';
  }

  // Kept in memory as well as storage, so the choice holds even if storage is blocked.
  var userChose = isValid(getStored());

  function apply(theme) {
    root.dataset.theme = theme;
    var toggle = document.getElementById('theme-toggle');
    if (toggle) toggle.setAttribute('aria-checked', String(theme === 'dark'));
  }

  // The inline head script already set data-theme; sync the switch to it.
  apply(root.dataset.theme || (media.matches ? 'dark' : 'light'));

  document.getElementById('theme-toggle').addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    userChose = true;
    store(next);
  });

  // Follow OS changes only while the user hasn't chosen.
  media.addEventListener('change', function (e) {
    if (!userChose) apply(e.matches ? 'dark' : 'light');
  });
})();
