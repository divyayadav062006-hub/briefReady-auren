/** Existing intro animation and navigation behaviour, initialised after React mount. */
export function initialiseLandingInteractions(): () => void {
  const overlay = document.getElementById('intro-overlay');
  const canvas = document.getElementById('intro-canvas') as HTMLCanvasElement | null;
  if (!overlay || !canvas) return () => { };
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => { };
  const seedParticle = document.getElementById('seed-particle');
  const logoWrap = document.getElementById('intro-logo-wrap');
  const taglineEl = document.getElementById('intro-tagline');
  const landingShell = document.getElementById('landing-shell');
  const skipBtn = document.getElementById('skip-intro-btn');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');

  const TAGLINE_TEXT = 'Clarity Begins Before Creation.';
  const TRAIL_COLORS = ['#A8E6E8', '#75D9D0', '#FFB4A2', '#FFE7A3', '#FFD1BD'];

  let animFrameId = null;
  let introTimeouts = [];
  let particles = [];
  let ripples = [];
  let trailPoints = [];
  let isRunning = false;
  // Update active navigation item when a nav link is clicked
  const navLinks = document.querySelectorAll(
    '.br-nav-link, .mobile-nav-link'
  );

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const selectedHref = link.getAttribute('href');

      navLinks.forEach((navLink) => {
        const isSelected = navLink.getAttribute('href') === selectedHref;

        navLink.classList.toggle('is-active', isSelected);
      });
    });
  });

  // Mobile menu toggle
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', function () {
      const isHidden = mobileDrawer.hasAttribute('hidden');
      if (isHidden) {
        mobileDrawer.removeAttribute('hidden');
        mobileToggle.setAttribute('aria-expanded', 'true');
      } else {
        mobileDrawer.setAttribute('hidden', '');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileDrawer.setAttribute('hidden', '');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function clearIntroTimers() {
    introTimeouts.forEach(clearTimeout);
    introTimeouts = [];
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
  }

  function drawFourPointSparkle(x, y, size, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.quadraticCurveTo(size * 0.18, -size * 0.18, size, 0);
    ctx.quadraticCurveTo(size * 0.18, size * 0.18, 0, size);
    ctx.quadraticCurveTo(-size * 0.18, size * 0.18, -size, 0);
    ctx.quadraticCurveTo(-size * 0.18, -size * 0.18, 0, -size);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function spawnImpactBurst(cx, cy) {
    // Expanding circular ripples & soft light waves
    ripples.push(
      { x: cx, y: cy, r: 10, maxR: Math.max(window.innerWidth, window.innerHeight) * 0.52, alpha: 0.75, width: 3.5, color: '#75D9D0', speed: 7.5 },
      { x: cx, y: cy, r: 4, maxR: Math.max(window.innerWidth, window.innerHeight) * 0.42, alpha: 0.65, width: 2.5, color: '#A8E6E8', speed: 5.8 },
      { x: cx, y: cy, r: 2, maxR: Math.max(window.innerWidth, window.innerHeight) * 0.34, alpha: 0.55, width: 2, color: '#FFB4A2', speed: 4.5 },
      { x: cx, y: cy, r: 1, maxR: Math.max(window.innerWidth, window.innerHeight) * 0.26, alpha: 0.5, width: 1.5, color: '#FFE7A3', speed: 3.6 }
    );

    // Floating pastel particles & tiny sparkles
    for (let i = 0; i < 46; i++) {
      const angle = (Math.PI * 2 * i) / 46 + (Math.random() - 0.5) * 0.25;
      const speed = 2.2 + Math.random() * 5.8;
      particles.push({
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 16,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.72 - Math.random() * 1.2,
        size: 2 + Math.random() * 4.5,
        color: TRAIL_COLORS[i % TRAIL_COLORS.length],
        alpha: 0.95,
        decay: 0.011 + Math.random() * 0.01,
        isSparkle: i % 3 === 0,
        drift: (Math.random() - 0.5) * 0.04
      });
    }
  }

  function revealTagline() {
    taglineEl.innerHTML = '';
    const chars = TAGLINE_TEXT.split('');
    chars.forEach(function (ch, idx) {
      const span = document.createElement('span');
      span.className = 'tagline-char';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      taglineEl.appendChild(span);
      const t = setTimeout(function () {
        span.classList.add('is-visible');
      }, idx * 34);
      introTimeouts.push(t);
    });
  }

  function finishIntro() {
    if (!isRunning) return;
    isRunning = false;
    clearIntroTimers();
    overlay.classList.add('intro-zoom-out');
    landingShell.classList.remove('pre-reveal');
    landingShell.classList.add('is-revealed');
    const hideTimer = setTimeout(function () {
      overlay.setAttribute('hidden', '');
    }, 900);
    introTimeouts.push(hideTimer);
  }

  function startIntro() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      overlay.setAttribute('hidden', '');
      landingShell.classList.remove('pre-reveal');
      landingShell.classList.add('is-revealed');
      return;
    }

    clearIntroTimers();
    resizeCanvas();
    isRunning = true;
    particles = [];
    ripples = [];
    trailPoints = [];

    overlay.removeAttribute('hidden');
    overlay.classList.remove('intro-zoom-out');
    landingShell.classList.remove('is-revealed');
    landingShell.classList.add('pre-reveal');

    logoWrap.style.opacity = '0';
    logoWrap.classList.remove('logo-settled-glow');
    taglineEl.innerHTML = '';

    // Restart seed particle animation
    seedParticle.style.animation = 'none';
    void seedParticle.offsetWidth;
    seedParticle.style.animation = '';

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const startY = -vh * 0.48;
    const impactY = 0;

    let startTime = null;
    let impactTriggered = false;
    let taglineTriggered = false;

    // Gravity drop + realistic bounce curve
    function computeDropOffset(elapsedMs) {
      // 0 -> 450ms: seed particle glows at top
      if (elapsedMs < 420) {
        return { y: startY, scaleX: 0.9, scaleY: 1.08, opacity: 0 };
      }
      const tDrop = elapsedMs - 420;
      // 420ms -> 1120ms (700ms): gravity acceleration drop
      const fallDuration = 680;
      if (tDrop < fallDuration) {
        const p = tDrop / fallDuration;
        // Gravity ease-in (quadratic/cubic acceleration)
        const eased = p * p * (0.35 + 0.65 * p);
        const y = startY + (impactY - startY) * eased;
        return { y: y, scaleX: 0.95, scaleY: 1.06, opacity: Math.min(1, p * 4) };
      }

      // Impact moment!
      if (!impactTriggered) {
        impactTriggered = true;
        spawnImpactBurst(vw / 2, vh / 2 - 16);
      }

      // 1120ms -> 1720ms: satisfying realistic bounce & settle
      const tBounce = tDrop - fallDuration;
      if (tBounce < 600) {
        const bp = tBounce / 600;
        // Damped harmonic bounce
        const bounce = Math.abs(Math.sin(bp * Math.PI * 2.2)) * Math.pow(1 - bp, 1.8) * -42;
        const squash = bp < 0.14 ? 1 + (0.14 - bp) * 0.45 : 1;
        const stretch = bp < 0.14 ? 1 - (0.14 - bp) * 0.35 : 1;
        return { y: bounce, scaleX: squash, scaleY: stretch, opacity: 1 };
      }

      return { y: 0, scaleX: 1, scaleY: 1, opacity: 1 };
    }

    function renderFrame(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;

      ctx.clearRect(0, 0, vw, vh);

      const state = computeDropOffset(elapsed);
      logoWrap.style.opacity = String(state.opacity);
      logoWrap.style.transform =
        'translate3d(0, ' + state.y.toFixed(2) + 'px, 0) scale(' +
        state.scaleX.toFixed(3) + ', ' + state.scaleY.toFixed(3) + ')';

      // Emit flowing cyan, aqua, coral & golden light trail while falling
      if (elapsed >= 440 && elapsed <= 1140) {
        const trailX = vw / 2;
        const trailY = vh / 2 + state.y - 16;
        for (let k = 0; k < 4; k++) {
          trailPoints.push({
            x: trailX + (Math.random() - 0.5) * 64,
            y: trailY + (Math.random() - 0.5) * 18,
            vx: (Math.random() - 0.5) * 1.1,
            vy: -0.8 - Math.random() * 1.6,
            radius: 4 + Math.random() * 9,
            color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
            alpha: 0.72,
            decay: 0.022
          });
        }
      }

      // Update & draw flowing light trail
      for (let i = trailPoints.length - 1; i >= 0; i--) {
        const tp = trailPoints[i];
        tp.x += tp.vx;
        tp.y += tp.vy;
        tp.alpha -= tp.decay;
        tp.radius *= 0.985;
        if (tp.alpha <= 0) {
          trailPoints.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = tp.alpha;
        const grad = ctx.createRadialGradient(tp.x, tp.y, 0, tp.x, tp.y, tp.radius * 2.2);
        grad.addColorStop(0, tp.color);
        grad.addColorStop(1, 'rgba(255, 253, 248, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, tp.radius * 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Update & draw expanding circular ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += rp.speed;
        rp.alpha = Math.max(0, 0.75 * (1 - rp.r / rp.maxR));
        if (rp.r >= rp.maxR || rp.alpha <= 0.01) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = rp.alpha;
        ctx.strokeStyle = rp.color;
        ctx.lineWidth = rp.width;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Update & draw floating pastel particles & sparkles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vx *= 0.985;
        pt.vy = pt.vy * 0.985 + pt.drift;
        pt.alpha -= pt.decay;
        if (pt.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        if (pt.isSparkle) {
          drawFourPointSparkle(pt.x, pt.y, pt.size * 1.4, pt.color, pt.alpha);
        } else {
          ctx.save();
          ctx.globalAlpha = pt.alpha;
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      if (elapsed > 1750 && !taglineTriggered) {
        taglineTriggered = true;
        logoWrap.classList.add('logo-settled-glow');
        revealTagline();
      }

      if (elapsed < 3950 && isRunning) {
        animFrameId = requestAnimationFrame(renderFrame);
      } else if (isRunning) {
        finishIntro();
      }
    }

    animFrameId = requestAnimationFrame(renderFrame);
  }

  window.addEventListener('resize', resizeCanvas);
  if (skipBtn) skipBtn.addEventListener('click', finishIntro);

  // Show intro only once per browser tab session
  const introAlreadyPlayed =
    sessionStorage.getItem('briefready-intro-played');

  if (introAlreadyPlayed) {
    overlay.setAttribute('hidden', '');
    landingShell.classList.remove('pre-reveal');
    landingShell.classList.add('is-revealed');
  } else {
    sessionStorage.setItem('briefready-intro-played', 'true');
    startIntro();
  }
  return () => {
    // The original intro animation completes itself; remove the resize listener on unmount.
    window.removeEventListener('resize', resizeCanvas);
  };
}
