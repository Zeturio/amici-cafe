const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelectorAll('.main-nav a');

if (toggle) {
  toggle.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    document.body.classList.remove('nav-open');
    toggle?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox img');
const lightboxClose = document.querySelector('.lightbox-close');

function closeLightbox() {
  if (!lightbox || !lightboxImage) return;
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lightbox-open');
  lightboxImage.src = '';
  lightboxImage.alt = '';
}

document.querySelectorAll('[data-full]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!lightbox || !lightboxImage) return;
    const img = button.querySelector('img');
    lightboxImage.src = button.dataset.full;
    lightboxImage.alt = button.dataset.alt || img?.alt || 'Amici Café Bild';
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
  });
});

lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeLightbox();
});


const dayTabs = document.querySelectorAll('.day-tab');
const dayImage = document.querySelector('.day-image');
const dayImageButton = document.querySelector('.day-image-button');
const dayKicker = document.querySelector('.day-kicker');
const dayTitle = document.querySelector('.day-title');
const dayText = document.querySelector('.day-text');
const dayTags = document.querySelector('.day-tags');

dayTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    dayTabs.forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });

    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');

    const image = tab.dataset.image || '';
    const alt = tab.dataset.alt || 'Tagesstimmung im Amici Café';

    if (dayImage) {
      dayImage.style.opacity = '0';
      window.setTimeout(() => {
        dayImage.src = image;
        dayImage.alt = alt;
        dayImage.style.opacity = '1';
      }, 160);
    }

    if (dayImageButton) {
      dayImageButton.dataset.full = image;
    }

    if (dayKicker) dayKicker.textContent = tab.dataset.kicker || '';
    if (dayTitle) dayTitle.textContent = tab.dataset.title || '';
    if (dayText) dayText.textContent = tab.dataset.text || '';

    if (dayTags) {
      dayTags.innerHTML = '';
      (tab.dataset.tags || '').split('|').filter(Boolean).forEach((tag) => {
        const span = document.createElement('span');
        span.textContent = tag;
        dayTags.appendChild(span);
      });
    }
  });
});
