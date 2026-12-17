// Shared procedural live game-world backdrops so UIs are judged over realistic motion & luminance contrast

export function startTacticalBackdrop(canvas, opts = {}) {
  const ctx = canvas.getContext('2d');
  let raf = 0;
  let t = 0;
  let flash = 0;
  let recoil = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(320, Math.floor(rect.width * dpr));
    canvas.height = Math.max(200, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  const render = () => {
    t += 0.014;
    flash *= 0.88;
    recoil *= 0.82;

    const w = canvas.getBoundingClientRect().width || 600;
    const h = canvas.getBoundingClientRect().height || 400;
    const swayX = Math.sin(t * 0.7) * 14;
    const swayY = Math.cos(t * 0.5) * 6 - recoil * 10;

    // Bright overcast daylight sky + dark tactical industrial ground (real HUD contrast stress test!)
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.55);
    sky.addColorStop(0, '#8ba0ad');
    sky.addColorStop(0.55, '#c4cdd1');
    sky.addColorStop(1, '#dfe3df');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h * 0.55);

    // Sun glare patch upper-left/center (tests HUD readability over high luminance)
    const glare = ctx.createRadialGradient(w * 0.32 + swayX, h * 0.18 + swayY, 10, w * 0.32 + swayX, h * 0.18 + swayY, w * 0.42);
    glare.addColorStop(0, 'rgba(255, 250, 236, 0.72)');
    glare.addColorStop(1, 'rgba(255, 250, 236, 0)');
    ctx.fillStyle = glare;
    ctx.fillRect(0, 0, w, h * 0.65);

    // Distant brutalist industrial skyline silhouettes
    ctx.fillStyle = '#5f6c74';
    const horizon = h * 0.52 + swayY * 0.4;
    ctx.beginPath();
    ctx.moveTo(0, horizon + 40);
    for (let x = 0; x <= w + 40; x += 28) {
      const seed = Math.sin((x + swayX * 1.4) * 0.032) * 18 + Math.cos(x * 0.09) * 10;
      const step = Math.floor(seed / 6) * 6;
      ctx.lineTo(x, horizon - 20 - Math.abs(step));
    }
    ctx.lineTo(w, horizon + 60);
    ctx.closePath();
    ctx.fill();

    // Concrete terrain / tarmac foreground
    const ground = ctx.createLinearGradient(0, horizon, 0, h);
    ground.addColorStop(0, '#3e4449');
    ground.addColorStop(0.45, '#25292d');
    ground.addColorStop(1, '#14171a');
    ctx.fillStyle = ground;
    ctx.fillRect(0, horizon, w, h - horizon);

    // Perspective concrete grid lines moving slightly
    ctx.strokeStyle = 'rgba(210, 220, 226, 0.11)';
    ctx.lineWidth = 1;
    const vanishX = w * 0.5 + swayX * 1.6;
    for (let i = -7; i <= 7; i++) {
      ctx.beginPath();
      ctx.moveTo(vanishX + i * 22, horizon);
      ctx.lineTo(vanishX + i * 165, h);
      ctx.stroke();
    }
    for (let row = 1; row <= 6; row++) {
      const p = Math.pow((row + ((t * 0.4) % 1)) / 7, 2);
      const y = horizon + p * (h - horizon);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Concrete barrier / cover silhouette bottom-right
    ctx.fillStyle = '#1b1f23';
    ctx.beginPath();
    ctx.moveTo(w * 0.66 + swayX * 2, h);
    ctx.lineTo(w * 0.72 + swayX * 2, h * 0.64 + swayY);
    ctx.lineTo(w + 20, h * 0.58 + swayY);
    ctx.lineTo(w + 20, h);
    ctx.closePath();
    ctx.fill();

    // Moving hostile mech / target silhouette in mid-ground
    const targetX = w * 0.53 + Math.sin(t * 0.9) * (w * 0.12) + swayX;
    const targetY = horizon + 12 + swayY * 0.5;
    ctx.fillStyle = '#171a1d';
    ctx.fillRect(targetX - 7, targetY - 26, 14, 24);
    ctx.fillRect(targetX - 11, targetY - 20, 22, 10);
    // Subtle hostile optic glint
    ctx.fillStyle = '#e85d3f';
    ctx.fillRect(targetX - 3, targetY - 22, 6, 2);

    // Subtle dust motes
    ctx.fillStyle = 'rgba(235, 240, 238, 0.28)';
    for (let i = 0; i < 16; i++) {
      const dx = ((i * 97 + t * 28) % (w + 40)) - 20;
      const dy = ((i * 53 + Math.sin(t + i) * 18) % h + h) % h;
      ctx.fillRect(dx, dy, 2, 2);
    }

    // Weapon muzzle / damage feedback flash
    if (flash > 0.02) {
      ctx.fillStyle = `rgba(220, 52, 42, ${flash * 0.28})`;
      ctx.fillRect(0, 0, w, h);
    }

    if (opts.onTick) opts.onTick(t);
    raf = requestAnimationFrame(render);
  };

  raf = requestAnimationFrame(render);

  return {
    triggerDamage() {
      flash = 1;
    },
    triggerRecoil() {
      recoil = 1;
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
    },
  };
}

export function startVoxelBackdrop(canvas) {
  const ctx = canvas.getContext('2d');
  let raf = 0;
  let t = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(320, Math.floor(rect.width * dpr));
    canvas.height = Math.max(200, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  const render = () => {
    t += 0.012;
    const w = canvas.getBoundingClientRect().width || 600;
    const h = canvas.getBoundingClientRect().height || 400;

    // Dusk blocky valley sky + cavern stone edges
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#1e2736');
    grad.addColorStop(0.55, '#3b3745');
    grad.addColorStop(1, '#1a191c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Blocky voxel ridge chunks
    const block = 24;
    const cols = Math.ceil(w / block) + 1;
    for (let c = 0; c < cols; c++) {
      const elevation = Math.floor(4 + Math.sin(c * 0.45) * 2 + Math.cos(c * 0.2) * 2);
      const topY = h - elevation * block;
      for (let y = topY; y < h; y += block) {
        const isTop = y === topY;
        ctx.fillStyle = isTop ? '#2e4432' : y < topY + block * 2 ? '#433529' : '#2d2f34';
        ctx.fillRect(c * block, y, block - 1, block - 1);
      }
    }

    // Warm torchlight glow pulsing in corner
    const pulse = 0.85 + Math.sin(t * 6) * 0.08 + Math.cos(t * 11) * 0.05;
    const torch = ctx.createRadialGradient(w * 0.14, h * 0.72, 6, w * 0.14, h * 0.72, 160 * pulse);
    torch.addColorStop(0, 'rgba(255, 166, 68, 0.36)');
    torch.addColorStop(1, 'rgba(255, 166, 68, 0)');
    ctx.fillStyle = torch;
    ctx.fillRect(0, 0, w, h);

    // Subtle dusk darken so overlay UI stays hero
    ctx.fillStyle = 'rgba(10, 11, 14, 0.56)';
    ctx.fillRect(0, 0, w, h);

    raf = requestAnimationFrame(render);
  };
  raf = requestAnimationFrame(render);

  return {
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
    },
  };
}

export function startFantasyBackdrop(canvas) {
  const ctx = canvas.getContext('2d');
  let raf = 0;
  let t = 0;

  const embers = Array.from({ length: 28 }, (_, i) => ({
    x: (i * 47) % 100,
    y: (i * 31) % 100,
    speed: 0.12 + (i % 5) * 0.06,
    size: 1.2 + (i % 3) * 0.8,
  }));

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(320, Math.floor(rect.width * dpr));
    canvas.height = Math.max(200, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  const render = () => {
    t += 0.01;
    const w = canvas.getBoundingClientRect().width || 600;
    const h = canvas.getBoundingClientRect().height || 400;

    const bg = ctx.createRadialGradient(w * 0.55, h * 0.38, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
    bg.addColorStop(0, '#2a221d');
    bg.addColorStop(0.5, '#161314');
    bg.addColorStop(1, '#090809');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle gothic arch silhouettes in fog
    ctx.strokeStyle = 'rgba(196, 168, 128, 0.07)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const cx = w * (0.25 + i * 0.25);
      ctx.beginPath();
      ctx.arc(cx, h * 0.52, w * 0.14, Math.PI, 0);
      ctx.lineTo(cx + w * 0.14, h);
      ctx.moveTo(cx - w * 0.14, h * 0.52);
      ctx.lineTo(cx - w * 0.14, h);
      ctx.stroke();
    }

    // Floating warm embers
    for (const e of embers) {
      e.y -= e.speed;
      if (e.y < -4) e.y = 104;
      const ex = ((e.x + Math.sin(t * 2 + e.y * 0.08) * 3) / 100) * w;
      const ey = (e.y / 100) * h;
      ctx.fillStyle = 'rgba(232, 162, 86, 0.55)';
      ctx.fillRect(ex, ey, e.size, e.size);
    }

    raf = requestAnimationFrame(render);
  };
  raf = requestAnimationFrame(render);

  return {
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
    },
  };
}
