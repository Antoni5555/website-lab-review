document.addEventListener("DOMContentLoaded", function () {
    const triggers = document.querySelectorAll('[data-bs-toggle="popover"]');
  
    triggers.forEach(function (el) {
      new bootstrap.Popover(el);
    });
  });
  