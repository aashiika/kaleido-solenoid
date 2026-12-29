const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const phaseBadge = document.getElementById('phaseBadge');
const objectiveText = document.getElementById('objectiveText');
const introOverlay = document.getElementById('introOverlay');
const startBtn = document.getElementById('startBtn');
const btnPhase1 = document.getElementById('btnPhase1');
const btnPhase2 = document.getElementById('btnPhase2');

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener('resize', () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const keys = new Set();
const mouse = { x: width / 2, y: height / 2 };

let currentPhase = 1;
let started = false;
let movedDistance = 0;
let pulseCount = 0;

const player = {
  x: width / 2,
  y: height * 0.72,
  vx: 0,
  vy: 0,
  radius: 14,
  angle: -Math.PI / 2,
  trail: []
};

const pulses = [];
const particles = [];

// Phase 2: Stained-glass rose window state
const roseWindow = {
  rings: [
    { radius: 75, petals: 8, rotation: 0, speed: 0.0025, lit: new Array(8).fill(false) },
    { radius: 145, petals: 12, rotation: 0, speed: -0.0018, lit: new Array(12).fill(false) },
    { radius: 220, petals: 16, rotation: 0, speed: 0.0012, lit: new Array(16).fill(false) }
  ],
  palette: ['#ff4d6d', '#ff9e00', '#ffd166', '#06d6a0', '#4cc9f0', '#9d4edd']
};

function setPhase(phase) {
  currentPhase = phase;
  btnPhase1.classList.toggle('active', phase === 1);
  btnPhase2.classList.toggle('active', phase === 2);

  if (phase === 1) {
    phaseBadge.textContent = 'PHASE 1: INTRODUCTION & CONTROLS';
    objectiveText.textContent = 'Move with WASD / Arrows · Aim with Mouse · Pulse with Space';
  } else {
    phaseBadge.textContent = 'PHASE 2: STAINED-GLASS ROSE WINDOW';
    objectiveText.textContent = 'Pulse near the Rose Window petals to illuminate the sacred glass';
  }
}

startBtn.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
});

btnPhase1.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(1);
});

btnPhase2.addEventListener('click', () => {
  started = true;
  introOverlay.classList.add('hidden');
  setPhase(2);
});

window.addEventListener('keydown', (e) => {
  keys.add(e.key.toLowerCase());
  if (e.code === 'Space' && started) {
    e.preventDefault();
    emitPulse();
  }
});

window.addEventListener('keyup', (e) => {
  keys.delete(e.key.toLowerCase());
});

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener('mousedown', () => {
  if (started) emitPulse();
});

function emitPulse() {
  pulseCount++;
  pulses.push({
    x: player.x,
    y: player.y,
    radius: player.radius,
    maxRadius: currentPhase === 1 ? 140 : 190,
    alpha: 1
  });

  for (let i = 0; i < 14; i++) {
    const a = (Math.PI * 2 * i) / 14;
    particles.push({
      x: player.x,
      y: player.y,
      vx: Math.cos(a) * (1.8 + Math.random() * 2.2),
      vy: Math.sin(a) * (1.8 + Math.random() * 2.2),
      life: 1,
      color: currentPhase === 1 ? '#9ec0ff' : '#ffd166'
    });
  }

  if (currentPhase === 2) {
    illuminateRosePetals(player.x, player.y, 170);
  }
}

function illuminateRosePetals(px, py, range) {
  const cx = width / 2;
  const cy = height / 2;

  roseWindow.rings.forEach((ring) => {
    const step = (Math.PI * 2) / ring.petals;
    for (let i = 0; i < ring.petals; i++) {
      const angle = ring.rotation + i * step;
      const petalX = cx + Math.cos(angle) * ring.radius;
      const petalY = cy + Math.sin(angle) * ring.radius;
      const dist = Math.hypot(px - petalX, py - petalY);
      if (dist < range) {
        ring.lit[i] = true;
      }
    }
  });
}

function update() {
  if (started) {
    const accel = 0.55;
    if (keys.has('w') || keys.has('arrowup')) player.vy -= accel;
    if (keys.has('s') || keys.has('arrowdown')) player.vy += accel;
    if (keys.has('a') || keys.has('arrowleft')) player.vx -= accel;
    if (keys.has('d') || keys.has('arrowright')) player.vx += accel;
  }

  player.vx *= 0.88;
  player.vy *= 0.88;

  const prevX = player.x;
  const prevY = player.y;
  player.x = Math.max(player.radius, Math.min(width - player.radius, player.x + player.vx));
  player.y = Math.max(player.radius, Math.min(height - player.radius, player.y + player.vy));

  movedDistance += Math.hypot(player.x - prevX, player.y - prevY);
  player.angle = Math.atan2(mouse.y - player.y, mouse.x - player.x);

  player.trail.push({ x: player.x, y: player.y });
  if (player.trail.length > 18) player.trail.shift();

  // Auto-advance from Phase 1 to Phase 2 once basic controls are demonstrated
  if (currentPhase === 1 && movedDistance > 220 && pulseCount >= 2) {
    setPhase(2);
  }

  for (let i = pulses.length - 1; i >= 0; i--) {
    const p = pulses[i];
    p.radius += 5.5;
    p.alpha = 1 - p.radius / p.maxRadius;
    if (p.alpha <= 0) pulses.splice(i, 1);
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.life -= 0.025;
    if (pt.life <= 0) particles.splice(i, 1);
  }

  if (currentPhase === 2) {
    roseWindow.rings.forEach((ring) => {
      ring.rotation += ring.speed;
    });
  }
}

function drawRoseWindow() {
  const cx = width / 2;
  const cy = height / 2;

  // Outer cathedral stone frame
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  ctx.arc(0, 0, 260, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(180, 195, 235, 0.22)';
  ctx.lineWidth = 10;
  ctx.stroke();

  let litCount = 0;
  let totalPetals = 0;

  roseWindow.rings.forEach((ring, rIdx) => {
    const step = (Math.PI * 2) / ring.petals;
    for (let i = 0; i < ring.petals; i++) {
      totalPetals++;
      const isLit = ring.lit[i];
      if (isLit) litCount++;

      const angle = ring.rotation + i * step;
      const color = roseWindow.palette[(i + rIdx * 2) % roseWindow.palette.length];

      ctx.save();
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(ring.radius - 32, 0);
      ctx.quadraticCurveTo(ring.radius, -18, ring.radius + 32, 0);
      ctx.quadraticCurveTo(ring.radius, 18, ring.radius - 32, 0);
      ctx.closePath();

      ctx.fillStyle = isLit ? color : 'rgba(255, 255, 255, 0.04)';
      ctx.globalAlpha = isLit ? 0.78 : 1;
      ctx.fill();

      ctx.globalAlpha = 1;
      ctx.strokeStyle = isLit ? '#ffffff' : 'rgba(150, 170, 220, 0.25)';
      ctx.lineWidth = isLit ? 2 : 1.2;
      ctx.stroke();
      ctx.restore();
    }
  });

  // Center oculus
  ctx.beginPath();
  ctx.arc(0, 0, 32, 0, Math.PI * 2);
  ctx.fillStyle = litCount === totalPetals ? '#fde047' : 'rgba(158, 192, 255, 0.15)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.restore();

  if (litCount === totalPetals) {
    objectiveText.textContent = 'Rose Window Illuminated! All 36 stained-glass petals resonate.';
  } else {
    objectiveText.textContent = `Rose Window Resonance: ${litCount} / ${totalPetals} petals lit (Pulse near petals)`;
  }
}

function drawPlayer() {
  // Aiming light beam
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(player.x, player.y);
  ctx.lineTo(
    player.x + Math.cos(player.angle) * 120,
    player.y + Math.sin(player.angle) * 120
  );
  const grad = ctx.createLinearGradient(
    player.x,
    player.y,
    player.x + Math.cos(player.angle) * 120,
    player.y + Math.sin(player.angle) * 120
  );
  grad.addColorStop(0, 'rgba(158, 192, 255, 0.6)');
  grad.addColorStop(1, 'rgba(158, 192, 255, 0)');
  ctx.strokeStyle = grad;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.restore();

  // Trail
  for (let i = 0; i < player.trail.length; i++) {
    const t = player.trail[i];
    const ratio = i / player.trail.length;
    ctx.beginPath();
    ctx.arc(t.x, t.y, player.radius * ratio * 0.7, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(122, 162, 255, ${ratio * 0.25})`;
    ctx.fill();
  }

  // Core orb
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.radius, 0, Math.PI * 2);
  ctx.fillStyle = '#e0ecff';
  ctx.shadowColor = '#7aa2ff';
  ctx.shadowBlur = 18;
  ctx.fill();
  ctx.shadowBlur = 0;
}

function draw() {
  ctx.fillStyle = '#07080f';
  ctx.fillRect(0, 0, width, height);

  if (currentPhase === 2) {
    drawRoseWindow();
  }

  pulses.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(158, 192, 255, ${p.alpha})`;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  });

  particles.forEach((pt) => {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = pt.color;
    ctx.globalAlpha = pt.life;
    ctx.fill();
    ctx.globalAlpha = 1;
  });

  drawPlayer();
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

loop();
