document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('[data-burger]');
  const menu = document.querySelector('[data-menu]');
  const overlay = document.querySelector('[data-overlay]');

  const closeMenu = () => {
    menu.classList.remove('open');
    overlay.classList.remove('active');
  };

  burger.addEventListener('click', (e) => {
    e.stopPropagation();
    menu.classList.toggle('open');
    overlay.classList.toggle('active');
  });

  overlay.addEventListener('click', closeMenu);

  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !burger.contains(e.target)) {
      closeMenu();
    }
  });
});
