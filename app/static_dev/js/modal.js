document.addEventListener('DOMContentLoaded', () => {
    // =====================
    // DOM ELEMENTS
    // =====================
    const overlay = document.getElementById('modal-overlay');
    const modalContent = document.getElementById('modal-content');
    const closeBtn = overlay?.querySelector('.modal-close');
    const footer = document.getElementById('page-footer');
    const contactBtn = document.getElementById('contact-modal-btn');
  
    if (!overlay || !modalContent || !closeBtn) return;
  
    // =====================
    // SESSION KEYS
    // =====================
    const AUTO_MODAL_SHOWN = 'AUTO_MODAL_SHOWN';
    const FOOTER_MODAL_SHOWN = 'FOOTER_MODAL_SHOWN';
    const FORM_SUBMITTED = 'FORM_SUBMITTED';
  
    // =====================
    // MODAL TEMPLATES
    // =====================
    const templates = {
      timer: `
        <h3>Мы можем вам помочь</h3>
        <p>Оставьте email — свяжемся с вами</p>
        <form data-form="auto">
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
        <form data-form="contact">
          <input type="text" required placeholder="Имя">
          <input type="email" required placeholder="Email">
          <button type="submit">Отправить</button>
        </form>
      `
    };
  
    // =====================
    // STATE CHECKS
    // =====================
    function isFormSubmitted() {
      return sessionStorage.getItem(FORM_SUBMITTED);
    }
  
    function canShowAutoModal() {
      return !sessionStorage.getItem(AUTO_MODAL_SHOWN) && !isFormSubmitted();
    }
  
    // =====================
    // MODAL CONTROL
    // =====================
    function openModal(type) {
      modalContent.innerHTML = templates[type];
      overlay.classList.remove('is-hidden');
      document.body.classList.add('modal-open');
    }
  
    function closeModal() {
      overlay.classList.add('is-hidden');
      document.body.classList.remove('modal-open');
      modalContent.innerHTML = '';
    }
  
    // =====================
    // AUTO MODALS
    // =====================
    function openAutoModal(type) {
      if (!canShowAutoModal()) return;
  
      openModal(type);
      sessionStorage.setItem(AUTO_MODAL_SHOWN, 'true');
    }
  
    // =====================
    // CONTACT MODAL (HEADER)
    // =====================
    function openContactModal() {
      if (isFormSubmitted()) return;
      openModal('contact');
    }
  
    // =====================
    // EVENTS: CLOSE
    // =====================
    closeBtn.addEventListener('click', closeModal);
  
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeModal();
    });
  
    // =====================
    // EVENTS: HEADER BUTTON
    // =====================
    if (contactBtn) {
      contactBtn.addEventListener('click', e => {
        e.preventDefault();
        openContactModal();
      });
    }
  
    // =====================
    // EVENTS: FOOTER SCROLL
    // =====================
    if (footer && 'IntersectionObserver' in window) {
        const footerObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting && canShowAutoModal()) {
              sessionStorage.setItem(FOOTER_MODAL_SHOWN, 'true');
              openAutoModal('footer');
              footerObserver.disconnect();
            }
          });
        });
      
        footerObserver.observe(footer);
      }
  
    // =====================
    // EVENTS: TIMER (40s)
    // =====================
    setTimeout(() => {
      if (!sessionStorage.getItem(FOOTER_MODAL_SHOWN)) {
        openAutoModal('timer');
      }
    }, 40000);
  
    // =====================
    // EVENTS: FORM SUBMIT
    // =====================
    document.addEventListener('submit', e => {
      const form = e.target.closest('form');
      if (!form) return;
  
      e.preventDefault();
      sessionStorage.setItem(FORM_SUBMITTED, 'true');
      closeModal();
    });
  });
  