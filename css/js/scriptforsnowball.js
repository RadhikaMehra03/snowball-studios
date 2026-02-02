document.addEventListener('DOMContentLoaded', function () {
  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // close menu when nav item clicked
  const navCollapse = document.querySelector('.navbar-collapse');
  document.querySelectorAll('.navbar-nav .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      if (navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse) || new bootstrap.Collapse(navCollapse);
        bsCollapse.hide();
      }
    });
  });

  // Contact form; prevent reload 
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      //  user feedback — replace with real submition later
      const btn = contactForm.querySelector('button[type="submit"]') || contactForm.querySelector('button');
      if (btn) {
        const prev = btn.innerHTML;
        btn.innerHTML = 'Sent ✓';
        btn.disabled = true;
        setTimeout(() => {
          btn.innerHTML = prev;
          btn.disabled = false;
        }, 1500);
      }
    });
  }
});


// script.js
document.addEventListener('DOMContentLoaded', function () {
  // find all thumbnails
  const thumbs = document.querySelectorAll('.video-thumb');
  const videoModal = new bootstrap.Modal(document.getElementById('videoModal'));
  const iframe = document.getElementById('videoFrame');

  thumbs.forEach(t => {
    t.addEventListener('click', function (e) {
      // get vimeo id
      const vimeoId = this.getAttribute('data-vimeo');
      if (!vimeoId) return;

      // create vimeo
      const src = `https://player.vimeo.com/video/${vimeoId}?autoplay=1&muted=0`;
      iframe.setAttribute('src', src);

      videoModal.show();
    });
  });

  // clear iframe when modal hides to stop playback
  const modalEl = document.getElementById('videoModal');
  modalEl.addEventListener('hidden.bs.modal', function () {
    iframe.setAttribute('src', '');
  });

  // contact form handler to stop reload
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      alert('Thanks — message sent (placeholder).');
      contactForm.reset();
    });
  }
});



// art page.

// focus the first tab when page loads
document.addEventListener('DOMContentLoaded', function () {
  var t = document.querySelector('#exhibTabs button.active');
  if (t) t.setAttribute('aria-selected', 'true');
});


// Spaces page 
/*  Clicking a space box updates the detail panel (title, size, capacity, carousel images)
   
*/

document.addEventListener('DOMContentLoaded', function () {
  const data = {
    studio3: {
      title: 'Studio 3',
      desc: 'Small production & rehearsal space — ideal for low-key shoots and test shoots.',
      size: '2,200 sq ft',
      capacity: '35 people',
      rateHour: '$180/hr',
      rateDay: '$1,200/day',
      images: [
        'https://via.placeholder.com/900x560?text=Studio+3+-+1',
        'https://via.placeholder.com/900x560?text=Studio+3+-+2'
      ],
      equipment: ['White cyc wall (20 x 15)', 'Basic grip package', 'Client area']
    },
    studio4: {
      title: 'Studio 4',
      desc: 'State-of-the-art production studio with professional-grade equipment and flexible space for film, photo, and commercial shoots.',
      size: '5,800 sq ft',
      capacity: '120 people',
      rateHour: '$300/hr',
      rateDay: '$2,000/day',
      images: [
        'https://via.placeholder.com/900x560?text=Studio+4+-+1',
        'https://via.placeholder.com/900x560?text=Studio+4+-+2',
        'https://via.placeholder.com/900x560?text=Studio+4+-+3'
      ],
      equipment: ['White cyc wall (40 x 30)', 'Professional grip & electric', '4K cinema cameras']
    },
    studio5: {
      title: 'Studio 5',
      desc: 'Large event venue & cinema-stage, excellent for big shoots and live events.',
      size: '12,000 sq ft',
      capacity: '600 people',
      rateHour: '$700/hr',
      rateDay: '$5,000/day',
      images: [
        'https://via.placeholder.com/900x560?text=Studio+5+-+1',
        'https://via.placeholder.com/900x560?text=Studio+5+-+2'
      ],
      equipment: ['Full lighting grid', 'Loading dock access', 'Large client lounge']
    }
  };

  const cards = document.querySelectorAll('.space-card');
  const titleEl = document.getElementById('spaceTitle');
  const descEl = document.getElementById('spaceDesc');
  const sizeEl = document.getElementById('spaceSize');
  const capEl = document.getElementById('spaceCapacity');
  const equipEl = document.getElementById('spaceEquipment');
  const carouselInner = document.querySelector('#spaceCarousel .carousel-inner');

  function loadSpace(key) {
    const s = data[key];
    if (!s) return;
    // text
    titleEl.textContent = s.title;
    descEl.textContent = s.desc;
    sizeEl.textContent = s.size;
    capEl.textContent = s.capacity;

    //equipment
    equipEl.innerHTML = s.equipment.map(i => `<li>• ${i}</li>`).join('');

    // carousel slides
    carouselInner.innerHTML = s.images.map((src, idx) =>
      `<div class="carousel-item ${idx===0 ? 'active' : ''}">
         <img src="${src}" class="d-block w-100" alt="${s.title} ${idx+1}">
       </div>`
    ).join('');

    // re-init indicators (bootstrap handles changing slides)
    // (we don't programmatically touch indicators here — they remain but will not match slide count if changed)
    // simple safe approach: reload the whole carousel element's indicators as well if desired. -(taken online)
  }

  // click
  cards.forEach(card => {
    card.addEventListener('click', function () {
      cards.forEach(c => c.classList.remove('active'));
      this.classList.add('active');
      const key = this.getAttribute('data-space');
      loadSpace(key);
    });
  });

  // load default (studio4 active)
  loadSpace('studio4');
});


/* ==== contact page ==== */
document.addEventListener('DOMContentLoaded', function () {
  // contact form handler 
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('name').value.trim();
      var email = document.getElementById('email').value.trim();
      var message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        alert('Please fill in name, email and message.');
        return;
      }
      // demo — show success text
      var notice = document.getElementById('contactNotice');
      if (notice) {
        notice.style.display = 'block';
        notice.textContent = 'Thanks — your message was sent (demo).';
      }
      // reset form
      setTimeout(function () { contactForm.reset(); }, 1200);
    });
  }

  // find insta embed script

  if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === 'function') {
    window.instgrm.Embeds.process();
  }
});

// HERO video helper: small-screen fallback, poster logic, and safe autoplay handling
document.addEventListener('DOMContentLoaded', function () {
  const video = document.querySelector('.hero-video');
  if (!video) return;

  // If on small screens, don't autoplay heavy video: hide video and rely on poster
  function checkSmallScreenFallback() {
    const isSmall = window.innerWidth < 640; // adjust breakpoint if needed
    if (isSmall) {
      video.pause();
      video.style.display = 'none';
      // Ensure the section has a poster background if needed (set via HTML poster attr)
      return;
    } else {
      // attempt to play video (some browsers require user gesture)
      video.style.display = '';
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(()=> {
          // autoplay blocked — keep muted and let user click play later if you add controls
          video.muted = true;
        });
      }
    }
  }

  // initial check + on resize
  checkSmallScreenFallback();
  window.addEventListener('resize', checkSmallScreenFallback);

  // fallback: if video fails to load or is not supported, hide it and rely on poster
  video.addEventListener('error', function () {
    video.style.display = 'none';
  });
});

