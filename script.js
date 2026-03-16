/* ================================================================
   MARISA REVATHI PORTFOLIO v2 — script.js
   Particles · 3D Skills Galaxy · Charts · Chatbot · All FX
   ================================================================ */

'use strict';

/* ══════════════════════════════════════════
   1. CUSTOM CURSOR
══════════════════════════════════════════ */
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.18;
  ringY += (mouseY - ringY) * 0.18;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('button, a, input, textarea, .project-card, .cert-card, .hex-item, .suggestion-btn').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorDot.style.transform = 'translate(-50%,-50%) scale(2)';
    cursorRing.style.width = '55px';
    cursorRing.style.height = '55px';
    cursorRing.style.borderColor = 'rgba(56,189,248,0.8)';
  });
  el.addEventListener('mouseleave', () => {
    cursorDot.style.transform = 'translate(-50%,-50%) scale(1)';
    cursorRing.style.width = '36px';
    cursorRing.style.height = '36px';
    cursorRing.style.borderColor = 'rgba(56,189,248,0.5)';
  });
});


/* ══════════════════════════════════════════
   2. THREE.JS PARTICLE FIELD
══════════════════════════════════════════ */
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene    = new THREE.Scene();
  const camera   = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  camera.position.z = 6;

  // Two layers — blue + purple
  function makeParticles(count, color, spread, size) {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) pos[i] = (Math.random() - 0.5) * spread;
    const geo  = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat  = new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.55, sizeAttenuation: true });
    return new THREE.Points(geo, mat);
  }

  const layer1 = makeParticles(1400, 0x38bdf8, 22, 0.022);
  const layer2 = makeParticles(800,  0x818cf8, 18, 0.018);
  scene.add(layer1, layer2);

  const mouse = { x: 0, y: 0 };
  document.addEventListener('mousemove', e => {
    mouse.x = (e.clientX / window.innerWidth - 0.5);
    mouse.y = -(e.clientY / window.innerHeight - 0.5);
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function loop() {
    requestAnimationFrame(loop);
    layer1.rotation.y += 0.0004;
    layer1.rotation.x += 0.0002;
    layer2.rotation.y -= 0.0003;
    layer2.rotation.x += 0.0001;
    layer1.rotation.y += mouse.x * 0.0008;
    layer1.rotation.x += mouse.y * 0.0005;
    renderer.render(scene, camera);
  }
  loop();
})();


/* ══════════════════════════════════════════
   3. PROFILE ORBIT CANVAS
══════════════════════════════════════════ */
(function initProfileOrbit() {
  const canvas = document.getElementById('profile-orbit-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const dots = [
    { angle: 0,         radius: 200, speed: 0.012, size: 5,  color: '#38bdf8' },
    { angle: Math.PI/2, radius: 200, speed: 0.012, size: 4,  color: '#818cf8' },
    { angle: Math.PI,   radius: 200, speed: 0.012, size: 5,  color: '#4ade80' },
    { angle: 1.5*Math.PI, radius: 200, speed: 0.012, size: 3, color: '#fb923c' },
    { angle: 0.8,       radius: 160, speed: -0.009, size: 4, color: '#f472b6' },
    { angle: 3,         radius: 160, speed: -0.009, size: 3, color: '#38bdf8' },
  ];

  function draw() {
    requestAnimationFrame(draw);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    dots.forEach(d => {
      d.angle += d.speed;
      const x = cx + d.radius * Math.cos(d.angle);
      const y = cy + d.radius * Math.sin(d.angle) * 0.35; // perspective flatten

      // Trail
      const trail = ctx.createRadialGradient(x, y, 0, x, y, d.size * 4);
      trail.addColorStop(0, d.color + '60');
      trail.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(x, y, d.size * 4, 0, Math.PI * 2);
      ctx.fillStyle = trail;
      ctx.fill();

      // Dot
      ctx.beginPath();
      ctx.arc(x, y, d.size, 0, Math.PI * 2);
      ctx.fillStyle = d.color;
      ctx.shadowBlur = 15;
      ctx.shadowColor = d.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    });
  }
  draw();
})();


/* ══════════════════════════════════════════
   4. HERO TYPE EFFECT
══════════════════════════════════════════ */
(function initTyping() {
  const el = document.getElementById('roleText');
  if (!el) return;
  const roles = [
    'Aspiring Data Analyst',
    'Python Developer',
    'Machine Learning Enthusiast',
    'Power BI Specialist',
    'EEE Graduate'
  ];
  let roleIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = roles[roleIdx];
    if (!deleting) {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 2200);
        return;
      }
    } else {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
      }
    }
    setTimeout(type, deleting ? 50 : 90);
  }
  setTimeout(type, 1500);
})();


/* ══════════════════════════════════════════
   5. HERO COUNTER ANIMATION
══════════════════════════════════════════ */
(function initCounters() {
  const counters = document.querySelectorAll('.metric-val');
  let fired = false;
  const io = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !fired) {
      fired = true;
      counters.forEach(el => {
        const target = parseFloat(el.dataset.target);
        const isDecimal = target % 1 !== 0;
        let current = 0;
        const step = target / 60;
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = isDecimal ? current.toFixed(2) : Math.floor(current);
          if (current >= target) clearInterval(timer);
        }, 16);
      });
    }
  }, { threshold: 0.3 });
  const hero = document.getElementById('hero');
  if (hero) io.observe(hero);
})();


/* ══════════════════════════════════════════
   6. SKILLS GALAXY (3D-style canvas with drag)
══════════════════════════════════════════ */
(function initGalaxy() {
  const canvas = document.getElementById('galaxy-canvas');
  if (!canvas) return;
  const ctx     = canvas.getContext('2d');
  const tooltip = document.getElementById('skill-tooltip');

  const SKILLS = [
    { name:'Python',    color:'#38bdf8', size:16 },
    { name:'SQL',       color:'#818cf8', size:14 },
    { name:'Power BI',  color:'#fb923c', size:15 },
    { name:'NumPy',     color:'#4ade80', size:12 },
    { name:'Pandas',    color:'#f472b6', size:12 },
    { name:'Excel',     color:'#fbbf24', size:11 },
    { name:'ML',        color:'#38bdf8', size:14 },
    { name:'AI',        color:'#a78bfa', size:13 },
    { name:'C',         color:'#34d399', size:11 },
    { name:'DSA',       color:'#f87171', size:12 },
  ];

  const RINGS = [
    { r:120, skills: SKILLS.slice(0,3), speed: 0.006 },
    { r:185, skills: SKILLS.slice(3,7), speed:-0.004 },
    { r:240, skills: SKILLS.slice(7,10),speed: 0.005 },
  ];

  let angles = SKILLS.map((_, i) => (i / SKILLS.length) * Math.PI * 2);
  let skillIdx = 0;
  RINGS.forEach(ring => ring.skills.forEach(s => { s._idx = skillIdx++; s._ring = ring; }));

  // Drag-to-rotate
  let dragActive = false, lastDragX = 0, extraAngle = 0, velocity = 0;
  canvas.addEventListener('mousedown', e => { dragActive = true; lastDragX = e.clientX; });
  window.addEventListener('mousemove', e => {
    if (!dragActive) return;
    const dx = e.clientX - lastDragX;
    velocity = dx * 0.002;
    extraAngle += velocity;
    lastDragX = e.clientX;
  });
  window.addEventListener('mouseup', () => { dragActive = false; });

  // Resize
  function resize() {
    const wrap = canvas.parentElement;
    canvas.width  = wrap.offsetWidth;
    canvas.height = wrap.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  let hoveredIdx = -1;

  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    hoveredIdx = -1;
    let gi = 0;
    RINGS.forEach(ring => {
      ring.skills.forEach(s => {
        const a = angles[gi] + extraAngle;
        const x = cx + ring.r * Math.cos(a);
        const y = cy + ring.r * Math.sin(a) * 0.45;
        if (Math.hypot(mx - x, my - y) < 22) {
          hoveredIdx = gi;
          tooltip.textContent = s.name;
          tooltip.style.left = (x - tooltip.offsetWidth / 2) + 'px';
          tooltip.style.top  = (y - 38) + 'px';
          tooltip.style.opacity = '1';
        }
        gi++;
      });
    });
    if (hoveredIdx < 0) tooltip.style.opacity = '0';
  });
  canvas.addEventListener('mouseleave', () => { hoveredIdx = -1; tooltip.style.opacity = '0'; });

  function draw() {
    requestAnimationFrame(draw);
    if (!dragActive) velocity *= 0.95;
    extraAngle += velocity;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Center glow
    const pulse = 0.5 + 0.5 * Math.sin(Date.now() * 0.0018);
    const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 70 + pulse * 10);
    cg.addColorStop(0, `rgba(56,189,248,${0.12 + pulse * 0.06})`);
    cg.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.arc(cx, cy, 70 + pulse * 10, 0, Math.PI * 2);
    ctx.fillStyle = cg;
    ctx.fill();

    // Orbit ellipses
    RINGS.forEach(ring => {
      ctx.beginPath();
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, 0.45);
      ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
      ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // Center node
    ctx.beginPath();
    ctx.arc(cx, cy, 38, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56,189,248,0.12)';
    ctx.strokeStyle = 'rgba(56,189,248,0.5)';
    ctx.lineWidth = 1.5;
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 8px Orbitron, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('REVATHI', cx, cy - 7);
    ctx.fillText('SKILLS', cx, cy + 7);

    // Skill nodes
    let gi = 0;
    RINGS.forEach(ring => {
      ring.skills.forEach((s, _i) => {
        angles[gi] += ring.speed;
        const a = angles[gi] + extraAngle;
        const x = cx + ring.r * Math.cos(a);
        const y = cy + ring.r * Math.sin(a) * 0.45;
        const isHov = hoveredIdx === gi;
        const r = isHov ? s.size * 1.7 : s.size;

        // Connection line
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = s.color + '18';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Glow
        if (isHov) {
          const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3);
          g.addColorStop(0, s.color + '60');
          g.addColorStop(1, 'transparent');
          ctx.beginPath();
          ctx.arc(x, y, r * 3, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.fill();
        }

        // Node
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = isHov ? s.color : s.color + 'cc';
        ctx.shadowBlur = isHov ? 20 : 8;
        ctx.shadowColor = s.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Label
        ctx.fillStyle = isHov ? '#fff' : 'rgba(255,255,255,0.65)';
        ctx.font = `${isHov ? 'bold 10' : '9'}px Space Grotesk, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(s.name, x, y + r + 5);

        gi++;
      });
    });
  }
  draw();
})();


/* ══════════════════════════════════════════
   7. CHART.JS DASHBOARD
══════════════════════════════════════════ */
(function initCharts() {
  if (typeof Chart === 'undefined') return;

  Chart.defaults.color = '#64748b';
  Chart.defaults.font.family = 'Space Grotesk';

  const grid = { color: 'rgba(255,255,255,0.05)', drawBorder: false };

  // Bar
  const barEl = document.getElementById('barChart');
  if (barEl) new Chart(barEl, {
    type: 'bar',
    data: {
      labels: ['Python','SQL','Power BI','NumPy/Pandas','Excel','ML','C'],
      datasets: [{
        label: '%',
        data: [85, 80, 82, 75, 78, 72, 70],
        backgroundColor: ['rgba(56,189,248,.8)','rgba(129,140,248,.8)','rgba(251,146,60,.8)','rgba(74,222,128,.8)','rgba(251,191,36,.8)','rgba(167,139,250,.8)','rgba(52,211,153,.8)'],
        borderRadius: 8, borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      animation: { duration: 1800, easing: 'easeOutQuart' },
      plugins: { legend: { display: false } },
      scales: {
        x: { grid, ticks: { color: '#475569' } },
        y: { grid, ticks: { color: '#475569' }, max: 100 }
      }
    }
  });

  // Doughnut
  const pieEl = document.getElementById('pieChart');
  if (pieEl) new Chart(pieEl, {
    type: 'doughnut',
    data: {
      labels: ['Python','Power BI','SQL','IoT','AI/ML'],
      datasets: [{
        data: [30, 25, 20, 12, 13],
        backgroundColor: ['rgba(56,189,248,.85)','rgba(251,146,60,.85)','rgba(129,140,248,.85)','rgba(74,222,128,.85)','rgba(167,139,250,.85)'],
        borderColor: 'rgba(3,7,18,.5)', borderWidth: 2,
      }]
    },
    options: {
      responsive: true,
      animation: { duration: 1800, animateRotate: true },
      plugins: { legend: { position: 'bottom', labels: { padding: 15, boxWidth: 12, color: '#64748b' } } },
      cutout: '68%'
    }
  });

  // Line
  const lineEl = document.getElementById('lineChart');
  if (lineEl) new Chart(lineEl, {
    type: 'line',
    data: {
      labels: ['Year 1','Year 2','Year 3','Year 4','Post Grad'],
      datasets: [
        { label:'Python Skills', data:[20,40,60,80,90], borderColor:'#38bdf8', backgroundColor:'rgba(56,189,248,.08)', tension:.45, fill:true, pointBackgroundColor:'#38bdf8', pointRadius:5 },
        { label:'Data Analytics', data:[10,25,50,72,85], borderColor:'#818cf8', backgroundColor:'rgba(129,140,248,.08)', tension:.45, fill:true, pointBackgroundColor:'#818cf8', pointRadius:5 },
        { label:'Project Complexity', data:[5,20,40,65,80], borderColor:'#fb923c', backgroundColor:'rgba(251,146,60,.08)', tension:.45, fill:true, pointBackgroundColor:'#fb923c', pointRadius:5 },
      ]
    },
    options: {
      responsive: true,
      animation: { duration: 2200, easing: 'easeInOutCubic' },
      plugins: { legend: { position: 'bottom', labels: { padding: 20, boxWidth: 12, color: '#64748b' } } },
      scales: {
        x: { grid, ticks: { color: '#475569' } },
        y: { grid, ticks: { color: '#475569' }, max: 100 }
      }
    }
  });
})();


/* ══════════════════════════════════════════
   8. SCROLL ANIMATIONS
══════════════════════════════════════════ */
(function initScrollFX() {
  // Section reveals
  const reveals = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const parent = entry.target.parentElement;
      const siblings = parent ? Array.from(parent.querySelectorAll('.reveal')) : [];
      const delay = siblings.indexOf(entry.target) * 120;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObs.unobserve(entry.target);
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => revealObs.observe(el));

  // Skill bars
  const barObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.bar-fill').forEach((bar, i) => {
        setTimeout(() => { bar.style.width = bar.dataset.width + '%'; }, i * 150);
      });
      barObs.unobserve(entry.target);
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.about-card').forEach(el => barObs.observe(el));

  // GSAP parallax
  if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to('#hero .hero-content', {
      y: 80, ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.utils.toArray('.section-title').forEach(el => {
      gsap.from(el, {
        clipPath: 'inset(0 100% 0 0)',
        duration: 1.2, ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 85%' }
      });
    });
  }
})();


/* ══════════════════════════════════════════
   9. PROJECT CARD MOUSE-TILT
══════════════════════════════════════════ */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width  - 0.5) * 18;
    const y = -((e.clientY - r.top) / r.height - 0.5) * 18;
    card.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg) translateZ(20px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});


/* ══════════════════════════════════════════
   10. CERT CARD 3D FLIP ON HOVER
══════════════════════════════════════════ */
document.querySelectorAll('.cert-card').forEach(card => {
  card.style.transition = 'all .5s cubic-bezier(0.23,1,0.32,1)';
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-10px) rotateY(8deg) rotateX(5deg)';
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});


/* ══════════════════════════════════════════
   11. NAVBAR & BACK-TO-TOP
══════════════════════════════════════════ */
(function initNav() {
  const nav   = document.getElementById('navbar');
  const bTop  = document.getElementById('backTop');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 60);
    bTop.classList.toggle('show', y > 400);

    let current = '';
    sections.forEach(s => { if (y >= s.offsetTop - 130) current = s.id; });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
  });

  bTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Hamburger
  const ham = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  ham && ham.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    Object.assign(navLinks.style, {
      display: open ? 'none' : 'flex',
      flexDirection: 'column',
      position: 'absolute',
      top: '70px', left: '0', right: '0',
      background: 'rgba(3,7,18,0.98)',
      padding: '1.5rem 6%',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      gap: '1.2rem'
    });
  });
})();


/* ══════════════════════════════════════════
   12. CONTACT FORM
══════════════════════════════════════════ */
document.getElementById('contactForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const suc = document.getElementById('form-success');
  btn.innerHTML = '<span>Sending...</span>';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '<span>Send Message ✦</span>';
    btn.disabled = false;
    suc.classList.remove('hidden');
    e.target.reset();
    setTimeout(() => suc.classList.add('hidden'), 4000);
  }, 1600);
});


/* ══════════════════════════════════════════
   13. AI CHATBOT
══════════════════════════════════════════ */
const CHAT_KNOWLEDGE = {
  greeting: ["Hi! I'm Revathi's AI assistant.", "Hello! How can I help you learn about Revathi?"],
  skills: `Revathi's key skills include:\n• 🐍 Python (scripting, automation, data processing)\n• 📊 Power BI (dashboards, DAX, data visualization)\n• 🗄️ SQL (queries, CRUD, data modeling)\n• 🔢 NumPy & Pandas (data analysis)\n• 🤖 Machine Learning & AI concepts\n• 📈 Excel (data analysis)\n• 💡 C programming\n• 🏗️ Data Structures & Algorithms\n• 📡 IoT (GSM, GPS, sensors)`,
  projects: `Revathi has worked on 2 key projects:\n\n📊 IPL Auction Analytics Dashboard\n→ Power BI + SQL | 1000+ player records (2013–2022)\n→ DAX measures, team spending, KPI tracking\n\n🚆 Railway Track Crack Detection System\n→ IoT: IR/Ultrasonic sensors + GSM + GPS\n→ Real-time alerts to authorities with location data`,
  experience: `Revathi has completed 2 internships:\n\n🐍 Python Intern @ Great Learning\n→ Automation scripts, file handling, CRUD with SQL\n\n📊 Data Analyst Intern @ Edu Skills\n→ Power BI dashboards, trend analysis, insight generation`,
  education: `🎓 B.Tech in Electrical & Electronics Engineering\n📍 Baba Institute of Technology and Sciences\n📅 2021 – 2025\n🏆 CGPA: 7.95 / 10.0`,
  certifications: `Revathi holds 4 certifications:\n🤖 GenAI Powered Data Analytics — TATA\n🐍 Python Certification — Great Learning\n🔐 Cyber Security — Edu Skills\n📡 Internet of Things — CEMS Academy`,
  contact: `You can reach Revathi at:\n✉️ revathimarisa45@gmail.com\n📱 +91 9866139513\n💼 linkedin.com/in/revathi-marisa-4409ba2ba`,
  about: `Revathi is an EEE graduate passionate about data analytics, Python, and intelligent systems. She combines engineering fundamentals with modern data skills to build insightful dashboards and smart solutions. She's detail-oriented, adaptable, and eager to grow in data-driven roles.`,
  hire: `Revathi is currently available for opportunities! She's an ideal fit for:\n→ Data Analyst roles\n→ Python Developer positions\n→ Business Intelligence roles\n→ Entry-level ML/AI positions\n\nContact her at revathimarisa45@gmail.com or +91 9866139513`,
};

function getResponse(msg) {
  const m = msg.toLowerCase();
  if (/skill|python|sql|power|bi|numpy|pandas|excel|ml|machine|learn|c\b|dsa|algorithm/i.test(m))
    return CHAT_KNOWLEDGE.skills;
  if (/project|ipl|railway|track|crack|dashboard|auction/i.test(m))
    return CHAT_KNOWLEDGE.projects;
  if (/intern|experience|work|great learning|edu skill/i.test(m))
    return CHAT_KNOWLEDGE.experience;
  if (/edu|degree|cgpa|grade|college|institute|baba/i.test(m))
    return CHAT_KNOWLEDGE.education;
  if (/cert|certif|tata|genai|cyber|iot|internet/i.test(m))
    return CHAT_KNOWLEDGE.certifications;
  if (/contact|email|phone|linkedin|reach|connect/i.test(m))
    return CHAT_KNOWLEDGE.contact;
  if (/hire|job|opportunit|availab|recruit|position|role/i.test(m))
    return CHAT_KNOWLEDGE.hire;
  if (/about|who|tell me|describe|background|overview/i.test(m))
    return CHAT_KNOWLEDGE.about;
  if (/hello|hi|hey|greet/i.test(m))
    return "Hi there! 👋 I'm here to tell you all about Marisa Revathi. You can ask me about her skills, projects, experience, education, or how to contact her!";
  return "I can tell you about Revathi's **skills**, **projects**, **work experience**, **education**, **certifications**, or how to **contact** her. What would you like to know? 😊";
}

let chatOpen = false;

window.toggleChat = function() {
  chatOpen = !chatOpen;
  const win = document.getElementById('chatbot-window');
  win.classList.toggle('chatbot-hidden', !chatOpen);
  win.classList.toggle('chatbot-visible', chatOpen);
  if (chatOpen) document.getElementById('chatInput')?.focus();
};

function appendMessage(text, isBot) {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `chat-msg ${isBot ? 'bot-msg' : 'user-msg'}`;
  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  // Support basic line breaks and bold
  bubble.innerHTML = text.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  div.appendChild(bubble);
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return div;
}

function showTyping() {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg bot-msg typing-indicator';
  div.innerHTML = `<div class="msg-bubble"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return div;
}

window.sendChat = function() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  input.value = '';

  // Remove suggestions
  document.querySelector('.chat-suggestions')?.remove();

  appendMessage(msg, false);
  const typing = showTyping();

  setTimeout(() => {
    typing.remove();
    const response = getResponse(msg);
    appendMessage(response, true);
  }, 900 + Math.random() * 600);
};

window.sendSuggestion = function(btn) {
  const text = btn.textContent;
  document.querySelector('.chat-suggestions')?.remove();
  const input = document.getElementById('chatInput');
  input.value = text;
  sendChat();
};

/* ══════════════════════════════════════════
   CINEMATIC INTRO — particles + typewriter
══════════════════════════════════════════ */
(function initIntro() {
  const overlay   = document.getElementById('intro-overlay');
  const enterBtn  = document.getElementById('introEnterBtn');
  const skipBtn   = document.getElementById('introSkip');
  const nameEl    = document.getElementById('introName');
  const taglineEl = document.getElementById('introTagline');
  const canvas    = document.getElementById('intro-canvas');

  if (!overlay) return;
  document.body.classList.add('intro-active');

  /* ── Particle canvas for intro ── */
  if (canvas && typeof THREE !== 'undefined') {
    const scene    = new THREE.Scene();
    const camera   = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    camera.position.z = 5;

    function makeCloud(count, color, spread) {
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count * 3; i++) pos[i] = (Math.random() - 0.5) * spread;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const m = new THREE.PointsMaterial({ color, size: 0.016, transparent: true, opacity: 0.7 });
      return new THREE.Points(g, m);
    }
    const c1 = makeCloud(1200, 0x38bdf8, 18);
    const c2 = makeCloud(600,  0x818cf8, 14);
    scene.add(c1, c2);

    let frame;
    function loop() {
      frame = requestAnimationFrame(loop);
      c1.rotation.y += 0.0006; c1.rotation.x += 0.0002;
      c2.rotation.y -= 0.0004; c2.rotation.x += 0.0003;
      renderer.render(scene, camera);
    }
    loop();

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    overlay._stopParticles = () => { cancelAnimationFrame(frame); renderer.dispose(); };
  }

  /* ── Typewriter for name ── */
  function typeWrite(el, text, speed, cb) {
    let i = 0;
    const t = setInterval(() => {
      el.textContent += text[i++];
      if (i >= text.length) { clearInterval(t); if (cb) cb(); }
    }, speed);
  }

  // Start name after ring animation (1.8s delay)
  setTimeout(() => {
    typeWrite(nameEl, 'MARISA REVATHI', 80, () => {
      setTimeout(() => {
        typeWrite(taglineEl, 'Data Analyst · Python Developer · EEE Graduate', 45);
      }, 200);
    });
  }, 1700);

  /* ── Dismiss function ── */
  function dismissIntro() {
    overlay._stopParticles && overlay._stopParticles();
    overlay.classList.add('fade-out');
    document.body.classList.remove('intro-active');
    setTimeout(() => {
      overlay.style.display = 'none';
    }, 1100);
  }

  enterBtn.addEventListener('click', dismissIntro);
  skipBtn.addEventListener('click',  dismissIntro);

  // Auto-dismiss after 10s
  setTimeout(dismissIntro, 10000);
})();
