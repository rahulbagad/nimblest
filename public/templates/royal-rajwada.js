document.addEventListener('DOMContentLoaded', () => {
  const envelopeScreen = document.getElementById('envelopeScreen');
  const waxSeal = document.getElementById('waxSeal');
  const envelope = document.getElementById('envelope');
  const invitation = document.getElementById('invitation');
  const musicToggle = document.getElementById('musicToggle');
  const bgMusic = document.getElementById('bgMusic');
  const rsvpForm = document.getElementById('rsvpForm');
  const rsvpSuccess = document.getElementById('rsvpSuccess');

  // --- Create floating particles on envelope screen ---
  const particlesContainer = document.getElementById('envelopeParticles');
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.top = Math.random() * 100 + '%';
    p.style.animationDelay = Math.random() * 5 + 's';
    p.style.animationDuration = (3 + Math.random() * 4) + 's';
    p.style.width = (2 + Math.random() * 4) + 'px';
    p.style.height = p.style.width;
    particlesContainer.appendChild(p);
  }

  // --- Envelope Opening Animation ---
  let envelopeOpened = false;

  function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;

    waxSeal.style.transition = 'transform 0.6s, opacity 0.6s';
    waxSeal.style.transform = 'scale(0.5)';
    waxSeal.style.opacity = '0';

    setTimeout(() => {
      waxSeal.style.display = 'none';
      envelope.classList.add('animating');

      setTimeout(() => {
        envelope.classList.add('opening');
      }, 800);

      setTimeout(() => {
        envelopeScreen.classList.add('hidden');
        invitation.classList.add('visible');
        musicToggle.classList.add('visible');
        document.body.style.overflow = '';

        tryPlayMusic();
      }, 2400);
    }, 600);
  }

  envelopeScreen.addEventListener('click', openEnvelope);
  document.body.style.overflow = 'hidden';

  // --- Music Controls ---
  let isPlaying = false;

  function tryPlayMusic() {
    bgMusic.volume = 0.3;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        isPlaying = true;
        musicToggle.classList.add('playing');
      }).catch(() => {
        isPlaying = false;
      });
    }
  }

  musicToggle.addEventListener('click', () => {
    if (isPlaying) {
      bgMusic.pause();
      isPlaying = false;
      musicToggle.classList.remove('playing');
    } else {
      bgMusic.play().then(() => {
        isPlaying = true;
        musicToggle.classList.add('playing');
      }).catch(() => {});
    }
  });

  // --- Countdown Timer ---
  const weddingDate = new Date('2026-12-24T11:32:00+05:30');

  function updateCountdown() {
    const now = new Date();
    const diff = weddingDate - now;

    if (diff <= 0) {
      document.getElementById('cdDays').textContent = '00';
      document.getElementById('cdHours').textContent = '00';
      document.getElementById('cdMinutes').textContent = '00';
      document.getElementById('cdSeconds').textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('cdDays').textContent = String(days).padStart(3, '0');
    document.getElementById('cdHours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cdMinutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('cdSeconds').textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // --- Scroll Reveal Animations ---
  const revealSelectors = [
    '.story-item',
    '.event-card',
    '.travel-card',
    '.gallery-item',
    '.venue-showcase',
    '.rsvp-form',
    '.inv-section-header'
  ];

  const revealElements = document.querySelectorAll(revealSelectors.join(', '));

  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -30px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    if (!el.classList.contains('story-item') && !el.classList.contains('event-card')) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.8s cubic-bezier(0.4,0,0.2,1), transform 0.8s cubic-bezier(0.4,0,0.2,1)';
    }
    revealObserver.observe(el);
  });

  // Generic visible style for non-predefined elements
  const style = document.createElement('style');
  style.textContent = `
    .venue-showcase.visible,
    .rsvp-form.visible,
    .inv-section-header.visible,
    .travel-card.visible,
    .gallery-item.visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(style);

  // --- RSVP Form Handling ---
  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleRSVP('accept');
  });

  document.querySelector('.rsvp-btn.decline').addEventListener('click', () => {
    handleRSVP('decline');
  });

  function handleRSVP(response) {
    const formData = {
      name: document.getElementById('guestName').value,
      phone: document.getElementById('guestPhone').value,
      guestCount: document.getElementById('guestCount').value,
      events: Array.from(document.querySelectorAll('input[name="events"]:checked')).map(cb => cb.value),
      dietary: document.getElementById('dietary').value,
      wishes: document.getElementById('wishes').value,
      response
    };

    console.log('RSVP Submitted:', formData);

    rsvpForm.style.display = 'none';
    rsvpSuccess.classList.add('show');

    if (response === 'decline') {
      document.querySelector('.rsvp-success h3').textContent = 'We\'ll Miss You!';
      document.querySelector('.rsvp-success p').textContent = 'Thank you for letting us know. We hope to celebrate with you soon!';
    }
  }

  // --- Parallax on Hero Section ---
  const heroSection = document.querySelector('.inv-hero');
  const mandalas = document.querySelectorAll('.mandala-bg');

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroHeight = heroSection.offsetHeight;

    if (scrolled < heroHeight) {
      const factor = scrolled * 0.3;
      mandalas.forEach((m, i) => {
        const dir = i === 0 ? 1 : -1;
        m.style.transform = `translate(0, ${factor * dir * 0.2}px) rotate(${scrolled * 0.02 * dir}deg)`;
      });
    }
  }, { passive: true });

  // --- Gallery item stagger ---
  const galleryItems = document.querySelectorAll('.gallery-item');
  const galleryObserver = new IntersectionObserver((entries) => {
    if (entries.some(e => e.isIntersecting)) {
      galleryItems.forEach((item, i) => {
        item.style.transitionDelay = `${i * 0.1}s`;
        item.classList.add('visible');
      });
      galleryObserver.disconnect();
    }
  }, { threshold: 0.1 });

  galleryItems.forEach(item => galleryObserver.observe(item));

  // --- Travel cards stagger ---
  const travelCards = document.querySelectorAll('.travel-card');
  const travelObserver = new IntersectionObserver((entries) => {
    if (entries.some(e => e.isIntersecting)) {
      travelCards.forEach((card, i) => {
        card.style.transitionDelay = `${i * 0.12}s`;
        card.classList.add('visible');
      });
      travelObserver.disconnect();
    }
  }, { threshold: 0.1 });

  travelCards.forEach(card => travelObserver.observe(card));
});
