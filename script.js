/* ════════════════════════════════════════
   SOUNDARYA G — PORTFOLIO SCRIPT
════════════════════════════════════════ */

// ── 1. LOADER ──────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    // Trigger initial reveal animations after loader hides
    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right')
      .forEach(el => observer.observe(el));
  }, 2000);
});

// ── 2. CUSTOM CURSOR ───────────────────
const cursor = document.getElementById('cursor-glow');
let mx = 0, my = 0, cx = 0, cy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
});

// Smooth cursor follow
function animateCursor() {
  cx += (mx - cx) * 0.12;
  cy += (my - cy) * 0.12;
  cursor.style.left = cx + 'px';
  cursor.style.top  = cy + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor expand on interactive elements
document.querySelectorAll('a, button, input, textarea, .glass-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width  = '50px';
    cursor.style.height = '50px';
    cursor.style.opacity = '0.6';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width  = '28px';
    cursor.style.height = '28px';
    cursor.style.opacity = '1';
  });
});

// ── 3. PARTICLE CANVAS ─────────────────
(function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let W, H, dots = [], mouseX = -999, mouseY = -999;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Track mouse for particle interaction
  document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

  // Create particles
  const COUNT = 70;
  for (let i = 0; i < COUNT; i++) {
    dots.push({
      x:  Math.random() * window.innerWidth,
      y:  Math.random() * window.innerHeight,
      r:  Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      a:  Math.random() * 0.5 + 0.15,
      // Random color: purple or blue
      color: Math.random() > 0.5 ? '168,85,247' : '59,130,246'
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    dots.forEach(d => {
      // Move
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > W) d.vx *= -1;
      if (d.y < 0 || d.y > H) d.vy *= -1;

      // Mouse repel effect
      const dx = d.x - mouseX, dy = d.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 80) {
        d.x += (dx / dist) * 0.8;
        d.y += (dy / dist) * 0.8;
      }

      // Draw dot
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${d.color},${d.a})`;
      ctx.fill();
    });

    // Draw connecting lines
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x;
        const dy = dots[i].y - dots[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 110) {
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          const alpha = 0.14 * (1 - d / 110);
          ctx.strokeStyle = `rgba(168,85,247,${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ── 4. NAVBAR ──────────────────────────
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

// Scroll shrink
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  // Back to top button
  document.getElementById('backTop').classList.toggle('visible', window.scrollY > 400);
  // Active nav link
  updateActiveNav();
});

// Mobile menu
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
// Close on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Active nav based on scroll position
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(s => {
    const top = s.offsetTop - 120;
    if (window.scrollY >= top) current = s.getAttribute('id');
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

// ── 5. TYPING ANIMATION ────────────────
(function typeEffect() {
  const el     = document.getElementById('typed-role');
  const phrases = ['Backend Developer', 'Java Developer', 'Cloud Enthusiast', 'Problem Solver'];
  let pi = 0, ci = 0, deleting = false;

  function tick() {
    const cur = phrases[pi];
    if (!deleting) {
      el.textContent = cur.slice(0, ++ci);
      if (ci === cur.length) { deleting = true; setTimeout(tick, 2000); return; }
    } else {
      el.textContent = cur.slice(0, --ci);
      if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
    }
    setTimeout(tick, deleting ? 50 : 100);
  }
  tick();
})();

// ── 6. SCROLL REVEAL ───────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

// Observe after loader (see loader callback above)
// But also observe immediately-visible ones
document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right')
  .forEach(el => observer.observe(el));

// ── 7. SKILL BARS ──────────────────────
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sfill').forEach(bar => {
        bar.style.width = bar.dataset.w + '%';
      });
      skillObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-group').forEach(g => skillObserver.observe(g));

// ── 8. BACK TO TOP ─────────────────────
document.getElementById('backTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── 9. CONTACT FORM (EmailJS) ───────────
// ⚠️ SETUP STEPS:
// 1. Go to https://www.emailjs.com and create a FREE account
// 2. Add an Email Service (Gmail) → copy your SERVICE_ID
// 3. Create an Email Template → copy your TEMPLATE_ID
//    In the template use these variables:
//    {{from_name}}, {{from_email}}, {{subject}}, {{message}}
// 4. Go to Account → copy your PUBLIC_KEY
// 5. Replace the 3 values below with your actual IDs
 
const EMAILJS_PUBLIC_KEY  = 'dulI4mnhClEPj-o4n';   // 🔁 Replace this
const EMAILJS_SERVICE_ID  = 'service_vz4r2cq';   // 🔁 Replace this
const EMAILJS_TEMPLATE_ID = 'template_dcg5jqa';  // 🔁 Replace this
 
// Initialize EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);
 
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const status = document.getElementById('formStatus');
  const btn = this.querySelector('button[type="submit"]');
 
  btn.disabled = true;
  btn.innerHTML = '<span>Sending... ⏳</span>';
  status.textContent = '';
  status.style.color = 'var(--cyan)';
 
  emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, this)
    .then(() => {
      status.textContent = '✅ Message sent! I\'ll get back to you soon.';
      status.style.color = '#10b981';
      btn.innerHTML = '<span>Message Sent ✓</span>';
      btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
      this.reset();
      setTimeout(() => {
        status.textContent = '';
        btn.disabled = false;
        btn.innerHTML = '<span>Send Message ✈</span>';
        btn.style.background = '';
      }, 4000);
    })
    .catch((error) => {
      status.textContent = '❌ Something went wrong. Please try again.';
      status.style.color = '#ef4444';
      btn.disabled = false;
      btn.innerHTML = '<span>Send Message ✈</span>';
      console.error('EmailJS error:', error);
    });
});

// ── 10. DOWNLOAD RESUME (placeholder) ──
document.getElementById('downloadBtn').addEventListener('click', function(e) {
  e.preventDefault();
 const link = document.createElement('a');
link.href = './assets/resume1.pdf';   // your PDF path
link.download = 'Soundarya_Resume.pdf';
link.click();
});

// ── 11. ANIMATED GRADIENT BORDER GLOW ──
// Adds a subtle breathing glow to glass cards on hover
document.querySelectorAll('.glass-card').forEach(card => {
  card.addEventListener('mousemove', function(e) {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width)  * 100;
    const y = ((e.clientY - rect.top)  / rect.height) * 100;
    card.style.setProperty('--mx', x + '%');
    card.style.setProperty('--my', y + '%');
    card.style.background =
      `radial-gradient(circle at ${x}% ${y}%, rgba(168,85,247,0.07), rgba(11,8,32,0.5) 60%)`;
  });
  card.addEventListener('mouseleave', function() {
    card.style.background = '';
  });
});

// ── 12. SECTION ENTRANCE STAGGER ───────
// Stagger children of grids for a cascade effect
const gridObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const children = entry.target.children;
      Array.from(children).forEach((child, i) => {
        child.style.transitionDelay = (i * 0.08) + 's';
        child.classList.add('visible');
      });
      gridObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  '.skills-grid, .projects-grid, .cert-grid, .ach-grid, .stats-grid'
).forEach(grid => {
  grid.querySelectorAll('.glass-card, .project-card, .cert-card, .ach-card, .stat-card').forEach(c => {
    c.classList.add('reveal-up');
  });
  gridObserver.observe(grid);
});

// ── 13. SMOOTH SCROLL OFFSET ───────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const id = this.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const offset = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  });
});

// ── 14. CONSOLE EASTER EGG ─────────────
console.log('%c👩‍💻 Soundarya G — Portfolio', 'color:#A855F7;font-size:1.4rem;font-weight:700');
console.log('%c  Backend Developer · Cloud Enthusiast · Problem Solver', 'color:#3B82F6;font-size:0.9rem');
console.log('%c  soundaryag635@gmail.com', 'color:#06B6D4;font-size:0.85rem');
