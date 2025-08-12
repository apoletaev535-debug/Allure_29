// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav
const burger = document.getElementById('burger');
const navMobile = document.getElementById('navMobile');
if (burger && navMobile) {
  burger.addEventListener('click', () => navMobile.classList.toggle('open'));
}

// Formspree async submit
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
if (form && msg) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = 'Отправляем...';
    try {
      const r = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (r.ok) {
        msg.textContent = 'Спасибо! Мы получили ваше сообщение.';
        form.reset();
      } else {
        msg.textContent = 'Не удалось отправить. Проверьте поля или попробуйте позже.';
      }
    } catch (err) {
      msg.textContent = 'Ошибка сети. Попробуйте позже.';
    }
  });
}
