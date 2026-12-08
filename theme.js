(() => {
  const key = 'rybatsiuga-theme';
  const root = document.documentElement;
  let dark = false;

  try {
    dark = localStorage.getItem(key) === 'dark';
  } catch {
    // The theme can still be changed for the current page.
  }

  function applyTheme() {
    root.dataset.theme = dark ? 'dark' : 'light';
  }

  applyTheme();

  document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.top-nav');
    if (!nav) return;

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'theme-toggle';
    toggle.setAttribute('aria-label', 'Нічний режим');

    const icon = document.createElement('span');
    icon.setAttribute('aria-hidden', 'true');
    toggle.append(icon);

    function updateToggle() {
      toggle.setAttribute('aria-pressed', String(dark));
      toggle.title = dark ? 'Увімкнути денний режим' : 'Увімкнути нічний режим';
      icon.textContent = dark ? '☀' : '☾';
    }

    toggle.addEventListener('click', () => {
      dark = !dark;
      applyTheme();
      updateToggle();
      try {
        localStorage.setItem(key, dark ? 'dark' : 'light');
      } catch {
        // Storage is optional.
      }
    });

    window.addEventListener('storage', (event) => {
      if (event.key !== key && event.key !== null) return;
      dark = event.newValue === 'dark';
      applyTheme();
      updateToggle();
    });

    updateToggle();
    nav.append(toggle);
  });
})();
