document.getElementById('year').textContent = new Date().getFullYear();

const buttons = document.querySelectorAll('.nav-button, .primary-btn, .reserve-btn, .submit-btn');
buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const original = button.textContent;
    button.textContent = 'Booked';
    button.setAttribute('aria-label', 'Booked');
    setTimeout(() => {
      button.textContent = original;
    }, 1200);
  });
});
