/**
 * Lightweight interactive 2D platformer sketch inside the hero frame.
 * Demonstrates classic Unity 2D game-feel patterns:
 * coyote time, jump buffering, variable jump height, landing squash & stretch,
 * and pooled dust puffs — kept calm and restrained to match the viewport palette.
 */
(function () {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const pauseBtn = document.getElementById("canvasPauseBtn");
  const resetBtn = document.getElementById("canvasResetBtn");

  const W = 520;
  const H = 330;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const colors = {
    bg: "#0E161C",
    grid: "rgba(41, 59, 71, 0.36)",
    platform: "#1F303C",
    platformEdge: "#4A6678",
    goalBeacon: "#56B4D3",
    diamond: "#E8A838",
    diamondGlow: "rgba(232, 168, 56, 0.22)",
    player: "#EDF1F3",
    visor: "#121B22",
    scarf: "#E8A838",
    dust: "rgba(237, 241, 243, 0.5)",
    shadow: "rgba(0, 0, 0, 0.35)"
  };

  const platforms = [
    { x: 0, y: 292, w: 520, h: 42 },
    { x: 64, y: 222, w: 120, h: 14 },
    { x: 228, y: 168, w: 112, h: 14 },
    { x: 368, y: 214, w: 108, h: 14 },
    { x: 118, y: 112, w: 92, h: 14 }
  ];

  const baseTokens = [
    { x: 124, y: 196 },
    { x: 284, y: 142 },
    { x: 422, y: 188 },
    { x: 164, y: 86 }
  ];

  const keys = { left: false, right: false, jumpHeld: false };
  let paused = false;
  let clock = 0;
  let tokens = [];
  let dust = [];
  let trail = [];
  let collectedCount = 0;
  let respawnTimer = 0;
  let lastTime = 0;
  let rafId = 0;

  const player = {
    x: 78,
    y: 262,
    w: 22,
    h: 28,
    vx: 0,
    vy: 0,
    facing: 1,
    grounded: true,
    coyoteTimer: 0,
    jumpBuffer: 0,
    scaleX: 1,
    scaleY: 1
  };

  function spawnDust(x, y, count) {
    for (let i = 0; i < count; i++) {
      dust.push({
        x: x + (Math.random() - 0.5) * 14,
        y,
        vx: (Math.random() - 0.5) * 58,
        vy: -14 - Math.random() * 34,
        life: 0.28 + Math.random() * 0.22,
        maxLife: 0.5,
        size: 2.5 + Math.random() * 2.5
      });
    }
  }

  function resetState() {
    player.x = 78;
    player.y = 292 - player.h;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    player.grounded = true;
    player.coyoteTimer = 0;
    player.jumpBuffer = 0;
    player.scaleX = 1;
    player.scaleY = 1;
    tokens = baseTokens.map((t, i) => ({ x: t.x, y: t.y, collected: false, phase: i * 1.4 }));
    dust = [];
    trail = [];
    collectedCount = 0;
    respawnTimer = 0;
    draw();
  }

  function triggerJumpInput() {
    player.jumpBuffer = 0.12;
  }

  function step(dt) {
    clock += dt;

    const moveDir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    const maxSpeed = 205;
    const accel = player.grounded ? 1900 : 1250;
    const friction = player.grounded ? 1750 : 520;

    if (moveDir !== 0) {
      player.vx += moveDir * accel * dt;
      if (Math.abs(player.vx) > maxSpeed) player.vx = maxSpeed * Math.sign(player.vx);
      player.facing = moveDir;
    } else {
      const decel = friction * dt;
      if (Math.abs(player.vx) <= decel) player.vx = 0;
      else player.vx -= Math.sign(player.vx) * decel;
    }

    // Coyote time + jump buffering
    if (player.grounded) {
      player.coyoteTimer = 0.11;
    } else {
      player.coyoteTimer = Math.max(0, player.coyoteTimer - dt);
    }

    if (player.jumpBuffer > 0) {
      player.jumpBuffer = Math.max(0, player.jumpBuffer - dt);
    }

    if (player.jumpBuffer > 0 && player.coyoteTimer > 0) {
      player.vy = -445;
      player.grounded = false;
      player.coyoteTimer = 0;
      player.jumpBuffer = 0;
      player.scaleX = 0.78;
      player.scaleY = 1.24;
      spawnDust(player.x + player.w / 2, player.y + player.h, 5);
    }

    // Variable jump height cut
    if (!keys.jumpHeld && player.vy < -170) {
      player.vy *= Math.pow(0.45, dt * 10);
    }

    const gravity = player.vy > 0 ? 1280 : 1040;
    player.vy = Math.min(680, player.vy + gravity * dt);

    // Horizontal integrate + bounds
    player.x += player.vx * dt;
    if (player.x < 10) {
      player.x = 10;
      player.vx = 0;
    } else if (player.x + player.w > W - 10) {
      player.x = W - 10 - player.w;
      player.vx = 0;
    }

    // Vertical integrate + one-way elevated platform landing
    const prevBottom = player.y + player.h;
    const wasGrounded = player.grounded;
    player.y += player.vy * dt;
    player.grounded = false;

    for (let i = 0; i < platforms.length; i++) {
      const p = platforms[i];
      const overlapsX = player.x + player.w - 3 > p.x && player.x + 3 < p.x + p.w;
      const landed =
        overlapsX &&
        player.vy >= 0 &&
        prevBottom <= p.y + 8 &&
        player.y + player.h >= p.y;

      if (landed) {
        player.y = p.y - player.h;
        if (!wasGrounded && player.vy > 140) {
          player.scaleX = 1.22;
          player.scaleY = 0.8;
          spawnDust(player.x + player.w / 2, p.y, 4);
        }
        player.vy = 0;
        player.grounded = true;
      }
    }

    // Ease squash & stretch back to rest
    const ease = Math.min(1, dt * 14);
    player.scaleX += (1 - player.scaleX) * ease;
    player.scaleY += (1 - player.scaleY) * ease;

    // Collect keyframe diamonds
    const px = player.x + player.w / 2;
    const py = player.y + player.h / 2;
    let remaining = 0;
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (!t.collected) {
        const dx = px - t.x;
        const dy = py - (t.y + Math.sin(clock * 3 + t.phase) * 3);
        if (dx * dx + dy * dy < 400) {
          t.collected = true;
          collectedCount += 1;
          spawnDust(t.x, t.y, 6);
        } else {
          remaining += 1;
        }
      }
    }

    if (remaining === 0) {
      respawnTimer += dt;
      if (respawnTimer > 1.2) {
        respawnTimer = 0;
        collectedCount = 0;
        tokens.forEach((t) => {
          t.collected = false;
        });
      }
    }

    // Scarf ribbon trail
    trail.unshift({ x: player.x + player.w / 2 - player.facing * 6, y: player.y + 11 });
    if (trail.length > 7) trail.pop();

    // Update dust particles
    for (let i = dust.length - 1; i >= 0; i--) {
      const d = dust[i];
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.life -= dt;
      if (d.life <= 0) dust.splice(i, 1);
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle viewport coordinate grid
    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 26; x < W; x += 40) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, H);
    }
    for (let y = 26; y < H; y += 40) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(W, y + 0.5);
    }
    ctx.stroke();

    // Faint origin axis crosshairs (Unity Scene view nod)
    ctx.strokeStyle = "rgba(86, 180, 211, 0.16)";
    ctx.beginPath();
    ctx.moveTo(0, 292.5);
    ctx.lineTo(W, 292.5);
    ctx.stroke();

    // Subtle origin beacon on floor
    ctx.fillStyle = colors.goalBeacon;
    ctx.globalAlpha = 0.7;
    ctx.fillRect(42, 286, 20, 6);
    ctx.globalAlpha = 1;

    // Platforms
    for (let i = 0; i < platforms.length; i++) {
      const p = platforms[i];
      ctx.fillStyle = colors.platform;
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.fillStyle = colors.platformEdge;
      ctx.fillRect(p.x, p.y, p.w, 2);
    }

    // Collectible keyframe diamonds
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (t.collected) continue;
      const bob = reducedMotion ? 0 : Math.sin(clock * 3 + t.phase) * 3.5;
      const cy = t.y + bob;

      ctx.fillStyle = colors.diamondGlow;
      ctx.beginPath();
      ctx.arc(t.x, cy, 13, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(t.x, cy);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = colors.diamond;
      ctx.fillRect(-5.5, -5.5, 11, 11);
      ctx.restore();
    }

    // Dust puffs
    for (let i = 0; i < dust.length; i++) {
      const d = dust[i];
      ctx.globalAlpha = Math.max(0, d.life / d.maxLife);
      ctx.fillStyle = colors.dust;
      ctx.fillRect(d.x - d.size / 2, d.y - d.size / 2, d.size, d.size);
    }
    ctx.globalAlpha = 1;

    // Scarf trail
    for (let i = 0; i < trail.length; i++) {
      const pt = trail[i];
      const alpha = (1 - i / trail.length) * 0.72;
      const sz = Math.max(2, 6 - i * 0.55);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = colors.scarf;
      ctx.fillRect(pt.x - i * player.facing * 2.2 - sz / 2, pt.y + i * 0.5 - sz / 2, sz, sz);
    }
    ctx.globalAlpha = 1;

    // Player shadow when near surface
    if (player.grounded) {
      ctx.fillStyle = colors.shadow;
      ctx.fillRect(player.x + 2, player.y + player.h - 2, player.w - 4, 4);
    }

    // Player body with bottom-anchored squash & stretch
    const breathe = reducedMotion || Math.abs(player.vx) > 5 || !player.grounded ? 0 : Math.sin(clock * 2.8) * 0.6;
    const drawW = player.w * player.scaleX;
    const drawH = player.h * player.scaleY + breathe;
    const drawX = player.x + (player.w - drawW) / 2;
    const drawY = player.y + (player.h - drawH);

    ctx.fillStyle = colors.player;
    ctx.fillRect(drawX, drawY, drawW, drawH);

    // Visor / eyes
    const eyeOffsetX = player.facing > 0 ? drawW - 9 : 4;
    ctx.fillStyle = colors.visor;
    ctx.fillRect(drawX + eyeOffsetX, drawY + 7, 5, 4);

    // Minimal diegetic pip counter (top corner inside viewport, no heavy HUD)
    const startX = W - 64;
    for (let i = 0; i < tokens.length; i++) {
      ctx.fillStyle = tokens[i].collected ? colors.diamond : "rgba(74, 102, 120, 0.5)";
      ctx.save();
      ctx.translate(startX + i * 14, 18);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-3.2, -3.2, 6.4, 6.4);
      ctx.restore();
    }
  }

  function loop(now) {
    if (!lastTime) lastTime = now;
    const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;

    if (!paused) {
      step(dt);
      draw();
    }
    rafId = window.requestAnimationFrame(loop);
  }

  // Keyboard controls scoped carefully so normal page scrolling isn't hijacked
  function handleKeyDown(e) {
    if (document.activeElement !== canvas) return;
    const code = e.code;
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "Space"].includes(code)) {
      e.preventDefault();
    }
    if (code === "ArrowLeft" || code === "KeyA") keys.left = true;
    if (code === "ArrowRight" || code === "KeyD") keys.right = true;
    if (code === "Space" || code === "ArrowUp" || code === "KeyW") {
      if (!keys.jumpHeld) triggerJumpInput();
      keys.jumpHeld = true;
    }
  }

  function handleKeyUp(e) {
    const code = e.code;
    if (code === "ArrowLeft" || code === "KeyA") keys.left = false;
    if (code === "ArrowRight" || code === "KeyD") keys.right = false;
    if (code === "Space" || code === "ArrowUp" || code === "KeyW") {
      keys.jumpHeld = false;
    }
  }

  // Pointer / tap support: focus canvas, hop, and nudge gently toward tap x-position
  let pointerTimer = 0;
  canvas.addEventListener("pointerdown", (e) => {
    canvas.focus({ preventScroll: true });
    const rect = canvas.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * W;
    const center = player.x + player.w / 2;

    if (Math.abs(clickX - center) > 22) {
      keys.left = clickX < center;
      keys.right = clickX > center;
      window.clearTimeout(pointerTimer);
      pointerTimer = window.setTimeout(() => {
        keys.left = false;
        keys.right = false;
      }, 360);
    }

    keys.jumpHeld = true;
    triggerJumpInput();
    window.setTimeout(() => {
      keys.jumpHeld = false;
    }, 220);

    if (reducedMotion && !rafId) {
      step(0.016);
      draw();
    }
  });

  canvas.addEventListener("blur", () => {
    keys.left = false;
    keys.right = false;
    keys.jumpHeld = false;
  });

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);

  if (pauseBtn) {
    pauseBtn.addEventListener("click", () => {
      paused = !paused;
      const heroCopy = window.SITE_DATA.copy.hero;
      pauseBtn.textContent = paused ? heroCopy.canvasResume : heroCopy.canvasPause;
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      resetState();
    });
  }

  resetState();

  if (!reducedMotion) {
    rafId = window.requestAnimationFrame(loop);
  } else {
    paused = true;
    if (pauseBtn) {
      pauseBtn.textContent = window.SITE_DATA.copy.hero.canvasResume;
      pauseBtn.addEventListener("click", () => {
        if (!paused && !rafId) {
          lastTime = 0;
          rafId = window.requestAnimationFrame(loop);
        }
      });
    }
  }
})();
