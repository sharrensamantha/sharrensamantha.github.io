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
  var email='sharrensamantha@gmail.com',cb=document.getElementById('copyEmail');
  if(cb){cb.addEventListener('click',function(){var done=function(){cb.textContent='Copied';setTimeout(function(){cb.textContent='Copy';},1500);};
    if(navigator.clipboard){navigator.clipboard.writeText(email).then(done,done);}else{done();}});}
  var f=document.getElementById('contactForm');
  if(f){f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
    var body='Hi Sharren,\n\n'+d.get('message')+'\n\nFrom: '+d.get('name')+' ('+d.get('email')+')';
    window.location.href='mailto:'+email+'?subject='+encodeURIComponent(d.get('topic')+' - '+d.get('name'))+'&body='+encodeURIComponent(body);});}
})();

// === Keyboard: open image zoom with Enter or Space ===
document.addEventListener('keydown', function (e) {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.project-image-wrap')) { e.preventDefault(); e.target.click(); }
});

// === Role view: Tech / Business ===
(function () {
  var html = document.documentElement, btns = document.querySelectorAll('.viewswitch button');
  function set(v, save) {
    html.setAttribute('data-view', v);
    var hint = document.getElementById('viewHint');
    if (hint) hint.textContent = v === 'business' ? 'Experience, leadership and trade work first' : 'Projects, games and code first';
    btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.view === v)); });
    if (save) { try { localStorage.setItem('view', v); } catch (e) {} }
  }
  var v = 'tech'; try { v = localStorage.getItem('view') || 'tech'; } catch (e) {}
  set(v === 'business' ? 'business' : 'tech', false);
  btns.forEach(function (b) { b.addEventListener('click', function () {
    set(b.dataset.view, true);
    var s = document.getElementById('sections');
    if (s && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) s.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }); });
})();

// === Scroll reveal (fade only, pearl strand draws, penguin rises) ===
(function () {
  var els = document.querySelectorAll('[data-sec],.section-title,.penguin');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in-view'); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); } });
  }, { threshold: 0.01, rootMargin: '0px 0px -6% 0px' });
  els.forEach(function (e) { io.observe(e); });
})();

// === Clocks: Madrid, Beijing, Jakarta ===
(function () {
  var rows = document.querySelectorAll('.clock-row');
  if (!rows.length) return;
  function tick() {
    var now = new Date();
    rows.forEach(function (r) {
      var t = new Intl.DateTimeFormat('en-GB', { timeZone: r.dataset.tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now);
      var h = parseInt(t, 10);
      r.querySelector('strong').textContent = t;
      r.querySelector('.day-state').textContent = (h >= 8 && h < 22) ? 'daytime' : 'night';
    });
  }
  tick(); setInterval(tick, 30000);
})();

// === Live exchange rates (ECB reference rates via Frankfurter) ===
(function () {
  var box = document.getElementById('fxRows'), note = document.getElementById('fxNote');
  if (!box) return;
  var ctl = new AbortController(), to = setTimeout(function () { ctl.abort(); }, 7000);
  function row(a, b) { return '<div class="fx-row"><span>' + a + '</span><strong>' + b + '</strong></div>'; }
  fetch('https://api.frankfurter.dev/v1/latest?base=EUR&symbols=CNY,IDR', { signal: ctl.signal })
    .then(function (r) { if (!r.ok) throw new Error('bad response'); return r.json(); })
    .then(function (j) {
      clearTimeout(to);
      var cny = j.rates.CNY, idr = j.rates.IDR;
      box.innerHTML = row('1 EUR', cny.toFixed(2) + ' CNY') + row('1 EUR', Math.round(idr).toLocaleString('en-US') + ' IDR') + row('1 CNY', Math.round(idr / cny).toLocaleString('en-US') + ' IDR');
      note.textContent = 'European Central Bank reference rates via Frankfurter, ' + j.date + '. Indicative only.';
    })
    .catch(function () { clearTimeout(to); box.textContent = 'Rates are unavailable right now.'; note.textContent = 'Please try again later.'; });
})();

// === Budget vs actual dashboard ===
(function () {
  var el = document.getElementById('epmData'), bars = document.getElementById('epmBars');
  if (!el || !bars) return;
  var d = JSON.parse(el.textContent), cur = 'All', mon = document.getElementById('epmMonths'), kp = document.getElementById('epmKpis');
  var eur = function (n) { return '€' + Math.round(Math.abs(n)).toLocaleString('en-US'); };
  var sgn = function (n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + eur(n); };
  var pct = function (n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n).toFixed(1) + '%'; };
  function kpi(l, v) { return '<div class="epm-kpi"><span>' + l + '</span><strong>' + v + '</strong></div>'; }
  function agg() {
    var by = {};
    d.rows.forEach(function (r) {
      if (cur !== 'All' && r.month !== cur) return;
      var o = by[r.category] || (by[r.category] = { category: r.category, budget: 0, actual: 0 });
      o.budget += r.budget; o.actual += r.actual;
    });
    return Object.keys(by).map(function (c) { return by[c]; });
  }
  function render() {
    var rows = agg(), tb = 0, ta = 0, mx = 0, worst = null;
    rows.forEach(function (r) {
      tb += r.budget; ta += r.actual; mx = Math.max(mx, r.budget, r.actual);
      r.v = r.actual - r.budget; r.p = r.v / r.budget * 100;
      if (!worst || r.v > worst.v) worst = r;
    });
    kp.innerHTML = kpi('Budget', eur(tb)) + kpi('Actual', eur(ta)) + kpi('Variance', sgn(ta - tb) + ' (' + pct((ta - tb) / tb * 100) + ')') + kpi('Biggest overspend', worst && worst.v > 0 ? worst.category + ' ' + sgn(worst.v) : 'None');
    bars.innerHTML = rows.map(function (r) {
      var st = r.p > 10 ? 'over plan' : r.p < -10 ? 'under plan' : 'on plan';
      return '<div class="epm-row"><span>' + r.category + '</span>' +
        '<div class="epm-bar"><i class="' + (r.p > 10 ? 'over' : '') + '" data-w="' + (r.actual / mx * 100) + '"></i><b style="left:' + (r.budget / mx * 100) + '%"></b></div>' +
        '<small>' + eur(r.actual) + ' of ' + eur(r.budget) + ' · ' + pct(r.p) + ', ' + st + '</small></div>';
    }).join('');
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      bars.querySelectorAll('i').forEach(function (i) { i.style.width = i.dataset.w + '%'; });
    }); });
  }
  ['All'].concat(d.months).forEach(function (m) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = m; b.setAttribute('aria-pressed', String(m === cur));
    b.addEventListener('click', function () {
      cur = m; mon.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); render();
    });
    mon.appendChild(b);
  });
  render();
})();

// === Cursor light: a soft glow that trails the pointer with a slow lag ===
(function () {
  var g = document.querySelector('.cursor-glow');
  if (!g || !window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tx = 0, ty = 0, x = 0, y = 0, running = false;
  function loop() {
    x += (tx - x) * 0.06; y += (ty - y) * 0.06;
    g.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    if (Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3) requestAnimationFrame(loop); else running = false;
  }
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    tx = e.clientX; ty = e.clientY;
    if (!g.classList.contains('on')) { x = tx; y = ty; g.classList.add('on'); }
    if (!running) { running = true; requestAnimationFrame(loop); }
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', function () { g.classList.remove('on'); });
})();
