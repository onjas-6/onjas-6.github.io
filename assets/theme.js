// Loaded in <head> so a saved theme is applied before first paint.
(function () {
  var root = document.documentElement;
  var system = matchMedia('(prefers-color-scheme: dark)');
  root.classList.add('js');
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  } catch (e) {}

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.querySelector('.theme');
    var meta = document.querySelector('meta[name="theme-color"]');

    function current() { return root.dataset.theme || (system.matches ? 'dark' : 'light'); }
    function sync() {
      button.setAttribute('aria-label', 'Switch to ' + (current() === 'dark' ? 'light' : 'dark') + ' theme');
      meta.content = getComputedStyle(root).getPropertyValue('--bg').trim();
    }
    button.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      // Matching the system again means "follow the system", so drop the override.
      var follow = next === (system.matches ? 'dark' : 'light');
      if (follow) delete root.dataset.theme; else root.dataset.theme = next;
      try { if (follow) localStorage.removeItem('theme'); else localStorage.setItem('theme', next); } catch (e) {}
      sync();
    });
    system.addEventListener('change', sync);
    sync();
  });
})();
