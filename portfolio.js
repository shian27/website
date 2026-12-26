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



  /* ---------- Thumbnails that set their own shape: the box takes the picture's real aspect ratio ---------- */
  document.querySelectorAll('.pplay[data-autoratio]').forEach(box => {
    const img = box.querySelector('img');
    if (!img) return;
    const apply = () => {
      if (img.naturalWidth && img.naturalHeight) box.style.setProperty('--ar', (img.naturalWidth / img.naturalHeight).toFixed(4));
    };
    img.addEventListener('load', apply);
    if (img.complete) apply();
  });

  /* =====================================================================
     PROJECT VIDEOS — click a thumbnail to open the expanded player at the video's own aspect ratio.
     Nothing from YouTube loads until a video is opened.
     ===================================================================== */
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lbIframe = document.getElementById('lightboxIframe');
    const lbTitle = document.getElementById('lightboxTitle');
    const lbMeta = document.getElementById('lightboxMeta');
    const lbFrame = document.querySelector('.lightbox-media-frame');

    function openVideo(btn) {
      lbTitle.textContent = btn.dataset.title || '';
      lbMeta.textContent = btn.dataset.meta || '';
      const ar = parseFloat(getComputedStyle(btn).getPropertyValue('--ar')) || 16 / 9;
      lbFrame.style.setProperty('--lb-ar', ar.toFixed(4));
      lbIframe.title = btn.dataset.title || 'Video';
      lbIframe.src = `https://www.youtube.com/embed/${btn.dataset.youtube}?autoplay=1&rel=0&playsinline=1`;
      lbIframe.hidden = false;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeVideo() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      lbIframe.hidden = true;
      lbIframe.removeAttribute('src');
      document.body.style.overflow = '';
    }
    document.querySelectorAll('.pplay[data-youtube]').forEach(btn => {
      btn.addEventListener('click', () => openVideo(btn));
      // YouTube's 4:3 thumbnail may not exist for every video: fall back to the smaller one
      const img = btn.querySelector('.yt-thumb');
      if (img) img.addEventListener('error', () => { img.src = `https://img.youtube.com/vi/${btn.dataset.youtube}/hqdefault.jpg`; }, { once: true });
    });
    document.getElementById('lightboxClose').addEventListener('click', closeVideo);
    document.getElementById('lightboxBackdrop').addEventListener('click', closeVideo);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lightbox.classList.contains('open')) closeVideo(); });
  }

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
