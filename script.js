/* ==========================================================================
   IMAGINIS STUDIOS — Interactive Behaviour
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Service Gallery Data (preserved & upgraded for full-screen lightbox)
     ------------------------------------------------------------------------ */
  const servicesData = {
    portrait: {
      title: 'Portrait Photography',
      images: [
        'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/812971/pexels-photo-812971.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800'
      ]
    },
    eventphoto: {
      title: 'Event Photography',
      images: [
        'https://images.pexels.com/photos/196667/pexels-photo-196667.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/21014/pexels-photo.jpg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/345119/pexels-photo-345119.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/755009/pexels-photo-755009.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800'
      ]
    },
    commercialphoto: {
      title: 'Commercial Photography',
      images: [
        'https://images.pexels.com/photos/298842/pexels-photo-298842.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/373678/pexels-photo-373678.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/1092671/pexels-photo-1092671.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/97059/pexels-photo-97059.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/1022929/pexels-photo-1022929.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800'
      ]
    },
    fashionphoto: {
      title: 'Fashion Photography',
      images: [
        'https://images.pexels.com/photos/1081686/pexels-photo-1081686.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/632192/pexels-photo-632192.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/1031239/pexels-photo-1031239.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/374885/pexels-photo-374885.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/459654/pexels-photo-459654.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800'
      ]
    },
    eventvideo: {
      title: 'Event Filming',
      images: [
        'https://images.pexels.com/photos/60597/pexels-photo-60597.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/528052/pexels-photo-528052.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/965421/pexels-photo-965421.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/260689/pexels-photo-260689.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/267431/pexels-photo-267431.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800'
      ]
    },
    documentaryvideo: {
      title: 'Documentary Videos',
      images: [
        'https://images.pexels.com/photos/3225517/pexels-photo-3225517.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/3952238/pexels-photo-3952238.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/1449797/pexels-photo-1449797.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/3561136/pexels-photo-3561136.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/266211/pexels-photo-266211.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800'
      ]
    },
    commercialvideo: {
      title: 'Commercial Advertisements',
      images: [
        'https://images.pexels.com/photos/57690/videographer-person-video-camera-57690.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/1591060/pexels-photo-1591060.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/1926397/pexels-photo-1926397.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/1541179/pexels-photo-1541179.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/3671357/pexels-photo-3671357.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800'
      ]
    },
    dronevideo: {
      title: 'Drone Videography',
      images: [
        'https://images.pexels.com/photos/356004/pexels-photo-356004.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/747964/pexels-photo-747964.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/518244/pexels-photo-518244.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/135887/pexels-photo-135887.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/459111/pexels-photo-459111.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800'
      ]
    },
    highlightvideo: {
      title: 'Highlight Videos',
      images: [
        'https://images.pexels.com/photos/7131499/pexels-photo-7131499.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/1489201/pexels-photo-1489201.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/3860247/pexels-photo-3860247.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/5369042/pexels-photo-5369042.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800',
        'https://images.pexels.com/photos/5468192/pexels-photo-5468192.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800'
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. Header Scroll State & Scroll Progress Bar
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');

  function updateScrollUI() {
    const scrollY = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollY > 30);
    }
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     3. Active Nav Link Highlighting
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll('.nav-link');
  const observedSections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     4. Mobile Slide-in Drawer
     ------------------------------------------------------------------------ */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !drawerBackdrop || !hamburgerBtn) return;
    mobileDrawer.classList.toggle('active', isOpen);
    drawerBackdrop.classList.toggle('active', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    drawerBackdrop.setAttribute('aria-hidden', String(!isOpen));
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('modal-open', isOpen);

    if (isOpen && drawerCloseBtn) {
      drawerCloseBtn.focus();
    } else if (!isOpen) {
      hamburgerBtn.focus();
    }
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => setDrawerOpen(true));
  }
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', () => setDrawerOpen(false));
  }
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));
  }
  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  /* ------------------------------------------------------------------------
     5. Scroll-Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.dataset.delay || 0);
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. Animated Stat Counters
     ------------------------------------------------------------------------ */
  const statNumbers = document.querySelectorAll('.stat-number');

  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }
    const duration = 1300;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }

  if (statNumbers.length && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    statNumbers.forEach((num) => statsObserver.observe(num));
  }

  /* ------------------------------------------------------------------------
     7. Gallery Category Filters
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      galleryItems.forEach((item) => {
        const matches = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !matches);
      });
    });
  });

  /* ------------------------------------------------------------------------
     8. Full-Screen Lightbox / Modal Gallery (Services + Gallery)
     ------------------------------------------------------------------------ */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxMainImg = document.getElementById('lightboxMainImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxThumbs = document.getElementById('lightboxThumbs');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
  const lightboxNextBtn = document.getElementById('lightboxNextBtn');

  let lightboxItems = [];
  let lightboxIndex = 0;
  let lastFocusedTrigger = null;

  function renderLightboxSlide() {
    if (!lightboxItems.length) return;
    const current = lightboxItems[lightboxIndex];
    lightboxMainImg.src = current.src;
    lightboxMainImg.alt = current.alt;
    lightboxCaption.textContent = current.caption || '';
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;

    const thumbButtons = lightboxThumbs.querySelectorAll('.lightbox-thumb');
    thumbButtons.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === lightboxIndex);
    });
  }

  function openLightbox(title, items, startIndex = 0, triggerEl = null) {
    if (!items.length || !lightboxModal) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    lightboxItems = items;
    lightboxIndex = startIndex;
    lightboxTitle.textContent = title;

    lightboxThumbs.innerHTML = '';
    items.forEach((item, idx) => {
      const thumbBtn = document.createElement('button');
      thumbBtn.type = 'button';
      thumbBtn.className = 'lightbox-thumb';
      thumbBtn.setAttribute('aria-label', `View image ${idx + 1}`);
      const thumbImg = document.createElement('img');
      thumbImg.src = item.src;
      thumbImg.alt = '';
      thumbBtn.appendChild(thumbImg);
      thumbBtn.addEventListener('click', () => {
        lightboxIndex = idx;
        renderLightboxSlide();
      });
      lightboxThumbs.appendChild(thumbBtn);
    });

    renderLightboxSlide();
    lightboxModal.classList.add('active');
    lightboxModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightboxModal || !lightboxModal.classList.contains('active')) return;
    lightboxModal.classList.remove('active');
    lightboxModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function stepLightbox(delta) {
    if (!lightboxItems.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    renderLightboxSlide();
  }

  // Service Cards -> Lightbox
  document.querySelectorAll('.service-card').forEach((card) => {
    const activate = () => {
      const key = card.dataset.service;
      const data = servicesData[key];
      if (!data) return;
      const items = data.images.map((src, idx) => ({
        src,
        alt: `${data.title} sample ${idx + 1}`,
        caption: `${data.title} — Frame ${idx + 1}`
      }));
      openLightbox(data.title, items, 0, card);
    };

    card.addEventListener('click', activate);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  // Gallery Items -> Lightbox (cycles through currently visible filtered items)
  galleryItems.forEach((item) => {
    const activate = () => {
      const visibleItems = Array.from(galleryItems).filter((el) => !el.classList.contains('is-hidden'));
      const startIndex = Math.max(0, visibleItems.indexOf(item));
      const mapped = visibleItems.map((el) => {
        const img = el.querySelector('img');
        const title = el.querySelector('h3')?.textContent || '';
        const cat = el.querySelector('.gallery-cat')?.textContent || '';
        return {
          src: img.src,
          alt: img.alt,
          caption: cat ? `${title} · ${cat}` : title
        };
      });
      openLightbox('Selected Works', mapped, startIndex, item);
    };

    item.addEventListener('click', activate);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', () => stepLightbox(1));

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });

    // Focus trap inside lightbox
    lightboxModal.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const focusable = lightboxModal.querySelectorAll(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightboxModal?.classList.contains('active')) {
        closeLightbox();
      } else if (mobileDrawer?.classList.contains('active')) {
        setDrawerOpen(false);
      }
    } else if (lightboxModal?.classList.contains('active')) {
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    }
  });

  /* ------------------------------------------------------------------------
     9. Contact Form Inline Validation & Toast
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const toastEl = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMessage');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 4500);
  }

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    errorEl.textContent = message;
    inputEl.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  if (contactForm) {
    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');
    const phoneInput = document.getElementById('phoneInput');
    const serviceSelect = document.getElementById('serviceSelect');
    const messageInput = document.getElementById('messageInput');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const phoneError = document.getElementById('phoneError');
    const serviceError = document.getElementById('serviceError');
    const messageError = document.getElementById('messageError');

    [
      [nameInput, nameError],
      [emailInput, emailError],
      [phoneInput, phoneError],
      [serviceSelect, serviceError],
      [messageInput, messageError]
    ].forEach(([input, err]) => {
      input?.addEventListener('input', () => setFieldError(input, err, ''));
      input?.addEventListener('change', () => setFieldError(input, err, ''));
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;
      let firstInvalid = null;

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const phoneVal = phoneInput.value.trim();
      const serviceVal = serviceSelect.value;
      const messageVal = messageInput.value.trim();

      if (!nameVal) {
        setFieldError(nameInput, nameError, 'Please enter your name.');
        isValid = false;
        firstInvalid = firstInvalid || nameInput;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal || !emailRegex.test(emailVal)) {
        setFieldError(emailInput, emailError, 'Please enter a valid email address.');
        isValid = false;
        firstInvalid = firstInvalid || emailInput;
      }

      if (phoneVal && !/^[+\d\s()-]{7,20}$/.test(phoneVal)) {
        setFieldError(phoneInput, phoneError, 'Please enter a valid phone number.');
        isValid = false;
        firstInvalid = firstInvalid || phoneInput;
      }

      if (!serviceVal) {
        setFieldError(serviceSelect, serviceError, 'Please choose a service.');
        isValid = false;
        firstInvalid = firstInvalid || serviceSelect;
      }

      if (messageVal.length < 10) {
        setFieldError(messageInput, messageError, 'Please share a few details (at least 10 characters).');
        isValid = false;
        firstInvalid = firstInvalid || messageInput;
      }

      if (!isValid) {
        firstInvalid?.focus();
        return;
      }

      showToast(`Thank you, ${nameVal}! Your inquiry for ${serviceVal} has been received.`);
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     10. Back to Top, Copyright Year & Subtle Cursor Glow
     ------------------------------------------------------------------------ */
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  const yearEl = document.getElementById('copyrightYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow && !prefersReducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener(
      'mousemove',
      (e) => {
        cursorGlow.style.opacity = '1';
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
      },
      { passive: true }
    );
    document.addEventListener('mouseleave', () => {
      cursorGlow.style.opacity = '0';
    });
  }
})();
