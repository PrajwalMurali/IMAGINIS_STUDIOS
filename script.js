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
        './assets/work/outdoor-fashion-02.jpg',
        './assets/work/outdoor-fashion-03.jpg',
        './assets/work/outdoor-fashion-10.jpg',
        './assets/work/outdoor-fashion-12.jpg',
        './assets/work/puppy-portrait.jpg'
      ]
    },
    eventphoto: {
      title: 'Event Photography',
      images: [
        './assets/work/stage-dance-event.jpg',
        './assets/work/candid-pet-collage.jpg',
        './assets/work/candid-collar.jpg',
        './assets/work/candid-playtime.jpg'
      ]
    },
    commercialphoto: {
      title: 'Commercial Photography',
      images: [
        './assets/work/knights-tale-smoke.jpg',
        './assets/work/voyage-bottle.jpg',
        './assets/work/voyage-bottle-box.jpg',
        './assets/work/jewelry-set-flatlay.jpg',
        './assets/work/jewelry-necklace-01.jpg',
        './assets/work/jewelry-necklace-06.jpg',
        './assets/work/coca-cola-amber.jpg',
        './assets/work/coca-cola-red.jpg',
        './assets/work/earbuds-studio-1.jpg',
        './assets/work/earbuds-before-after.jpg',
        './assets/work/amul-product.jpg',
        './assets/work/earbuds-clean.jpg',
        './assets/work/food-tandoori-platter.jpg',
        './assets/work/food-cupcakes-flatlay.jpg',
        './assets/work/food-spices-flatlay.jpg',
        './assets/work/food-kheer-bowl.jpg',
        './assets/work/food-cake-slice-01.jpg',
        './assets/work/food-donuts-02.jpg'
      ]
    },
    fashionphoto: {
      title: 'Fashion Photography',
      images: [
        './assets/work/outdoor-fashion-07.jpg',
        './assets/work/outdoor-fashion-01.jpg',
        './assets/work/outdoor-fashion-13.jpg',
        './assets/work/outdoor-fashion-14.jpg',
        './assets/work/outdoor-fashion-08.jpg',
        './assets/work/outdoor-fashion-11.jpg',
        './assets/work/studio-fashion-portrait.jpg'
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
        './assets/work/coca-cola-red.jpg',
        './assets/work/knights-tale-smoke.jpg',
        './assets/work/voyage-bottle-box.jpg',
        './assets/work/coca-cola-amber.jpg',
        './assets/work/earbuds-studio-2.jpg',
        './assets/work/amul-product.jpg'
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

  function setDrawerOpen(isOpen, restoreFocus = true) {
    if (!mobileDrawer || !drawerBackdrop || !hamburgerBtn) return;
    mobileDrawer.classList.toggle('active', isOpen);
    drawerBackdrop.classList.toggle('active', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    drawerBackdrop.setAttribute('aria-hidden', String(!isOpen));
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('modal-open', isOpen);

    if (isOpen && drawerCloseBtn) {
      drawerCloseBtn.focus();
    } else if (!isOpen && restoreFocus) {
      hamburgerBtn.focus();
    }
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => setDrawerOpen(true));
  }
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', () => setDrawerOpen(false, true));
  }
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', () => setDrawerOpen(false, true));
  }
  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false, false));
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
     7. Gallery Category Filters, 3D Curved Showcase & Archive Toggle
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryGrid = document.getElementById('galleryGrid');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const galleryActions = document.getElementById('galleryActions');
  const toggleArchiveBtn = document.getElementById('toggleArchiveBtn');

  const curvedStage = document.getElementById('curvedStage');
  const curvedTrack = document.getElementById('curvedTrack');
  const curvedPrevBtn = document.getElementById('curvedPrevBtn');
  const curvedNextBtn = document.getElementById('curvedNextBtn');

  let activeFilter = 'all';
  let archiveExpanded = false;

  // 3D Curved Arc State
  let curvedCards = [];
  let curvedTarget = 0;
  let curvedCurrent = 0;
  let isDraggingCurved = false;
  let isHoveringCurved = false;
  let dragMoved = false;

  function getFilteredItemsForArc() {
    const all = Array.from(galleryItems);
    let list =
      activeFilter === 'all'
        ? all.filter((el) => el.dataset.archive !== 'true').slice(0, 10)
        : all.filter((el) => el.dataset.category === activeFilter);
    // Ensure at least 8 cards so the 360-degree ring always looks full
    if (list.length > 0 && list.length < 8) {
      const base = [...list];
      while (list.length < 8) {
        list = list.concat(base);
      }
      list = list.slice(0, 8);
    }
    return list;
  }

  function buildCurvedShowcase() {
    if (!curvedTrack) return;
    const sourceItems = getFilteredItemsForArc();
    curvedTrack.innerHTML = '';
    curvedCards = [];
    curvedTarget = 0;
    curvedCurrent = 0;

    sourceItems.forEach((srcEl, idx) => {
      const img = srcEl.querySelector('img');
      const cat = srcEl.querySelector('.gallery-cat')?.textContent || '';
      const title = srcEl.querySelector('h3')?.textContent || '';

      const card = document.createElement('div');
      card.className = 'curved-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Open ${title} in lightbox`);

      const cardImg = document.createElement('img');
      cardImg.src = img.src;
      cardImg.alt = img.alt;
      cardImg.loading = 'eager';

      const overlay = document.createElement('div');
      overlay.className = 'curved-card-overlay';
      overlay.innerHTML = `<span>${cat}</span><h3>${title}</h3>`;

      card.appendChild(cardImg);
      card.appendChild(overlay);

      const openFromArc = () => {
        if (dragMoved) return;
        const mapped = sourceItems.map((el) => {
          const elImg = el.querySelector('img');
          const elTitle = el.querySelector('h3')?.textContent || '';
          const elCat = el.querySelector('.gallery-cat')?.textContent || '';
          return {
            src: elImg.src,
            alt: elImg.alt,
            caption: elCat ? `${elTitle} · ${elCat}` : elTitle
          };
        });
        openLightbox('Selected Works', mapped, idx, card);
      };

      card.addEventListener('click', openFromArc);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openFromArc();
        }
      });

      curvedTrack.appendChild(card);
      curvedCards.push(card);
    });
  }

  function layoutCurvedShowcase() {
    const n = curvedCards.length;
    if (!n || !curvedTrack) return;

    const vw = window.innerWidth;
    const radius = vw <= 480 ? 235 : vw <= 768 ? 310 : 420;
    const angleStep = 360 / n;
    const ringRotation = -curvedCurrent * angleStep;

    curvedTrack.style.transform = `translateZ(-${Math.round(radius * 0.42)}px) rotateX(-9deg) rotateY(${ringRotation.toFixed(2)}deg)`;

    curvedCards.forEach((card, i) => {
      const cardAngle = i * angleStep;
      const relRad = ((cardAngle + ringRotation) * Math.PI) / 180;
      const depthFactor = Math.cos(relRad); // +1 at front, -1 at back

      const brightness = depthFactor >= 0 ? 0.85 + 0.15 * depthFactor : 0.42 + 0.2 * (1 + depthFactor);
      const opacity = depthFactor >= 0 ? 1 : 0.62 + 0.2 * (1 + depthFactor);

      card.style.transform = `rotateY(${cardAngle.toFixed(2)}deg) translateZ(${radius}px)`;
      card.style.opacity = opacity.toFixed(3);
      card.style.filter = `brightness(${brightness.toFixed(2)})`;
      card.style.pointerEvents = depthFactor > -0.2 ? 'auto' : 'none';
    });
  }

  function animateCurvedLoop() {
    if (!isDraggingCurved && !isHoveringCurved && !prefersReducedMotion && curvedCards.length > 1) {
      curvedTarget += 0.0032;
    }
    curvedCurrent += (curvedTarget - curvedCurrent) * 0.12;
    layoutCurvedShowcase();
    requestAnimationFrame(animateCurvedLoop);
  }

  if (curvedStage && curvedTrack) {
    let startX = 0;
    let startTarget = 0;

    curvedStage.addEventListener('pointerdown', (e) => {
      isDraggingCurved = true;
      dragMoved = false;
      startX = e.clientX;
      startTarget = curvedTarget;
      curvedStage.classList.add('is-dragging');
      curvedStage.setPointerCapture(e.pointerId);
    });

    curvedStage.addEventListener('pointermove', (e) => {
      if (!isDraggingCurved) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) dragMoved = true;
      curvedTarget = startTarget - dx / 180;
    });

    const endDrag = (e) => {
      if (!isDraggingCurved) return;
      isDraggingCurved = false;
      curvedStage.classList.remove('is-dragging');
      if (curvedStage.hasPointerCapture(e.pointerId)) {
        curvedStage.releasePointerCapture(e.pointerId);
      }
      setTimeout(() => {
        dragMoved = false;
      }, 60);
    };

    curvedStage.addEventListener('pointerup', endDrag);
    curvedStage.addEventListener('pointercancel', endDrag);
    curvedStage.addEventListener('mouseenter', () => {
      isHoveringCurved = true;
    });
    curvedStage.addEventListener('mouseleave', () => {
      isHoveringCurved = false;
    });

    curvedPrevBtn?.addEventListener('click', () => {
      curvedTarget -= 1;
    });
    curvedNextBtn?.addEventListener('click', () => {
      curvedTarget += 1;
    });

    buildCurvedShowcase();
    requestAnimationFrame(animateCurvedLoop);
  }

  function applyGalleryVisibility() {
    if (galleryGrid) {
      galleryGrid.classList.toggle('is-hidden', !archiveExpanded);
    }
    galleryItems.forEach((item) => {
      const matchesCategory = activeFilter === 'all' || item.dataset.category === activeFilter;
      item.classList.toggle('is-hidden', !matchesCategory);
    });
    if (galleryActions) {
      galleryActions.classList.toggle('is-hidden', activeFilter !== 'all');
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      buildCurvedShowcase();
      applyGalleryVisibility();
    });
  });

  if (toggleArchiveBtn) {
    const totalCount = galleryItems.length;
    toggleArchiveBtn.querySelector('span').textContent = `View Full Archive (${totalCount} Works)`;

    toggleArchiveBtn.addEventListener('click', () => {
      archiveExpanded = !archiveExpanded;
      toggleArchiveBtn.setAttribute('aria-expanded', String(archiveExpanded));
      toggleArchiveBtn.querySelector('span').textContent = archiveExpanded
        ? 'Hide Full Archive'
        : `View Full Archive (${totalCount} Works)`;
      applyGalleryVisibility();
    });
  }

  applyGalleryVisibility();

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

    // Touch swipe navigation on mobile
    let touchStartX = 0;
    lightboxModal.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    lightboxModal.addEventListener(
      'touchend',
      (e) => {
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 45) {
          stepLightbox(deltaX < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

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

      const WHATSAPP_NUMBER = '918296129560';
      const bookingText = [
        'New Shoot Inquiry — IMAGINIS STUDIOS',
        `Name: ${nameVal}`,
        `Email: ${emailVal}`,
        `Phone: ${phoneVal || 'Not provided'}`,
        `Service: ${serviceVal}`,
        `Details: ${messageVal}`
      ].join('\n');

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(bookingText)}`;
      const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (!opened) {
        window.location.href = whatsappUrl;
      }

      showToast(`Opening WhatsApp to send your ${serviceVal} inquiry!`);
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
