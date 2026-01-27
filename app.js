// === OPEN LINK FUNCTION ===
function openLink(url) {
  const cleanUrl = url.trim();
  if (cleanUrl) {
    window.open(cleanUrl, '_blank', 'noopener,noreferrer');
  }
}

// === DARK MODE TOGGLE ===
(function() {
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');

  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

  if (initialTheme === 'dark') {
    html.setAttribute('data-theme', 'dark');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme') || 'light';
      const newTheme = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }
})();

// === FADE-IN ANIMATION ===
window.addEventListener('DOMContentLoaded', () => {
  document.querySelector('.hero-header')?.classList.add('fade-in');
  document.querySelector('.headline')?.classList.add('fade-in');
  document.querySelector('.buttons-grid')?.classList.add('fade-in', 'delay-1');
});

// === IMAGE ZOOM / LIGHTBOX ===
document.addEventListener('click', (e) => {
  // Only trigger on .project-card, but not on .project-btn
  if (e.target.closest('.project-card') && !e.target.closest('.project-btn')) {
    const card = e.target.closest('.project-card');
    const imgSrc = card.getAttribute('data-image');
    
    if (!imgSrc) return;

    // Create modal if it doesn't exist
    let modal = document.getElementById('imageModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'imageModal';
      modal.className = 'image-modal';
      modal.innerHTML = `<img src="" alt="Zoomed view">`;
      document.body.appendChild(modal);

      // Close on click outside image or press Esc
      modal.addEventListener('click', (evt) => {
        if (evt.target === modal) modal.classList.remove('active');
      });
      window.addEventListener('keydown', (evt) => {
        if (evt.key === 'Escape') modal.classList.remove('active');
      });
    }

    // Load and show image
    modal.querySelector('img').src = imgSrc;
    modal.classList.add('active');
  }
});