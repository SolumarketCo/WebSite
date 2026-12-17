document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // Software ecosystem tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.software-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach((b) => b.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      const activePanel = document.getElementById(target);
      if (activePanel) activePanel.classList.add('active');
    });
  });

  // Contact form: WhatsApp or Email
  const form = document.getElementById('quoteForm');
  const emailBtn = document.getElementById('sendEmailBtn');

  function buildMessage() {
    const nombre = document.getElementById('nombre').value.trim();
    const empresa = document.getElementById('empresa').value.trim();
    const servicio = document.getElementById('servicio').value;
    const mensaje = document.getElementById('mensaje').value.trim();

    return {
      nombre,
      empresa,
      servicio,
      mensaje,
      text: `Hola Soluciones Market, soy ${nombre}${empresa ? ' de ' + empresa : ''}. Estoy interesado en: ${servicio}. ${mensaje}`
    };
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = buildMessage();
      const waUrl = `https://wa.me/576044172394?text=${encodeURIComponent(data.text)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (emailBtn && form) {
    emailBtn.addEventListener('click', () => {
      if (!form.reportValidity()) return;
      const data = buildMessage();
      const subject = `Cotización ${data.servicio} - ${data.nombre}`;
      const mailtoUrl = `mailto:info@solumarket.co?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(data.text)}`;
      window.location.href = mailtoUrl;
    });
  }
});
