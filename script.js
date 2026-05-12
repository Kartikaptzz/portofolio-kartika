/* ════════════════════════════════════════════════
   KARTIKA PUTRI AZZAHRA — PORTFOLIO
   script.js
════════════════════════════════════════════════ */

'use strict';

// ─────────────────────────────────────────────
//  DOM REFS
// ─────────────────────────────────────────────
const navbar        = document.getElementById('navbar');
const menuOverlay   = document.getElementById('menuOverlay');
const openMenuBtn   = document.getElementById('openMenuBtn');
const closeMenuBtn  = document.getElementById('closeMenuBtn');
const overlayLinks  = document.querySelectorAll('.overlay-link');
const sendMsgBtn    = document.getElementById('sendMsgBtn');

const revealEls     = document.querySelectorAll('.reveal');
const skillItems    = document.querySelectorAll('.skill-item');

const carouselTrack = document.getElementById('carouselTrack');
const carouselWrap  = document.querySelector('.carousel-wrapper');


// ─────────────────────────────────────────────
//  NAVBAR — shrink on scroll
// ─────────────────────────────────────────────
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });


// ─────────────────────────────────────────────
//  MENU OVERLAY — open / close
// ─────────────────────────────────────────────
function openMenu() {
  menuOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  openMenuBtn.setAttribute('aria-expanded', 'true');
}

function closeMenu() {
  menuOverlay.classList.remove('open');
  document.body.style.overflow = '';
  openMenuBtn.setAttribute('aria-expanded', 'false');
}

openMenuBtn.addEventListener('click', openMenu);
closeMenuBtn.addEventListener('click', closeMenu);

// Close when clicking the dark backdrop (not the links)
menuOverlay.addEventListener('click', (e) => {
  if (e.target === menuOverlay) closeMenu();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuOverlay.classList.contains('open')) {
    closeMenu();
  }
});

// Close menu and scroll to section when a nav link is clicked
overlayLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    closeMenu();
    // Small delay so overlay fades before scroll
    setTimeout(() => {
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 320);
  });
});

// "Send Message" button in nav → scroll to contact
sendMsgBtn.addEventListener('click', () => {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

// EXPERiENCE — Hire Me PDF
const openPdfBtn = document.getElementById('openPdfBtn');
const pdfUrl = 'file:///C:/Users/HP/AppData/Local/Packages/5319275A.WhatsAppDesktop_cv1g1gvanyjgm/LocalState/sessions/3A7BD05DE3BF374728D94F09CF1DB806012C312F/transfers/2026-19/Beige%20Modern%20Minimal%20Design%20Art%20and%20Design%20Online%20Portfolio_20260507_112603_0000.pdf';
if (openPdfBtn) {
  openPdfBtn.addEventListener('click', () => {
    window.location.href = pdfUrl;
  });
}


// ─────────────────────────────────────────────
//  SCROLL REVEAL  (generic .reveal elements)
// ─────────────────────────────────────────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // fire once
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => revealObserver.observe(el));


// ─────────────────────────────────────────────
//  SKILL BARS — animate on scroll entry
// ─────────────────────────────────────────────
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const item  = entry.target;
        const delay = parseInt(item.dataset.delay ?? '0', 10);
        const fill  = item.querySelector('.skill-bar-fill');

        // Slide-in the skill row
        setTimeout(() => {
          item.classList.add('visible');
        }, delay);

        // Animate the bar fill after the row appears
        if (fill) {
          const targetWidth = fill.dataset.width;
          setTimeout(() => {
            fill.style.width = targetWidth + '%';
          }, delay + 280);
        }

        skillObserver.unobserve(item); // fire once
      }
    });
  },
  { threshold: 0.25 }
);

skillItems.forEach((el) => skillObserver.observe(el));


// ─────────────────────────────────────────────
//  CAROUSEL — pause-on-hover + drag-to-scrub
// ─────────────────────────────────────────────

// Pause while user has pointer inside
carouselWrap.addEventListener('mouseenter', () => {
  carouselWrap.classList.add('paused');
});
carouselWrap.addEventListener('mouseleave', () => {
  carouselWrap.classList.remove('paused');
  isDragging = false;
});

// Drag-to-scroll
let isDragging  = false;
let dragStartX  = 0;
let scrollStart = 0;

carouselWrap.addEventListener('mousedown', (e) => {
  isDragging   = true;
  dragStartX   = e.pageX;
  scrollStart  = carouselWrap.scrollLeft;
  carouselWrap.style.cursor = 'grabbing';
});

window.addEventListener('mouseup', () => {
  isDragging = false;
  if (carouselWrap) carouselWrap.style.cursor = 'grab';
});

carouselWrap.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  e.preventDefault();
  const dx = e.pageX - dragStartX;
  carouselWrap.scrollLeft = scrollStart - dx;
});

// Touch support for mobile
carouselWrap.addEventListener('touchstart', (e) => {
  dragStartX  = e.touches[0].pageX;
  scrollStart = carouselWrap.scrollLeft;
}, { passive: true });

carouselWrap.addEventListener('touchmove', (e) => {
  const dx = e.touches[0].pageX - dragStartX;
  carouselWrap.scrollLeft = scrollStart - dx;
}, { passive: true });


// ─────────────────────────────────────────────
//  PROJECT CARDS — click to open external links (pindah halaman)
//  Pakai event delegation biar kalau yang ke-klik area iframe tetap ikut ter-trigger
// ─────────────────────────────────────────────
const projectCards = document.querySelectorAll('.project-card[data-url]');

projectCards.forEach((card) => {
  const url = card.dataset.url;
  if (!url) return;

  // whole card clickable
  card.style.cursor = 'pointer';

  // optional: focus styles / accessibility
  card.setAttribute('role', 'link');
  card.setAttribute('tabindex', '0');

  // keyboard
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      window.location.href = url;
    }
  });
});

// click delegation dari container (supaya iframe/area dalam tetap kebaca)
carouselWrap.addEventListener('click', (e) => {
  const card = e.target.closest?.('.project-card[data-url]');
  if (!card) return;

  const url = card.dataset.url;
  if (!url) return;

  window.location.href = url;
});



// ─────────────────────────────────────────────
//  SMOOTH ANCHOR LINKS (footer nav + back-top)
// ─────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  // Skip overlay links (handled above)
  if (anchor.classList.contains('overlay-link')) return;

  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


// ─────────────────────────────────────────────
//  HIRE ME — basic email validation
// ─────────────────────────────────────────────
const emailInput = document.querySelector('.email-input');
const hireBtn    = document.querySelector('.hire-btn');

if (hireBtn && emailInput) {
  hireBtn.addEventListener('click', () => {
    const val = emailInput.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

    if (!val) {
      shake(emailInput);
      emailInput.placeholder = 'Please enter your email!';
      return;
    }
    if (!isValid) {
      shake(emailInput);
      return;
    }
    // Success feedback
    hireBtn.textContent = 'Sent ✓';
    hireBtn.style.background = '#2e7d32';
    emailInput.value = '';
    setTimeout(() => {
      hireBtn.textContent = 'Hire Me';
      hireBtn.style.background = '';
    }, 3000);
  });
}

function shake(el) {
  el.style.animation = 'none';
  el.offsetHeight; // reflow
  el.style.animation = 'shake 0.4s ease';
  setTimeout(() => { el.style.animation = ''; }, 400);
}

// Add shake keyframes dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%       { transform: translateX(-8px); }
    40%       { transform: translateX(8px); }
    60%       { transform: translateX(-5px); }
    80%       { transform: translateX(5px); }
  }
`;
document.head.appendChild(shakeStyle);