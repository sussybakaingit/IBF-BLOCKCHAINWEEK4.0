/* ═══════════════════════════════════════════
   IBF BLOCKCHAIN WEEK 4.0 — Script
   ═══════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── Custom Cursor ── */
  const dot = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');
  let mx = 0, my = 0, dx = 0, dy = 0, rx = 0, ry = 0;

  // Try loading logo for cursor
  const logo = new Image();
  logo.src = 'ibf-logo.png';
  logo.onload = function () {
    dot.classList.add('logo-mode');
    const img = document.createElement('img');
    img.src = 'ibf-logo.png'; img.alt = '';
    dot.appendChild(img);
  };

  document.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; });

  // Expand ring on interactive elements
  document.addEventListener('mouseover', function (e) {
    if (e.target.closest('a, button, .clay, .btn-hero, .btn-cta, .nav-register')) {
      ring.classList.add('expand');
    }
  });
  document.addEventListener('mouseout', function (e) {
    if (e.target.closest('a, button, .clay, .btn-hero, .btn-cta, .nav-register')) {
      ring.classList.remove('expand');
    }
  });

  function tickCursor() {
    dx += (mx - dx) * 0.18;
    dy += (my - dy) * 0.18;
    rx += (mx - rx) * 0.09;
    ry += (my - ry) * 0.09;
    dot.style.left = dx + 'px';
    dot.style.top = dy + 'px';
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(tickCursor);
  }
  tickCursor();

  /* ── Particle Canvas (crypto symbols) ── */
  var canvas = document.getElementById('particles');
  var ctx = canvas.getContext('2d');
  var W, H;

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  var symbols = ['₿', 'Ξ', '◈', '⟐', '⬡', '⧫', 'Ð', 'Ł', '∞', '✦'];
  var parts = [];
  var N = Math.min(30, Math.floor(window.innerWidth / 50));

  for (var i = 0; i < N; i++) {
    parts.push({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: 12 + Math.random() * 16,
      sym: symbols[Math.floor(Math.random() * symbols.length)],
      alpha: 0.03 + Math.random() * 0.06,
      rot: Math.random() * 6.28,
      rs: (Math.random() - 0.5) * 0.005
    });
  }

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);
    var px = (mx - W / 2) * 0.008;
    var py = (my - H / 2) * 0.008;
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      p.x += p.vx + px * (p.size / 28);
      p.y += p.vy + py * (p.size / 28);
      p.rot += p.rs;
      if (p.x < -50) p.x = W + 50;
      if (p.x > W + 50) p.x = -50;
      if (p.y < -50) p.y = H + 50;
      if (p.y > H + 50) p.y = -50;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.font = p.size + 'px "Outfit", sans-serif';
      ctx.fillStyle = 'rgba(124,106,239,' + p.alpha + ')';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.sym, 0, 0);
      ctx.restore();
    }
    requestAnimationFrame(drawParticles);
  }
  drawParticles();

  /* ── Scroll Reveal ── */
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.classList.add('show');
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.anim').forEach(function (el) { observer.observe(el); });

  /* ── Navbar hide/show ── */
  var lastST = 0;
  var nav = document.getElementById('nav');
  window.addEventListener('scroll', function () {
    var st = window.scrollY;
    if (st > lastST && st > 80) nav.classList.add('hide');
    else nav.classList.remove('hide');
    lastST = st;
  });

  /* ── Hero 3D tilt ── */
  var heroLogo = document.getElementById('heroLogo');
  var hero = document.getElementById('hero');
  if (heroLogo && hero) {
    hero.addEventListener('mousemove', function (e) {
      var r = heroLogo.getBoundingClientRect();
      var x = (e.clientX - r.left - r.width / 2) / r.width;
      var y = (e.clientY - r.top - r.height / 2) / r.height;
      heroLogo.style.transform = 'perspective(600px) rotateY(' + (x * 10) + 'deg) rotateX(' + (-y * 10) + 'deg)';
    });
    hero.addEventListener('mouseleave', function () {
      heroLogo.style.transform = 'perspective(600px) rotateY(0) rotateX(0)';
    });
  }

  /* ── Timeline progress ── */
  var tlSection = document.getElementById('timeline');
  if (tlSection) {
    var track = tlSection.querySelector('.tl-track');
    window.addEventListener('scroll', function () {
      var r = tlSection.getBoundingClientRect();
      var progress = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      if (track) {
        track.style.background = 'linear-gradient(to bottom, var(--primary) ' + (progress * 100) + '%, var(--bg3) ' + (progress * 100) + '%)';
      }
    });
  }

  /* ── Hero title parallax on hover ── */
  var h1a = document.getElementById('h1a');
  var h1b = document.getElementById('h1b');
  if (hero && h1a && h1b) {
    hero.addEventListener('mousemove', function (e) {
      var cx = (e.clientX / W - 0.5) * 2;
      var cy = (e.clientY / H - 0.5) * 2;
      h1a.style.transform = 'translate(' + (cx * 6) + 'px,' + (cy * 4) + 'px)';
      h1b.style.transform = 'translate(' + (cx * -8) + 'px,' + (cy * -5) + 'px)';
    });
    hero.addEventListener('mouseleave', function () {
      h1a.style.transform = 'translate(0,0)';
      h1b.style.transform = 'translate(0,0)';
    });
  }

})();
