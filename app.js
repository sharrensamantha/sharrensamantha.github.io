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
  const initialTheme = savedTheme || 'light';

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
// === Contact: local time, copy email, mailto form ===
(function(){
  var t=document.getElementById('localTime');
  if(t){var tick=function(){t.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit'})+' CET';};tick();setInterval(tick,30000);}
  var email='sharrensamantha@gmail.com',cb=document.getElementById('copyEmail');
  if(cb){cb.addEventListener('click',function(){var done=function(){cb.textContent='Copied';setTimeout(function(){cb.textContent='Copy';},1500);};
    if(navigator.clipboard){navigator.clipboard.writeText(email).then(done,done);}else{done();}});}
  var f=document.getElementById('contactForm');
  if(f){f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
    var body='Hi Sharren,\n\n'+d.get('message')+'\n\nFrom: '+d.get('name')+' ('+d.get('email')+')';
    window.location.href='mailto:'+email+'?subject='+encodeURIComponent(d.get('topic')+' - '+d.get('name'))+'&body='+encodeURIComponent(body);});}
})();
