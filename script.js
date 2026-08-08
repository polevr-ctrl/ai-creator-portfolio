/* ========================================
   SCRIPT-ADDON.JS — FIRE CHARACTER & FLAME TRAILS
   Add to your existing script.js
======================================== */

// ─── 1. FIRE CHARACTER CANVAS DRAWING ──────────────────────────────
const fireCharacterCanvas = document.getElementById('fire-character-canvas');
if (fireCharacterCanvas) {
  const ctx = fireCharacterCanvas.getContext('2d');
  let animationTime = 0;

  function drawFireCharacter() {
    const w = fireCharacterCanvas.width;
    const h = fireCharacterCanvas.height;

    ctx.clearRect(0, 0, w, h);

    // ─── Head / Helmet ───
    const headX = w / 2;
    const headY = h * 0.15;
    const headRadius = 50;

    // Helmet (черный)
    ctx.fillStyle = '#1a1a1a';
    ctx.beginPath();
    ctx.arc(headX, headY, headRadius, 0, Math.PI * 2);
    ctx.fill();

    // Helmet outline
    ctx.strokeStyle = 'rgba(255, 92, 0, 0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // ─── FLAME ON HEAD ───
    drawFlamesOnHead(headX, headY, headRadius);

    // ─── Body ───
    const bodyX = w / 2;
    const bodyY = h * 0.4;

    // Jacket (черный пиджак)
    ctx.fillStyle = '#0d0d0d';
    ctx.fillRect(bodyX - 60, bodyY - 40, 120, 100);

    // Shirt (белая рубашка)
    ctx.fillStyle = '#e8e8e8';
    ctx.fillRect(bodyX - 35, bodyY - 10, 70, 50);

    // Tie (галстук оранжевый)
    ctx.fillStyle = '#FF5C00';
    ctx.fillRect(bodyX - 8, bodyY - 25, 16, 40);

    // ─── FLAMES ON SHOULDERS ───
    drawShoulderFlames(bodyX - 65, bodyY - 30);  // Left shoulder
    drawShoulderFlames(bodyX + 65, bodyY - 30, true); // Right shoulder

    animationTime++;
    requestAnimationFrame(drawFireCharacter);
  }

  function drawFlamesOnHead(cx, cy, radius) {
    const flameCount = 5;
    const baseHeight = 100;

    for (let i = 0; i < flameCount; i++) {
      const angle = (i / flameCount) * Math.PI - Math.PI / 2;
      const startX = cx + Math.cos(angle) * radius;
      const startY = cy - Math.sin(angle) * radius - 20;

      const wave = Math.sin(animationTime * 0.08 + i * 0.5) * 20;
      const wave2 = Math.cos(animationTime * 0.06 + i * 0.5) * 15;

      const gradient = ctx.createLinearGradient(startX, startY, startX + wave, startY - baseHeight);
      gradient.addColorStop(0, 'rgba(255, 200, 0, 0.9)');
      gradient.addColorStop(0.4, 'rgba(255, 100, 0, 0.7)');
      gradient.addColorStop(1, 'rgba(255, 50, 0, 0)');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(startX - 12, startY);
      ctx.quadraticCurveTo(startX - 20 + wave, startY - 50 + wave2, startX - 10, startY - baseHeight);
      ctx.quadraticCurveTo(startX + 20 + wave, startY - 50 + wave2, startX + 12, startY);
      ctx.fill();

      // Glow
      ctx.shadowColor = 'rgba(255, 92, 0, 0.6)';
      ctx.shadowBlur = 15;
      ctx.strokeStyle = 'rgba(255, 140, 0, 0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.shadowColor = 'transparent';
    }
  }

  function drawShoulderFlames(shoulderX, shoulderY, isRight = false) {
    const direction = isRight ? 1 : -1;
    const flameCount = 3;
    const baseHeight = 60;

    for (let i = 0; i < flameCount; i++) {
      const yOffset = i * 15;
      const wave = Math.sin(animationTime * 0.1 + i * 0.3) * 12;
      const wave2 = Math.cos(animationTime * 0.07 + i * 0.3) * 8;

      const gradient = ctx.createLinearGradient(
        shoulderX,
        shoulderY + yOffset,
        shoulderX + direction * 35,
        shoulderY + yOffset - baseHeight
      );
      gradient.addColorStop(0, 'rgba(255, 180, 0, 0.8)');
      gradient.addColorStop(0.5, 'rgba(255, 80, 0, 0.6)');
      gradient.addColorStop(1, 'rgba(255, 30, 0, 0)');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(shoulderX, shoulderY + yOffset);
      ctx.quadraticCurveTo(
        shoulderX + direction * (18 + wave),
        shoulderY + yOffset - 30 + wave2,
        shoulderX + direction * (28 + wave / 2),
        shoulderY + yOffset - baseHeight
      );
      ctx.quadraticCurveTo(
        shoulderX + direction * (12 + wave),
        shoulderY + yOffset - 25 + wave2,
        shoulderX,
        shoulderY + yOffset
      );
      ctx.fill();
    }
  }

  // Start animation
  drawFireCharacter();
}

// ─── 2. FLAME TRAILS ANIMATION (спускаются при скроле) ──────────────
const flameTrails = document.getElementById('flame-trails');
const flamePaths = document.querySelectorAll('.flame-path');
let flamesActivated = false;

function activateFlameTrails() {
  if (flamesActivated) return;
  flamesActivated = true;

  flameTrails.classList.add('active');

  flamePaths.forEach((path, index) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;

    // Animate stroke drawing
    let start = performance.now();
    function animate(now) {
      const progress = Math.min((now - start) / 2000, 1);
      path.style.strokeDashoffset = length * (1 - progress);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }
    setTimeout(() => requestAnimationFrame(animate), index * 200);
  });
}

// Trigger flame trails when scrolling to problems section
const problemsSection = document.getElementById('problems');
if (problemsSection) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        activateFlameTrails();
      }
    });
  }, { threshold: 0.3 });

  observer.observe(problemsSection);
}

// ─── 3. FIRE CARDS REVEAL ANIMATION ──────────────────────────────────
const fireCards = document.querySelectorAll('.fire-card');

fireCards.forEach((card, index) => {
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, index * 150);
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  cardObserver.observe(card);
});

console.log('🔥 Fire Character & Flame Trails Activated!');

