/* ==========================================================================
   AYZAL PAINTS - Asian Paints Wholesale & Retail (Kaliakkavilai)
   Interactive JavaScript & GSAP Animation System
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Check reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Initialize Modules
  initNavbarScroll();
  initMobileNavGSAP(prefersReducedMotion);
  if (!prefersReducedMotion) {
    initGSAPAnimations();
  }
  initProductSlider();
  initInspirationSlider();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. Navbar Scroll Elevation & Hide/Show Effect
   -------------------------------------------------------------------------- */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar-header');
  if (!navbar) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 50) {
      navbar.style.boxShadow = '0 10px 30px rgba(18, 53, 91, 0.15)';
      navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
    } else {
      navbar.style.boxShadow = 'var(--shadow-sm)';
      navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    }

    lastScroll = currentScroll;
  });
}

/* --------------------------------------------------------------------------
   2. GSAP Animated Mobile Navigation Drawer & Accessibility
   -------------------------------------------------------------------------- */
function initMobileNavGSAP(prefersReducedMotion) {
  const toggleBtn = document.getElementById('mobileToggleBtn');
  const closeBtn = document.getElementById('mobileCloseBtn');
  const backdrop = document.getElementById('mobileBackdrop');
  const drawer = document.getElementById('mobileNavDrawer');
  const menuItems = document.querySelectorAll('.mobile-menu-item');
  const navLinks = document.querySelectorAll('.mobile-nav-links a');

  if (!toggleBtn || !drawer || !backdrop) return;

  let menuTimeline;

  if (typeof gsap !== 'undefined' && !prefersReducedMotion) {
    // GSAP Timeline for Menu Open/Close
    menuTimeline = gsap.timeline({ paused: true, reversed: true });

    menuTimeline
      .to(backdrop, {
        duration: 0.3,
        autoAlpha: 1,
        ease: 'power2.out'
      })
      .to(drawer, {
        duration: 0.4,
        x: '0%',
        ease: 'power3.out'
      }, '-=0.2')
      .from(menuItems, {
        duration: 0.35,
        opacity: 0,
        x: 30,
        stagger: 0.05,
        ease: 'power2.out'
      }, '-=0.2');
  }

  function openMenu() {
    toggleBtn.classList.add('is-active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    drawer.classList.add('open');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (menuTimeline) {
      menuTimeline.play();
    } else {
      drawer.style.transform = 'translateX(0%)';
      backdrop.style.opacity = '1';
      backdrop.style.visibility = 'visible';
    }

    // Set focus to close button for keyboard A11y
    if (closeBtn) closeBtn.focus();
  }

  function closeMenu() {
    toggleBtn.classList.remove('is-active');
    toggleBtn.setAttribute('aria-expanded', 'false');

    if (menuTimeline) {
      menuTimeline.reverse().then(() => {
        drawer.classList.remove('open');
        backdrop.classList.remove('active');
        document.body.style.overflow = 'auto';
      });
    } else {
      drawer.style.transform = 'translateX(100%)';
      backdrop.style.opacity = '0';
      backdrop.style.visibility = 'hidden';
      drawer.classList.remove('open');
      backdrop.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  }

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  backdrop.addEventListener('click', closeMenu);

  // Close on menu link click
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape Key Press (A11y)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   3. GSAP Entrance & ScrollTrigger Animations
   -------------------------------------------------------------------------- */
function initGSAPAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // A. Page Load Timeline (Header & Hero)
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    .from('.navbar-header', {
      duration: 0.8,
      y: -60,
      opacity: 0
    })
    .from('.gsap-hero-badge', {
      duration: 0.6,
      opacity: 0,
      y: 30
    }, '-=0.4')
    .from('.gsap-hero-title', {
      duration: 0.8,
      opacity: 0,
      y: 40
    }, '-=0.4')
    .from('.gsap-hero-subheading', {
      duration: 0.6,
      opacity: 0,
      y: 25
    }, '-=0.5')
    .from('.gsap-hero-actions .btn', {
      duration: 0.6,
      opacity: 0,
      y: 20,
      stagger: 0.12
    }, '-=0.4')
    .from('.gsap-hero-trust .trust-item', {
      duration: 0.5,
      opacity: 0,
      stagger: 0.1
    }, '-=0.3')
    .from('.gsap-hero-image', {
      duration: 1,
      scale: 0.94,
      opacity: 0,
      ease: 'power2.out'
    }, '-=0.8');

  // B. Scroll Reveals with clearProps failsafe
  const revealConfigs = [
    { target: '.gsap-reveal-highlight', trigger: '.highlights-section' },
    { target: '.gsap-reveal-about-img', trigger: '#about' },
    { target: '.gsap-reveal-about-text', trigger: '#about' },
    { target: '.gsap-reveal-cat', trigger: '#categories' },
    { target: '.gsap-reveal-product', trigger: '#showcase' },
    { target: '.gsap-reveal-service', trigger: '#services' },
    { target: '.gsap-reveal-why', trigger: '.why-choose-section' },
    { target: '.gsap-reveal-cust', trigger: '#customers' },
    { target: '.gsap-reveal-cta', trigger: '.cta-banner' },
    { target: '.gsap-reveal-location', trigger: '#contact' },
    { target: '.gsap-reveal-form', trigger: '#contact' },
    { target: '.gsap-reveal-inspiration-header', trigger: '#inspiration' },
    { target: '.gsap-reveal-inspiration-cards', trigger: '#inspiration' }
  ];

  revealConfigs.forEach(cfg => {
    const elems = document.querySelectorAll(cfg.target);
    if (!elems.length) return;

    gsap.fromTo(cfg.target,
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: cfg.trigger,
          start: 'top 95%',
          toggleActions: 'play none none none'
        }
      }
    );
  });
}



/* --------------------------------------------------------------------------
   6. Asian Paints Product Showcase - Responsive Carousel Slider
   -------------------------------------------------------------------------- */
function initProductSlider() {
  const container = document.getElementById('productSlider');
  const track = document.getElementById('sliderTrack');
  const slides = Array.from(document.querySelectorAll('.slider-slide'));
  const prevBtn = document.getElementById('sliderPrevBtn');
  const nextBtn = document.getElementById('sliderNextBtn');
  const pagination = document.getElementById('sliderPagination');

  if (!container || !track || !slides.length) return;

  let currentIndex = 0;
  let slidesPerView = 4;
  let spaceBetween = 24;
  let isDragging = false;
  let startPos = 0;
  let currentTranslate = 0;
  let prevTranslate = 0;
  let animationID = 0;

  function updateBreakpoints() {
    const width = window.innerWidth;
    if (width >= 1200) {
      slidesPerView = 4;
      spaceBetween = 24;
    } else if (width >= 768) {
      slidesPerView = 3;
      spaceBetween = 20;
    } else {
      slidesPerView = 1;
      spaceBetween = 16;
    }
  }

  function getMaxIndex() {
    return Math.max(0, slides.length - slidesPerView);
  }

  function renderPagination() {
    if (!pagination) return;
    pagination.innerHTML = '';

    const totalPages = getMaxIndex() + 1;
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement('button');
      dot.className = `slider-dot ${i === currentIndex ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Go to slide ${i + 1} of ${totalPages}`);
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
      
      dot.addEventListener('click', () => {
        goToSlide(i);
      });
      pagination.appendChild(dot);
    }
  }

  function updatePagination() {
    if (!pagination) return;
    const dots = pagination.querySelectorAll('.slider-dot');
    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.classList.add('active');
        dot.setAttribute('aria-selected', 'true');
      } else {
        dot.classList.remove('active');
        dot.setAttribute('aria-selected', 'false');
      }
    });
  }

  function getSlideStep() {
    if (!slides[0]) return 0;
    const slideWidth = slides[0].getBoundingClientRect().width;
    return slideWidth + spaceBetween;
  }

  function setSliderPosition() {
    track.style.transform = `translate3d(${currentTranslate}px, 0px, 0px)`;
  }

  function goToSlide(index) {
    const maxIdx = getMaxIndex();
    
    // Handle infinite loop logic
    if (index > maxIdx) {
      currentIndex = 0;
    } else if (index < 0) {
      currentIndex = maxIdx;
    } else {
      currentIndex = index;
    }

    const step = getSlideStep();
    currentTranslate = -currentIndex * step;
    prevTranslate = currentTranslate;
    setSliderPosition();
    updatePagination();
    updateA11y();
  }

  function updateA11y() {
    slides.forEach((slide, idx) => {
      const isVisible = idx >= currentIndex && idx < currentIndex + slidesPerView;
      slide.setAttribute('aria-hidden', isVisible ? 'false' : 'true');
      const focusableElements = slide.querySelectorAll('a, button');
      focusableElements.forEach(el => {
        if (isVisible) {
          el.removeAttribute('tabindex');
        } else {
          el.setAttribute('tabindex', '-1');
        }
      });
    });
  }

  // Button Listeners
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
    });
  }

  // Keyboard Navigation
  container.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(currentIndex - 1);
    }
  });

  // Drag / Touch Event Handlers
  function touchStart(index) {
    return function(event) {
      isDragging = true;
      startPos = getPositionX(event);
      track.classList.add('is-dragging');
      animationID = requestAnimationFrame(animation);
    }
  }

  function touchMove(event) {
    if (!isDragging) return;
    const currentPosition = getPositionX(event);
    const diff = currentPosition - startPos;
    currentTranslate = prevTranslate + diff;
  }

  function touchEnd() {
    if (!isDragging) return;
    isDragging = false;
    cancelAnimationFrame(animationID);
    track.classList.remove('is-dragging');

    const movedBy = currentTranslate - prevTranslate;

    // Threshold for slide change
    if (movedBy < -50) {
      goToSlide(currentIndex + 1);
    } else if (movedBy > 50) {
      goToSlide(currentIndex - 1);
    } else {
      goToSlide(currentIndex);
    }
  }

  function getPositionX(event) {
    return event.type.includes('touch') ? event.touches[0].clientX : event.clientX;
  }

  function animation() {
    setSliderPosition();
    if (isDragging) requestAnimationFrame(animation);
  }

  // Touch & Mouse Events
  container.addEventListener('touchstart', touchStart(currentIndex), { passive: true });
  container.addEventListener('touchend', touchEnd);
  container.addEventListener('touchmove', touchMove, { passive: true });

  container.addEventListener('mousedown', touchStart(currentIndex));
  container.addEventListener('mouseup', touchEnd);
  container.addEventListener('mouseleave', touchEnd);
  container.addEventListener('mousemove', touchMove);

  // Prevent link click when dragging
  slides.forEach(slide => {
    slide.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', (e) => {
        if (Math.abs(currentTranslate - prevTranslate) > 10) {
          e.preventDefault();
        }
      });
    });
  });

  // Resize Listener
  function handleResize() {
    updateBreakpoints();
    if (currentIndex > getMaxIndex()) {
      currentIndex = getMaxIndex();
    }
    renderPagination();
    goToSlide(currentIndex);
  }

  window.addEventListener('resize', handleResize);

  // Initial Setup
  updateBreakpoints();
  renderPagination();
  goToSlide(0);
}

/* --------------------------------------------------------------------------
   7. Contact Form Handler
   -------------------------------------------------------------------------- */
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const req = document.getElementById('custReq').value;
    const msg = document.getElementById('custMsg').value.trim();

    if (!name || !phone) {
      alert('Please enter your Name and Phone Number.');
      return;
    }

    const waText = encodeURIComponent(
      `Hello AYZAL PAINTS!\n` +
      `New Website Enquiry:\n` +
      `• Name: ${name}\n` +
      `• Phone: ${phone}\n` +
      `• Requirement: ${req}\n` +
      `• Message: ${msg || 'None'}`
    );

    window.open(`https://wa.me/919600202863?text=${waText}`, '_blank');
    alert(`Thank you, ${name}! Redirecting your enquiry directly to AYZAL PAINTS on WhatsApp for immediate response.`);
    contactForm.reset();
  });
}

/* --------------------------------------------------------------------------
   8. Inspiring Ideas For You - Responsive Carousel Slider
   -------------------------------------------------------------------------- */
function initInspirationSlider() {
  const container = document.getElementById('inspirationSlider');
  const track = document.getElementById('inspirationTrack');
  const slides = Array.from(document.querySelectorAll('.inspiration-slide'));
  const prevBtn = document.getElementById('inspirationPrevBtn');
  const nextBtn = document.getElementById('inspirationNextBtn');
  const pagination = document.getElementById('inspirationPagination');

  if (!container || !track || !slides.length) return;

  let currentIndex = 0;
  let slidesPerView = 4;
  let spaceBetween = 24;
  let isDragging = false;
  let startPos = 0;
  let currentTranslate = 0;
  let prevTranslate = 0;
  let animationID = 0;

  function updateBreakpoints() {
    const width = window.innerWidth;
    if (width >= 1200) {
      slidesPerView = 4;
      spaceBetween = 24;
    } else if (width >= 768) {
      slidesPerView = 3;
      spaceBetween = 20;
    } else {
      slidesPerView = 1;
      spaceBetween = 16;
    }
  }

  function getMaxIndex() {
    return Math.max(0, slides.length - slidesPerView);
  }

  function renderPagination() {
    if (!pagination) return;
    pagination.innerHTML = '';

    const totalPages = getMaxIndex() + 1;
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement('button');
      dot.className = `slider-dot ${i === currentIndex ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Go to idea slide ${i + 1} of ${totalPages}`);
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
      
      dot.addEventListener('click', () => {
        goToSlide(i);
      });
      pagination.appendChild(dot);
    }
  }

  function updatePagination() {
    if (!pagination) return;
    const dots = pagination.querySelectorAll('.slider-dot');
    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.classList.add('active');
        dot.setAttribute('aria-selected', 'true');
      } else {
        dot.classList.remove('active');
        dot.setAttribute('aria-selected', 'false');
      }
    });
  }

  function getSlideStep() {
    if (!slides[0]) return 0;
    const slideWidth = slides[0].getBoundingClientRect().width;
    return slideWidth + spaceBetween;
  }

  function setSliderPosition() {
    track.style.transform = `translate3d(${currentTranslate}px, 0px, 0px)`;
  }

  function goToSlide(index) {
    const maxIdx = getMaxIndex();
    
    // Handle infinite loop logic
    if (index > maxIdx) {
      currentIndex = 0;
    } else if (index < 0) {
      currentIndex = maxIdx;
    } else {
      currentIndex = index;
    }

    const step = getSlideStep();
    currentTranslate = -currentIndex * step;
    prevTranslate = currentTranslate;
    setSliderPosition();
    updatePagination();
    updateA11y();
  }

  function updateA11y() {
    slides.forEach((slide, idx) => {
      const isVisible = idx >= currentIndex && idx < currentIndex + slidesPerView;
      slide.setAttribute('aria-hidden', isVisible ? 'false' : 'true');
      const focusableElements = slide.querySelectorAll('a, button');
      focusableElements.forEach(el => {
        if (isVisible) {
          el.removeAttribute('tabindex');
        } else {
          el.setAttribute('tabindex', '-1');
        }
      });
    });
  }

  // Button Listeners
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
    });
  }

  // Keyboard Navigation
  container.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(currentIndex - 1);
    }
  });

  // Drag / Touch Event Handlers
  function touchStart(index) {
    return function(event) {
      isDragging = true;
      startPos = getPositionX(event);
      track.classList.add('is-dragging');
      animationID = requestAnimationFrame(animation);
    }
  }

  function touchMove(event) {
    if (!isDragging) return;
    const currentPosition = getPositionX(event);
    const diff = currentPosition - startPos;
    currentTranslate = prevTranslate + diff;
  }

  function touchEnd() {
    if (!isDragging) return;
    isDragging = false;
    cancelAnimationFrame(animationID);
    track.classList.remove('is-dragging');

    const movedBy = currentTranslate - prevTranslate;

    if (movedBy < -50) {
      goToSlide(currentIndex + 1);
    } else if (movedBy > 50) {
      goToSlide(currentIndex - 1);
    } else {
      goToSlide(currentIndex);
    }
  }

  function getPositionX(event) {
    return event.type.includes('touch') ? event.touches[0].clientX : event.clientX;
  }

  function animation() {
    setSliderPosition();
    if (isDragging) requestAnimationFrame(animation);
  }

  // Touch & Mouse Events
  container.addEventListener('touchstart', touchStart(currentIndex), { passive: true });
  container.addEventListener('touchend', touchEnd);
  container.addEventListener('touchmove', touchMove, { passive: true });

  container.addEventListener('mousedown', touchStart(currentIndex));
  container.addEventListener('mouseup', touchEnd);
  container.addEventListener('mouseleave', touchEnd);
  container.addEventListener('mousemove', touchMove);

  // Prevent link click when dragging
  slides.forEach(slide => {
    slide.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', (e) => {
        if (Math.abs(currentTranslate - prevTranslate) > 10) {
          e.preventDefault();
        }
      });
    });
  });

  // Resize Listener
  function handleResize() {
    updateBreakpoints();
    if (currentIndex > getMaxIndex()) {
      currentIndex = getMaxIndex();
    }
    renderPagination();
    goToSlide(currentIndex);
  }

  window.addEventListener('resize', handleResize);

  // Initial Setup
  updateBreakpoints();
  renderPagination();
  goToSlide(0);
}
