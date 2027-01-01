(function () {
  try {
    var saved = window.localStorage.getItem('sk-v2-theme');
    var theme = saved === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#101113' : '#EFEFE9');
    }
  } catch {
    // Storage access may be restricted in private browsing contexts.
  }
})();
