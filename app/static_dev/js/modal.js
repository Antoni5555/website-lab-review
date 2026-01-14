document.addEventListener('DOMContentLoaded', function () {
  let lastScroll = 0;

  const middle = document.querySelector('.header-middle');
  const bottom = document.querySelector('.header-bottom');
  const main = document.querySelector('main');

  if (!middle || !bottom || !main) return;

  window.addEventListener('scroll', function () {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 50) {
      middle.classList.add('hidden');
      bottom.classList.add('up');
      main.classList.add('compact');
    } else {
      middle.classList.remove('hidden');
      bottom.classList.remove('up');
      main.classList.remove('compact');
    }

    lastScroll = currentScroll;
  });
});
