document.addEventListener('DOMContentLoaded', () => {
  // elements
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');
  const closeBtn = overlay?.querySelector('.modal-close');
  const footer = document.getElementById('page-footer');
  const contactBtn = document.getElementById('contact-modal-btn');

  if (!overlay || !content || !closeBtn) return;

  // session keys
  const AUTO_SHOWN = 'AUTO_MODAL_SHOWN';
  const FOOTER_SHOWN = 'FOOTER_MODAL_SHOWN';
  const FORM_DONE = 'FORM_SUBMITTED';

  // templates
  const templates = {
    timer: `
      <h3>Мы можем вам помочь</h3>
      <p>Оставьте email — свяжемся с вами</p>
      <form>
        <input type="email" required placeholder="Email">
        <button type="submit">Отправить</button>
      </form>
    `,
    footer: `
      <h3>Специальное предложение</h3>
      <p>Вы долистали до конца страницы</p>
      <p>Теперь вам доступна скидка 50%</p>
    `,
    contact: `
      <h3>Связаться с нами</h3>
      <form>
        <input type="text" required placeholder="Имя">
        <input type="email" required placeholder="Email">
        <button type="submit">Отправить</button>
      </form>
    `
  };

  // helpers
  const isSubmitted = () => sessionStorage.getItem(FORM_DONE);
  const isOpen = () => !overlay.classList.contains('is-hidden');
  // не перебиваем открытое окно: в нём могут заполнять форму
  const canAutoShow = () =>
    !isOpen() && !sessionStorage.getItem(AUTO_SHOWN) && !isSubmitted();

  // modal control
  const openModal = type => {
    content.innerHTML = templates[type];
    overlay.classList.remove('is-hidden');
    document.body.classList.add('modal-open');
    content.querySelector('input')?.focus();
  };

  const closeModal = () => {
    overlay.classList.add('is-hidden');
    document.body.classList.remove('modal-open');
    content.innerHTML = '';

    // убрать active с кнопки "Связаться"
    contactBtn?.classList.remove('active');
  };

  // auto modals
  const openAuto = type => {
    if (!canAutoShow()) return;
    openModal(type);
    sessionStorage.setItem(AUTO_SHOWN, 'true');
  };

  // events: close
  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) closeModal();
  });

  // header button (active + modal)
  contactBtn?.addEventListener('click', e => {
    e.preventDefault();

    // убрать active у всех пунктов меню
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
    });

    // добавить active кнопке "Связаться"
    contactBtn.classList.add('active');

    // открыть модалку
    if (!isSubmitted()) openModal('contact');
  });

  // footer observer
  if (footer && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && canAutoShow()) {
        sessionStorage.setItem(FOOTER_SHOWN, 'true');
        openAuto('footer');
        observer.disconnect();
      }
    });
    observer.observe(footer);
  }

  // timer (40s)
  setTimeout(() => {
    if (!sessionStorage.getItem(FOOTER_SHOWN)) {
      openAuto('timer');
    }
  }, 40000);

  // form submit
  document.addEventListener('submit', e => {
    if (!e.target.closest('#modal-content form')) return;
    e.preventDefault();
    sessionStorage.setItem(FORM_DONE, 'true');
    closeModal();
  });
});
