// ==========================================================================
// VIOLET GRACE — Client Work interactions
// Built mobile-first: nothing heavy loads until it's needed.
// Videography showcase = 3 videos visible at a time, each at its own aspect ratio. Contact form emails via FormSubmit.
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
     CONTENT LIBRARY DATA
     type:    social | video | design
     subject: promotional | film | educational
     media:   'video' (local mp4, hover-preview) | 'youtube' (thumb + iframe) | 'image'
     ===================================================================== */
  

  const items = [



    // JAMES VIDEOS
    { title: 'TYPS Campaign Reel',        client: 'Client Reel',  type: 'social', subject: 'promotional',     media: 'video', src: 'https://d2xzwkti23clo4.cloudfront.net/videos/TYPS1.mp4' },
    { title: 'Film demo reel',     client: 'Independent Film', type: 'social', subject: 'film',       media: 'video', src: 'https://d2xzwkti23clo4.cloudfront.net/videos/Director_Reel_2026.mp4' },
    { title: 'October Release Promo',     client: 'Independent Artists', type: 'social', subject: 'promotional',       media: 'video', src: 'https://d2xzwkti23clo4.cloudfront.net/videos/October_V2.mp4' },
    { title: 'Native Nature Educational Post',       client: 'NN',           type: 'social', subject: 'promotional', media: 'video', src: 'https://d2xzwkti23clo4.cloudfront.net/videos/NN_Canada1.mp4' },
    { title: 'HAGO Educational Social',     client: 'Help A Girl Out', type: 'social', subject: 'educational',       media: 'video', src: 'https://d2xzwkti23clo4.cloudfront.net/videos/PAD_V.mp4' },
    { title: 'Nasty Beast Dance Promo',     client: 'Independent Artists', type: 'social', subject: 'film',       media: 'video', src: 'https://d2xzwkti23clo4.cloudfront.net/videos/Nasty-Beast-Dance.mp4' },
    



    // YouTube EMBEDS
    { title: 'TYPS Highlight Reel', client: 'Toronto Youth Poetry Slam', type: 'video', subject: 'promotional',       media: 'youtube', src: 'https://youtu.be/twhl9PNfvm0' },
    { title: 'Her Health Her Power',     client: 'Help A Girl Out', type: 'video', subject: 'educational',     media: 'youtube', src: 'https://youtu.be/3kimG4Iu_Jc' },
    { title: 'Ottawa Conference Video',  client: 'Right to Play x CanWaCH', type: 'video', subject: 'educational', media: 'youtube', src: 'https://youtu.be/hzuE_k_lenQ' },
    { title: 'Prince Rupert Story',        client: 'Violet Grace', type: 'video', subject: 'film',       media: 'youtube', src: 'https://youtu.be/OFFbDRUHy1k' },



    // PHOTOS
    { title: 'Instagram Promo',      client: 'We Are Native Nature', type: 'design', subject: 'promotional',
      media: 'image', thumb: 'https://d2xzwkti23clo4.cloudfront.net/videos/nn1.png', src: 'https://d2xzwkti23clo4.cloudfront.net/videos/nn1.png' },
    { title: 'Instagram Post — Coldplay', client: 'EcoSpark',     type: 'social', subject: 'educational',
      media: 'image', thumb: 'https://d2xzwkti23clo4.cloudfront.net/videos/es4.png', src: 'https://d2xzwkti23clo4.cloudfront.net/videos/es4.png' },
    { title: 'Original Logo Design',      client: 'Killer Coworker - TV Movie', type: 'design', subject: 'film',
      media: 'image', thumb: 'https://d2xzwkti23clo4.cloudfront.net/videos/kc1.png', src: 'https://d2xzwkti23clo4.cloudfront.net/videos/kc3.png' },

    
    //{ title: 'Original Illustration, Large Format', client: 'True Dating Stories - TV Series', type: 'design', subject: 'film',
    //  media: 'image', thumb: 'https://d2xzwkti23clo4.cloudfront.net/videos/tds1.png', src: 'https://d2xzwkti23clo4.cloudfront.net/videos/tds1.png' },
    //{ title: 'Contest Annoucement',       client: 'EcoSpark',     type: 'social', subject: 'educational',
    //  media: 'image', thumb: 'https://d2xzwkti23clo4.cloudfront.net/videos/es3.png', src: 'https://d2xzwkti23clo4.cloudfront.net/videos/es3.png' },
    //{ title: 'EcoWisdom Photo & Video',   client: 'EcoWisdom',     type: 'social', subject: 'educational',
    //  media: 'image', thumb: 'https://d2xzwkti23clo4.cloudfront.net/videos/ew1.png', src: 'https://d2xzwkti23clo4.cloudfront.net/videos/ew1.png' },
    
  ];



  const TYPE_LABEL = { social: 'Social Media Content', video: 'Videography / Editing', design: 'Graphic Design' };
  const SUBJECT_LABEL = { promotional: 'Promotional', film: 'Film', educational: 'Educational Videos' };

  /* ---------- YouTube URL helpers ---------- */
  function getYouTubeId(url) {
    if (url.includes('youtu.be/')) return url.split('youtu.be/')[1].split(/[?&]/)[0];
    if (url.includes('v=')) return url.split('v=')[1].split('&')[0];
    if (url.includes('embed/')) return url.split('embed/')[1].split(/[?&]/)[0];
    return '';
  }
  function getYouTubeEmbedUrl(url) {
    const id = getYouTubeId(url);
    return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : url;
  }

  /* ---------- Videography showcase: horizontal, 3 visible at a time, each video at its own aspect ratio ----------
     A card starts at 16:9, then switches to the real ratio as soon as the browser knows the video's size.
     To force a shape, add  ratio: 9/16  to an item above.
     Photos/graphics are not part of this section. To include them, set INCLUDE_IMAGES to true. */
  const INCLUDE_IMAGES = false;
  const DEFAULT_RATIO = 16 / 9;
  const VISIBLE = 3;
  const showcase = document.getElementById('showcase');
  const track = document.getElementById('showcaseTrack');
  const countEl = document.getElementById('showcaseCount');
  const prevBtn = document.getElementById('showcasePrev');
  const nextBtn = document.getElementById('showcaseNext');

  const showItems = items.map((item, i) => ({ item, i })).filter(o => INCLUDE_IMAGES || o.item.media !== 'image');
  let pendingMeta = 0;
  let regrouped = false;

  function setRatio(card, item, w, h) {
    if (!w || !h) return;
    if (item.ratio) return;                       // manual override wins
    item.ratio = w / h;
    card.style.setProperty('--ar', item.ratio.toFixed(4));
  }

  // Keep similar shapes together so the 3 videos you see at once line up neatly (landscape, then square, then tall).
  function shapeGroup(r) { return r >= 1.2 ? 0 : (r >= 0.8 ? 1 : 2); }
  function regroup() {
    if (regrouped) return;
    regrouped = true;
    const cards = Array.from(track.children);
    cards.sort((x, y) => {
      const gx = shapeGroup(items[x.dataset.index].ratio || DEFAULT_RATIO);
      const gy = shapeGroup(items[y.dataset.index].ratio || DEFAULT_RATIO);
      return gx - gy;                              // stable sort keeps your own order inside each shape
    });
    cards.forEach(c => track.appendChild(c));
    updateCount();
  }

  showItems.forEach(({ item, i }) => {
    const card = document.createElement('article');
    card.className = 'vcard';
    card.tabIndex = 0;
    card.dataset.index = i;
    card.style.setProperty('--ar', (item.ratio || DEFAULT_RATIO).toFixed(4));

    let mediaHTML = '';
    if (item.media === 'image') {
      mediaHTML = `<img src="${item.thumb}" alt="${item.title}" decoding="async">`;
    } else if (item.media === 'youtube') {
      const id = getYouTubeId(item.src);
      // sddefault is higher resolution than hqdefault; not every video has it, so we fall back on error
      mediaHTML = `
        <img class="yt-thumb" src="https://img.youtube.com/vi/${id}/sddefault.jpg" alt="${item.title}" loading="lazy" decoding="async">
        <div class="card-play" aria-hidden="true"></div>`;
      item.ratio = item.ratio || DEFAULT_RATIO;   // YouTube thumbnails carry black bars; the 16:9 picture sits inside
      card.style.setProperty('--ar', item.ratio.toFixed(4));
    } else if (item.media === 'video') {
      mediaHTML = `
        <video class="card-video-preview" muted loop playsinline preload="metadata" src="${item.src}#t=0.5"></video>
        <div class="card-play" aria-hidden="true"></div>`;
    }

    card.innerHTML = `
      <div class="vcard-media">${mediaHTML}</div>
      <div class="vcard-body">
        <span class="vcard-title">${item.title}</span>
        <span class="vcard-client">${item.client}</span>
      </div>`;

    // Real size -> real ratio
    if (item.media === 'image') {
      const img = card.querySelector('img');
      const apply = () => setRatio(card, item, img.naturalWidth, img.naturalHeight);
      img.addEventListener('load', apply);
      if (img.complete) apply();
    }
    if (item.media === 'video') {
      const previewVideo = card.querySelector('.card-video-preview');
      pendingMeta++;
      const done = () => { pendingMeta--; if (pendingMeta <= 0) regroup(); };
      previewVideo.addEventListener('loadedmetadata', () => { setRatio(card, item, previewVideo.videoWidth, previewVideo.videoHeight); done(); }, { once: true });
      previewVideo.addEventListener('error', () => {
        done();
        // Surface real load failures (wrong filename/path) in the console instead of failing silently
        console.warn(`[client-work] Local video failed to load: ${item.src} — check the filename and case on the server.`);
      }, { once: true });
      // Hover/focus preview playback
      const play = () => previewVideo.play().catch(() => {});
      const pause = () => { previewVideo.pause(); previewVideo.currentTime = 0.5; };
      card.addEventListener('mouseenter', play);
      card.addEventListener('mouseleave', pause);
      card.addEventListener('focus', play);
      card.addEventListener('blur', pause);
    }

    // Fall back to a lower-res YouTube thumbnail if sddefault doesn't exist for this video
    if (item.media === 'youtube') {
      const img = card.querySelector('.yt-thumb');
      const id = getYouTubeId(item.src);
      img.addEventListener('error', () => { img.src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`; }, { once: true });
    }

    track.appendChild(card);
  });
  if (pendingMeta === 0) regroup();
  setTimeout(regroup, 3500);                      // don't wait forever on a slow video

  /* --- sizing: exactly 3 slots across the available width --- */
  function layoutShowcase() {
    const gap = parseFloat(getComputedStyle(showcase).getPropertyValue('--gap')) || 16;
    const slot = Math.floor((showcase.clientWidth - gap * (VISIBLE - 1)) / VISIBLE);
    showcase.style.setProperty('--slot', slot + 'px');
    updateCount();
  }
  function slotStep() {
    const first = track.firstElementChild;
    if (!first) return 1;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first.getBoundingClientRect().width + gap;
  }
  function updateCount() {
    const n = track.children.length;
    if (!n) { countEl.textContent = ''; return; }
    const first = Math.min(n - 1, Math.round(track.scrollLeft / slotStep()));
    const last = Math.min(n, first + VISIBLE);
    countEl.textContent = `${first + 1}–${last} of ${n}`;
  }
  // "rotating": at the end, Next jumps back to the start; at the start, Previous jumps to the end
  function page(dir) {
    const max = track.scrollWidth - track.clientWidth;
    const atEnd = track.scrollLeft >= max - 4;
    const atStart = track.scrollLeft <= 4;
    if (dir > 0 && atEnd) track.scrollTo({ left: 0, behavior: 'smooth' });
    else if (dir < 0 && atStart) track.scrollTo({ left: max, behavior: 'smooth' });
    else track.scrollBy({ left: dir * VISIBLE * slotStep(), behavior: 'smooth' });
  }
  prevBtn.addEventListener('click', () => page(-1));
  nextBtn.addEventListener('click', () => page(1));
  track.addEventListener('scroll', () => { window.requestAnimationFrame(updateCount); }, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(layoutShowcase).observe(showcase);
  window.addEventListener('resize', layoutShowcase);
  layoutShowcase();

  /* =====================================================================
     LIGHTBOX — media is only fetched when a card is opened
     ===================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lightboxVideo = document.getElementById('lightboxVideo');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxIframe = document.getElementById('lightboxIframe');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxMeta = document.getElementById('lightboxMeta');
  const lightboxFrame = document.querySelector('.lightbox-media-frame');

  // Surface real load failures for the lightbox video too (same diagnostic as the card preview)
  lightboxVideo.addEventListener('error', () => {
    console.warn(`[client-work] Lightbox video failed to load: ${lightboxVideo.src} — check the filename and case on the server.`);
  });

  function resetLightboxMedia() {
    lightboxVideo.hidden = true;
    lightboxVideo.pause();
    lightboxVideo.removeAttribute('src');
    lightboxImage.hidden = true;
    lightboxImage.removeAttribute('src');
    lightboxIframe.hidden = true;
    lightboxIframe.removeAttribute('src');
  }

  function openItem(item) {
    lightboxTitle.textContent = item.title;
    lightboxMeta.textContent = `${item.client} · ${TYPE_LABEL[item.type] || item.type}`;

    resetLightboxMedia();
    // open at the item's own shape (portrait stays portrait, landscape stays landscape)
    lightboxFrame.style.setProperty('--lb-ar', (item.ratio || DEFAULT_RATIO).toFixed(4));

    if (item.media === 'youtube') {
      lightboxIframe.hidden = false;
      lightboxIframe.title = item.title;
      lightboxIframe.src = getYouTubeEmbedUrl(item.src);
    } else if (item.media === 'video') {
      lightboxVideo.hidden = false;
      lightboxVideo.src = item.src;
      lightboxVideo.currentTime = 0;
      lightboxVideo.play().catch(() => {});
    } else {
      lightboxImage.hidden = false;
      lightboxImage.src = item.src;
    }

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    resetLightboxMedia();
    lightboxVideo.load();
    document.body.style.overflow = '';
  }

  track.addEventListener('click', (e) => {
    const card = e.target.closest('.vcard');
    if (!card) return;
    openItem(items[Number(card.dataset.index)]);
  });
  track.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.vcard');
    if (!card) return;
    e.preventDefault();
    openItem(items[Number(card.dataset.index)]);
  });

  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxBackdrop').addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
  });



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
