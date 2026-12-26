// ==========================================================================
// VIOLET GRACE — portfolio page interactions (scroll reveal, mobile menu, contact form)
// The video players live in video.js.
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Scroll reveal ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ---------- Mobile menu ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuClose = document.getElementById('mobileMenuClose');
  function setMenu(open) {
    mobileMenu.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  navToggle.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
  mobileMenuClose.addEventListener('click', () => setMenu(false));
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* =====================================================================
     CONTACT FORM — emails florencestreetco@gmail.com via FormSubmit
     (first message ever sent triggers a one-time activation email to that inbox)
     ===================================================================== */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const FORM_ENDPOINT = 'https://formsubmit.co/ajax/florencestreetco@gmail.com';
    const statusEl = document.getElementById('cfStatus');
    const submitBtn = document.getElementById('cfSubmit');
    const fName = document.getElementById('cfName');
    const fEmail = document.getElementById('cfEmail');
    const fMessage = document.getElementById('cfMessage');
    const honey = contactForm.querySelector('[name="_honey"]');

    function showStatus(kind, text, html) {
      statusEl.className = 'form-status ' + (kind ? 'is-' + kind : '');
      if (html) statusEl.innerHTML = html; else statusEl.textContent = text;
    }

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = fName.value.trim();
      const email = fEmail.value.trim();
      const message = fMessage.value.trim();

      if (!name || !email || !message) {
        showStatus('error', 'Please fill in your name, email and message.');
        (!name ? fName : !email ? fEmail : fMessage).focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus('error', 'That email address doesn\u2019t look right. Please check it.');
        fEmail.focus();
        return;
      }
      if (honey && honey.value) {            // a bot filled the hidden field: pretend it worked
        contactForm.reset();
        showStatus('ok', 'Thank you! Your message has been sent.');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending\u2026';
      showStatus('', '');
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            name, email, message,
            _subject: 'New message from your portfolio website',
            _captcha: 'false',
            _template: 'table'
          })
        });
        let data = {};
        try { data = await res.json(); } catch (_) {}
        if (res.ok && (data.success === true || data.success === 'true')) {
          contactForm.reset();
          showStatus('ok', 'Thank you! Your message has been sent.');
        } else {
          throw new Error(data.message || 'Request failed');
        }
      } catch (err) {
        console.warn('[contact-form] send failed:', err);
        showStatus('error', '', 'Sorry, that didn\u2019t send. Please email <a href="mailto:florencestreetco@gmail.com">florencestreetco@gmail.com</a> directly.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }
    });
  }

});
