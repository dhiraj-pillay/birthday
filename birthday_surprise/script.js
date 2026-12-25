// Small interactions shared by all pages
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuButton?.addEventListener('click', () => navLinks.classList.toggle('open'));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// Countdown to the next midnight (change the date here if you want a fixed birthday countdown).
function updateCountdown() {
  const now = new Date();
  const target = new Date(now);
  target.setHours(24, 0, 0, 0);
  let seconds = Math.max(0, Math.floor((target - now) / 1000));
  const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
  const nodes = document.querySelectorAll('#countdown strong');
  values.forEach((value, i) => { if (nodes[i]) nodes[i].textContent = String(value).padStart(2, '0'); });
}
updateCountdown(); if (document.querySelector('#countdown')) setInterval(updateCountdown, 1000);

// Gallery lightbox
const lightbox = document.querySelector('#lightbox');
document.querySelectorAll('.memory-card').forEach(card => card.addEventListener('click', () => {
  if (!lightbox) return;
  const image = card.querySelector('img');
  lightbox.querySelector('img').src = image.src;
  lightbox.querySelector('img').alt = image.alt;
  lightbox.querySelector('p').textContent = card.dataset.caption || card.innerText;
  lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false');
}));
function closeLightbox() { lightbox?.classList.remove('open'); lightbox?.setAttribute('aria-hidden', 'true'); }
document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// Birthday wish interaction
const wishButton = document.querySelector('#wishButton');
wishButton?.addEventListener('click', () => {
  const message = document.querySelector('#wishMessage');
  message.textContent = '✨ May your wish find its way to you. Happy Birthday! ✨';
  wishButton.textContent = 'Wish sent ♥';
  wishButton.disabled = true;
  for (let i = 0; i < 28; i++) {
    const bit = document.createElement('span');
    bit.textContent = ['✦', '♥', '✧', '·'][i % 4];
    bit.className = 'confetti';
    bit.style.cssText = `position:fixed;left:${Math.random()*100}vw;top:-20px;z-index:30;color:${['#ff8db5','#ffc49b','#fff'][i%3]};font-size:${12+Math.random()*20}px;pointer-events:none;animation:fall ${2+Math.random()*2}s linear forwards`;
    document.body.appendChild(bit); setTimeout(() => bit.remove(), 4200);
  }
});
const style = document.createElement('style');
style.textContent = '@keyframes fall{to{transform:translateY(110vh) rotate(720deg);opacity:0}}';
document.head.appendChild(style);

// Optional sound: browser autoplay restrictions mean audio starts only after a click.
// Replace assets/your-song.mp3 with a song you have permission to use.
let audio;
document.querySelector('#musicToggle')?.addEventListener('click', async e => {
  const button = e.currentTarget;
  if (!audio) audio = new Audio('assets/your-song.mp3');
  try {
    if (audio.paused) { await audio.play(); button.textContent = 'Ⅱ Pause the vibe'; }
    else { audio.pause(); button.textContent = '♫ Play the vibe'; }
  } catch { button.textContent = 'Add your-song.mp3 first'; }
});
