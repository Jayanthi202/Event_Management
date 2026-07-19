/* ==========================================================================
   ROYAL KONDATTAM — main.js
   ========================================================================== */

/* ---------- Global broken-image fallback (fixes missing/404 photos) ---------- */
document.addEventListener('error', function (e) {
  const el = e.target;
  if (el && el.tagName === 'IMG' && !el.dataset.fallbackApplied && !el.src.includes('placeholder.svg')) {
    el.dataset.fallbackApplied = '1';
    el.src = 'assets/images/placeholder.svg';
    el.style.objectFit = 'cover';
  }
}, true);

$(function () {

  /* ---------- Preloader ---------- */
  $(window).on('load', function () {
    setTimeout(function () { $('#preloader').addClass('hide'); }, 500);
  });
  // safety fallback in case 'load' is delayed
  setTimeout(function () { $('#preloader').addClass('hide'); }, 3000);

  /* ---------- Navbar scroll state ---------- */
  function handleNavScroll() {
    if ($(window).scrollTop() > 60) {
      $('.navbar-royal').addClass('scrolled');
    } else {
      $('.navbar-royal').removeClass('scrolled');
    }
  }
  handleNavScroll();
  $(window).on('scroll', handleNavScroll);

  /* ---------- Back to top ---------- */
  $(window).on('scroll', function () {
    if ($(window).scrollTop() > 500) $('.back-to-top').addClass('show');
    else $('.back-to-top').removeClass('show');
  });
  $('.back-to-top').on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, 700);
  });

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Animated counters ---------- */
  function animateCounter($el) {
    const target = parseFloat($el.data('count'));
    const suffix = $el.data('suffix') || '';
    const decimals = target % 1 !== 0 ? 1 : 0;
    let start = 0;
    const duration = 1800;
    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = (target * eased).toFixed(decimals);
      $el.text(val + suffix);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const counterEls = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counterEls.length) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter($(entry.target));
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counterEls.forEach((el) => cio.observe(el));
  }

  /* ---------- Enquiry popup ---------- */
  setTimeout(function () {
    if (!sessionStorage.getItem('rk_popup_shown')) {
      $('#enquiryPopup').addClass('show');
      sessionStorage.setItem('rk_popup_shown', '1');
    }
  }, 6000);
  $('.close-pop').on('click', function () { $('#enquiryPopup').removeClass('show'); });

  /* ---------- Gallery filter (used on gallery.html) ---------- */
  $('.gallery-filters button').on('click', function () {
    $('.gallery-filters button').removeClass('active');
    $(this).addClass('active');
    const filter = $(this).data('filter');
    $('.gallery-item').each(function () {
      if (filter === 'all' || $(this).data('cat') === filter) {
        $(this).fadeIn(400);
      } else {
        $(this).fadeOut(200);
      }
    });
  });

  /* ---------- Lightbox ---------- */
  let lightboxImages = [];
  let lightboxIndex = 0;
  $(document).on('click', '.gallery-item img, .lightbox-trigger', function () {
    lightboxImages = $('.gallery-item:visible img').map(function () { return $(this).attr('src'); }).get();
    lightboxIndex = lightboxImages.indexOf($(this).attr('src'));
    if (lightboxIndex < 0) lightboxIndex = 0;
    showLightbox();
  });
  function showLightbox() {
    if (!lightboxImages.length) return;
    $('#lightboxImg').attr('src', lightboxImages[lightboxIndex]);
    $('#lightboxOverlay').addClass('show');
  }
  $('.lightbox-close').on('click', function () { $('#lightboxOverlay').removeClass('show'); });
  $('.lightbox-nav.next').on('click', function () { lightboxIndex = (lightboxIndex + 1) % lightboxImages.length; showLightbox(); });
  $('.lightbox-nav.prev').on('click', function () { lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length; showLightbox(); });
  $('#lightboxOverlay').on('click', function (e) { if (e.target === this) $(this).removeClass('show'); });

  /* ---------- Testimonial carousel autoplay handled by Bootstrap carousel data attrs ---------- */

  /* ---------- Contact form (demo submission) ---------- */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    const $btn = $(this).find('button[type="submit"]');
    const original = $btn.html();
    $btn.prop('disabled', true).html('Sending...');
    setTimeout(function () {
      $btn.prop('disabled', false).html(original);
      $('#contactSuccess').fadeIn(300);
      $('#contactForm')[0].reset();
      setTimeout(() => $('#contactSuccess').fadeOut(400), 4000);
    }, 1200);
  });

  /* ---------- Active nav highlighting ---------- */
  (function setActiveNav() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    $('.navbar-royal .nav-link, .navbar-royal .dropdown-item').each(function () {
      const href = ($(this).attr('href') || '').split('/').pop();
      if (href && href === path) {
        $(this).addClass('active');
        const $parentDropdown = $(this).closest('.dropdown').find('> .nav-link');
        if ($parentDropdown.length) $parentDropdown.addClass('active');
      }
    });
  })();

  /* ---------- Mobile dropdown toggle (tap to expand instead of navigate) ---------- */
  $('.navbar-royal .dropdown-toggle').on('click', function (e) {
    if ($(window).width() < 992) {
      e.preventDefault();
      const $menu = $(this).siblings('.dropdown-menu');
      $('.navbar-royal .dropdown-menu').not($menu).removeClass('show');
      $menu.toggleClass('show');
    }
  });

  /* ---------- Lazy-load fallback (native loading="lazy" already on <img>) ---------- */

  /* ---------- Newsletter ---------- */
  $('.newsletter-form').on('submit', function (e) {
    e.preventDefault();
    const $btn = $(this).find('button');
    $btn.text('Subscribed ✓');
    setTimeout(() => $btn.text('Join'), 2500);
    $(this)[0].reset();
  });

});
