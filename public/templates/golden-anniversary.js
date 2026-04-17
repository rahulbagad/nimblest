document.addEventListener('DOMContentLoaded', () => {
  const rsvpForm = document.getElementById('rsvpForm');
  const rsvpSuccess = document.getElementById('rsvpSuccess');
  const declineBtn = document.getElementById('declineBtn');

  // --- Scroll reveal for cards ---
  const cards = document.querySelectorAll('.card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });

  cards.forEach((card, i) => {
    card.style.transitionDelay = `${Math.min(i * 0.05, 0.2)}s`;
    observer.observe(card);
  });

  // --- RSVP Form ---
  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    rsvpForm.style.display = 'none';
    rsvpSuccess.classList.add('show');
  });

  declineBtn.addEventListener('click', () => {
    rsvpForm.style.display = 'none';
    rsvpSuccess.classList.add('show');
    rsvpSuccess.querySelector('p').innerHTML = "<strong>We'll miss you!</strong> Thank you for letting us know. 💛";
  });
});
