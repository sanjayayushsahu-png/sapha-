/* =========================================================
   Sapha Tile evam Marble — Interactive Scripts
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Year in Footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Sticky Header Shadow & Active Nav Highlighting
  const header = document.getElementById('siteHeader');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const updateScrollState = () => {
    if (window.scrollY > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  // 3. Mobile Hamburger Menu
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const setMenuOpen = (isOpen) => {
    menuToggle.classList.toggle('open', isOpen);
    mobileNav.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isCurrentlyOpen = menuToggle.classList.contains('open');
      setMenuOpen(!isCurrentlyOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuToggle.classList.contains('open')) {
        setMenuOpen(false);
      }
    });
  }

  // 4. Filterable Tiles Rate List
  const rateFilterBtns = document.querySelectorAll('.rate-filter-btn');
  const rateRows = document.querySelectorAll('.rate-row');

  rateFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.rateFilter;

      rateFilterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      rateRows.forEach((row) => {
        const cat = row.dataset.rateCat;
        if (filter === 'all' || cat === filter) {
          row.classList.remove('hidden');
        } else {
          row.classList.add('hidden');
        }
      });
    });
  });

  // 5. Filterable Project Gallery
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      galleryItems.forEach((item) => {
        const category = item.dataset.category;
        if (filter === 'all' || category === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // 5. Gallery Lightbox Preview
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCat = document.getElementById('lightboxCat');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxClose = document.getElementById('lightboxClose');

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const cat = item.querySelector('.gallery-cat');
      const title = item.querySelector('h4');

      if (!img || !lightbox) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCat.textContent = cat ? cat.textContent : '';
      lightboxTitle.textContent = title ? title.textContent : '';

      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });

  // 6. Inquiry Form -> Instant WhatsApp + Confirmation Feedback
  const inquiryForm = document.getElementById('inquiryForm');
  const formMessage = document.getElementById('formMessage');

  if (inquiryForm && formMessage) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('customerName').value.trim();
      const phone = document.getElementById('customerPhone').value.trim();
      const category = document.getElementById('customerCategory').value;
      const requirement = document.getElementById('customerRequirement').value.trim();

      if (!name || !phone || !requirement) {
        formMessage.textContent = 'कृपया अपना नाम, मोबाइल नंबर और ज़रूरत ज़रूर लिखें।';
        formMessage.className = 'form-message error';
        return;
      }

      const waText = [
        'नमस्ते सपहा टाइल्स एवं मार्बल,',
        `नाम: ${name}`,
        `मोबाइल नंबर: ${phone}`,
        `प्रोडक्ट श्रेणी: ${category}`,
        `ज़रूरत: ${requirement}`,
      ].join('\n');

      const waUrl = `https://wa.me/919977150676?text=${encodeURIComponent(waText)}`;

      formMessage.textContent = 'धन्यवाद! आपकी जानकारी के साथ व्हाट्सएप खुल रहा है...';
      formMessage.className = 'form-message success';

      window.open(waUrl, '_blank', 'noopener,noreferrer');
      inquiryForm.reset();
    });
  }

  // 7. Smooth Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }
});
