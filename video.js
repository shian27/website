// ==========================================================================
// VIOLET GRACE — Video page
// Every player sits in a box with the video's real aspect ratio (read from the file itself), and the
// expanded player opens at that same ratio. To force a shape, add  ratio: 9/16  to an item.
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Scroll reveal ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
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
     YOUR VIDEOS  — replace the placeholders below whenever you're ready.
       media: 'video'   -> an .mp4 file (src = full address)
              'youtube' -> a YouTube link (src = the watch / youtu.be link)
       title / cat      -> the two lines of text under the player
     Videos marked "PLACEHOLDER" are stand-ins using your existing files.
     ===================================================================== */
  const BASE = 'https://d2xzwkti23clo4.cloudfront.net/videos/';   // later: your own CloudFront address
  const BASE2 = 'https://djyptw0il8g53.cloudfront.net/Website/'

  // FEATURED: 4 projects (landscape by default)
  const FEATURED = [
    
    { title: 'Stigma Ends With Me',           cat: 'Documentary',                  media: 'youtube', src: 'https://www.youtube.com/watch?v=dGIsE19TICg&t=4s' }, 
    { title: 'What is Citizen Science',     cat: 'Interviews',            media: 'youtube', src: 'https://www.youtube.com/watch?v=3hSFUdKtcpQ&t=37s' },
    { title: '2nd International Conference on Forest Therapy - UBC',           cat: 'Conference',                  media: 'youtube', src: 'https://youtu.be/XHPO4dJtEaM' }, 
    
    { title: 'Advancing Comprehensive Sexuality Education - Ottawa',     cat: 'Conference',            media: 'youtube', src: 'https://www.youtube.com/watch?v=hzuE_k_lenQ' },
    { title: 'Workshop in Action',           cat: 'Performance Video',                  media: 'youtube', src: 'https://youtu.be/xsxEstL7C60' }, 
    { title: 'JAYU Poetry Slam Highlights',           cat: 'Event Highlights',                  media: 'youtube', src: 'https://youtu.be/fyG4WUG-ZXQ' }, 
    
    { title: 'How To Activity',                cat: 'Educational Social',                     media: 'youtube',   src: 'https://www.youtube.com/watch?v=L4UIccbI4HM' },
    { title: 'The Watch Avenue: Beyond Time - a short film',              cat: 'Product Film - Concept',           media: 'video', src: BASE2 + 'watch_small.mp4' },
    { title: 'Toronto Youth Poetry Slam',     cat: 'Event Highlights',            media: 'youtube', src: 'https://youtu.be/twhl9PNfvm0' },
    
    { title: 'Scion',           cat: 'Music Film',                  media: 'youtube', src: 'https://www.youtube.com/watch?v=q5TvFIaJNUw' }, 
    { title: 'Shatter',           cat: 'Performance Video',                  media: 'youtube', src: 'https://www.youtube.com/watch?v=tPTjn0QMPFU' }, 
    { title: 'Travel Vlog',           cat: 'Lifestyle',                  media: 'youtube', src: 'https://youtu.be/uW_S6QePdiY' }, 
    
  ];

  // SOCIAL: 4 vertical videos (9:16 by default)
  const SOCIAL = [
    
    { title: 'Fibroids',    cat: 'Social Video',        media: 'video', src: BASE2 + 'fibroids.mp4' },
    { title: 'EcoWisdom', cat: 'Event', media: 'video', src: BASE2 + 'ecowisdom_v1.mp4'},
    { title: 'The Watch Avenue: Beyond Time - a short film',   cat: 'Concept Film',            media: 'video', src: BASE2 + 'watch_v.mp4' },
    
    { title: 'Mello x Plushies',    cat: 'Social Ad - Concept',        media: 'video', src: BASE2 + 'mello_v2.mp4', ratio: 9 / 16 },
    { title: 'EcoSpark', cat: 'Social Video',          media: 'video', src: BASE2 + 'ecospark.mp4', ratio: 9 / 16 }, 
    { title: 'October', cat: 'Artist promo', media: 'video', src: BASE2 + 'oct_v2.mp4', ratio: 9 / 16 },
    
    { title: 'Nasty Beast',   cat: 'Artist promo',            media: 'video', src: BASE + 'Nasty-Beast-Dance.mp4', ratio: 9 / 16 },
    { title: 'Mello: Picture Day',    cat: 'Social Ad - Concept',        media: 'video', src: BASE2 + 'mello_v1.mp4', ratio: 9 / 16 },
    { title: 'Inkbox Temporary Tattoo Pen',    cat: 'Product UGC - Concept',        media: 'video', src: BASE2 + 'inkbox1.mp4' },
  ];

  const LANDSCAPE = 16 / 9, PORTRAIT = 9 / 16;

  function getYouTubeId(url) {
    if (url.includes('youtu.be/')) return url.split('youtu.be/')[1].split(/[?&]/)[0];
    if (url.includes('v=')) return url.split('v=')[1].split('&')[0];
    if (url.includes('embed/')) return url.split('embed/')[1].split(/[?&]/)[0];
    return '';
  }
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  /* ---------- Build the cards ---------- */
  const all = [];   // every item, so a card can find its data by index

  function build(list, grid, defaultRatio) {
    list.forEach((item) => {
      item.index = all.push(item) - 1;
      const forced = !!item.ratio;
      item.ratio = item.ratio || defaultRatio;

      const card = document.createElement('article');
      card.className = 'vcard reveal';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'Play ' + item.title);
      card.dataset.index = item.index;
      card.style.setProperty('--ar', item.ratio.toFixed(4));

      let media = '';
      if (item.media === 'youtube') {
        const id = getYouTubeId(item.src);
        media = `<img class="yt-thumb" src="https://img.youtube.com/vi/${id}/sddefault.jpg" alt="${esc(item.title)}" loading="lazy" decoding="async">
                 <div class="card-play" aria-hidden="true"></div>`;
      } else {
        media = `<video class="card-video-preview" muted loop playsinline preload="metadata" src="${item.src}#t=0.5"></video>
                 <div class="card-play" aria-hidden="true"></div>`;
      }
      card.innerHTML = `
        <div class="vcard-media">${media}</div>
        <div class="vcard-body">
          <span class="vcard-title">${esc(item.title)}</span>
          <span class="vcard-cat">${esc(item.cat)}</span>
        </div>`;

      if (item.media === 'video') {
        const v = card.querySelector('video');
        // real size -> real ratio (unless you forced one)
        v.addEventListener('loadedmetadata', () => {
          if (forced || !v.videoWidth || !v.videoHeight) return;
          item.ratio = v.videoWidth / v.videoHeight;
          card.style.setProperty('--ar', item.ratio.toFixed(4));
        }, { once: true });
        v.addEventListener('error', () => console.warn(`[video page] Video failed to load: ${item.src} — check the address and the capital letters.`), { once: true });
        const play = () => v.play().catch(() => {});
        const pause = () => { v.pause(); v.currentTime = 0.5; };
        card.addEventListener('mouseenter', play);
        card.addEventListener('mouseleave', pause);
        card.addEventListener('focus', play);
        card.addEventListener('blur', pause);
      } else {
        const img = card.querySelector('.yt-thumb');
        const id = getYouTubeId(item.src);
        img.addEventListener('error', () => { img.src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`; }, { once: true });
      }

      grid.appendChild(card);
      io.observe(card);
    });
  }
  build(FEATURED, document.getElementById('featuredGrid'), LANDSCAPE);
  build(SOCIAL, document.getElementById('socialGrid'), PORTRAIT);

  /* =====================================================================
     FILMMAKER REEL — one stand-alone player. To change the video, edit REEL below.
     ===================================================================== */
  const REEL = BASE + 'Director_Reel_2026.mp4';   // later: your final reel
  const REEL_POSTER = '';                          // optional: the address of a cover image (.jpg), or leave empty
  const reelVideo = document.getElementById('reelVideo');
  const reelFrame = document.getElementById('reelFrame');
  if (reelVideo && reelFrame) {
    if (REEL_POSTER) reelVideo.poster = REEL_POSTER;
    reelVideo.src = REEL + '#t=0.5';                // shows a frame from 0.5s as the cover until you press play
    reelVideo.addEventListener('loadedmetadata', () => {
      if (reelVideo.videoWidth && reelVideo.videoHeight) {
        reelFrame.style.setProperty('--ar', (reelVideo.videoWidth / reelVideo.videoHeight).toFixed(4));   // its own shape
      }
    }, { once: true });
    reelVideo.addEventListener('error', () => console.warn(`[video page] Reel failed to load: ${REEL} — check the address and the capital letters.`), { once: true });
  }

  /* =====================================================================
     EXPANDED PLAYER — media is only fetched when a card is opened
     ===================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lbVideo = document.getElementById('lightboxVideo');
  const lbIframe = document.getElementById('lightboxIframe');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbMeta = document.getElementById('lightboxMeta');
  const lbFrame = document.querySelector('.lightbox-media-frame');

  function resetMedia() {
    lbVideo.hidden = true; lbVideo.pause(); lbVideo.removeAttribute('src');
    lbIframe.hidden = true; lbIframe.removeAttribute('src');
  }
  function openItem(item) {
    lbTitle.textContent = item.title;
    lbMeta.textContent = item.cat;
    if (reelVideo) reelVideo.pause();
    resetMedia();
    lbFrame.style.setProperty('--lb-ar', item.ratio.toFixed(4));     // opens at the video's own shape
    if (item.media === 'youtube') {
      lbIframe.hidden = false;
      lbIframe.title = item.title;
      lbIframe.src = `https://www.youtube.com/embed/${getYouTubeId(item.src)}?autoplay=1&rel=0`;
    } else {
      lbVideo.hidden = false;
      lbVideo.src = item.src;
      lbVideo.currentTime = 0;
      lbVideo.play().catch(() => {});
    }
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    resetMedia();
    lbVideo.load();
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.vgrid').forEach(grid => {
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.vcard');
      if (card) openItem(all[Number(card.dataset.index)]);
    });
    grid.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('.vcard');
      if (!card) return;
      e.preventDefault();
      openItem(all[Number(card.dataset.index)]);
    });
  });
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxBackdrop').addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox(); });
});
