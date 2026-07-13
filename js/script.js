
document.addEventListener('DOMContentLoaded', function () {

  
  const themeToggleBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const htmlRoot = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'dark') {
      htmlRoot.setAttribute('data-theme', 'dark');
      themeIcon.classList.remove('bi-moon-stars-fill');
      themeIcon.classList.add('bi-sun-fill');
    } else {
      htmlRoot.removeAttribute('data-theme');
      themeIcon.classList.remove('bi-sun-fill');
      themeIcon.classList.add('bi-moon-stars-fill');
    }
  }

 
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme) {
    applyTheme(savedTheme);
  }

  themeToggleBtn.addEventListener('click', function () {
    const isDark = htmlRoot.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    applyTheme(newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
  });

  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    event.stopPropagation();

    if (!contactForm.checkValidity()) {
      contactForm.classList.add('was-validated');
      formSuccess.classList.add('d-none');
      return;
    }

    
    const datosFormulario = new FormData(contactForm);
    const botonEnviar = contactForm.querySelector('button[type="submit"]');
    const textoOriginalBoton = botonEnviar.innerHTML;
    botonEnviar.disabled = true;
    botonEnviar.innerHTML = 'Enviando...';

    fetch(contactForm.action, {
      method: 'POST',
      body: datosFormulario,
      headers: { 'Accept': 'application/json' }
    })
      .then(function (response) {
        if (response.ok) {
          contactForm.classList.remove('was-validated');
          formSuccess.classList.remove('d-none');
          contactForm.reset();
        } else {
          alert('Hubo un problema al enviar el mensaje. Probá de nuevo en un momento.');
        }
      })
      .catch(function () {
        alert('No se pudo enviar el mensaje. Revisá tu conexión a internet.');
      })
      .finally(function () {
        botonEnviar.disabled = false;
        botonEnviar.innerHTML = textoOriginalBoton;
      });

    setTimeout(function () {
      formSuccess.classList.add('d-none');
    }, 6000);
  });

  
  const liveClock = document.getElementById('liveClock');

  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    liveClock.textContent = `${hh}:${mm}:${ss}`;
  }

  updateClock();
  setInterval(updateClock, 1000);

  
  const greetingEl = document.getElementById('greeting');
  const hour = new Date().getHours();
  let greeting;

  if (hour >= 5 && hour < 12) {
    greeting = 'Buenos días, qué bueno tenerte por acá.';
  } else if (hour >= 12 && hour < 19) {
    greeting = 'Buenas tardes, qué bueno tenerte por acá.';
  } else {
    greeting = 'Buenas noches, qué bueno tenerte por acá.';
  }

  greetingEl.textContent = greeting;

  
  document.getElementById('footerYear').textContent =
    `© ${new Date().getFullYear()} `;

  
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  const progressBars = document.querySelectorAll('.skill-progress');

  
  progressBars.forEach(function (bar) {
    const fill = bar.querySelector('.progress-bar');
    if (fill) {
      const targetWidth = fill.style.width;
      bar.style.setProperty('--target-width', targetWidth);
    }
  });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        if (entry.target.classList.contains('skill-progress')) {
          entry.target.classList.add('in-view');
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(function (el) { observer.observe(el); });
  progressBars.forEach(function (el) { observer.observe(el); });

});
