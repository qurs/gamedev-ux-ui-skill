import { startTacticalBackdrop } from './shared-canvas.js';

export const SLOP_BOUNDARY_DUELS = [
  // DUEL 18: Anti-Slop Boundary — Subtle Frosted Glass Blur vs Strict Zero-Blur Matte Solid Surface
  {
    id: 'd18-boundary-blur',
    contextBadge: 'SURFACE BOUNDARY',
    axis: 'Anti-Slop Boundary (Blur): Subtle Dark Frosted Glass over Live Scene vs Strictly 0px Blur Matte Ink',
    interactHint: 'Сравни поверх живой движущейся игровой сцены (удобнее всего в режиме Curtain — нажми V).',
    variants: {
      left: {
        id: 'surface-frosted-blur',
        secretLabel: 'Лёгкий тёмный фрост (backdrop-filter: blur 12px + чёткая кромка)',
        css: `
          .wrap { position: relative; width: 100%; height: 100%; display: grid; place-items: center; overflow: hidden; }
          canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
          .panel {
            position: relative; z-index: 2; width: min(380px, 88%); padding: 18px;
            background: rgba(16, 19, 24, 0.56); backdrop-filter: blur(12px) saturate(1.1);
            border: 1px solid rgba(255, 255, 255, 0.22); color: #f4f6fa;
          }
          .k { font-family: 'IBM Plex Mono', monospace; font-size: 9.5px; letter-spacing: 0.14em; color: #f0b44c; }
          h3 { margin: 4px 0 12px; font-family: 'Chakra Petch', sans-serif; font-size: 19px; letter-spacing: 0.04em; }
          .row { display: flex; justify-content: space-between; padding: 8px 0; border-top: 1px solid rgba(255,255,255,0.14); font-family: 'IBM Plex Mono', monospace; font-size: 11.5px; }
          .btn { margin-top: 12px; width: 100%; padding: 9px; background: rgba(255,255,255,0.92); color: #111; border: 0; font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 700; cursor: pointer; }
        `,
        html: `
          <div class="wrap"><canvas></canvas><div class="panel">
            <div class="k">QUICK DROP POD // SECTOR 04</div>
            <h3>SUPPLY CALL-IN</h3>
            <div class="row"><span>AMMO RESUPPLY</span><span>READY · 12S</span></div>
            <div class="row"><span>RECON DRONE</span><span>READY · 25S</span></div>
            <div class="row"><span>SHIELD BATTERY</span><span>COOLDOWN 8S</span></div>
            <button type="button" class="btn">CONFIRM DROP [E]</button>
          </div></div>
        `,
        mount(root, { sfx }) {
          const bg = startTacticalBackdrop(root.querySelector('canvas'));
          root.querySelector('.btn').addEventListener('click', () => sfx.snap(460));
          return () => bg.destroy();
        },
      },
      right: {
        id: 'surface-zero-blur-matte',
        secretLabel: 'Строго 0px blur — плотная матовая подложка-шасси (полный запрет glassmorphism)',
        css: `
          .wrap { position: relative; width: 100%; height: 100%; display: grid; place-items: center; overflow: hidden; }
          canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
          .panel {
            position: relative; z-index: 2; width: min(380px, 88%); padding: 18px;
            background: rgba(15, 17, 21, 0.94); border: 1px solid #3c4350; border-top: 2px solid #f0b44c; color: #f4f6fa;
            box-shadow: 0 20px 44px rgba(0,0,0,0.58);
          }
          .k { font-family: 'IBM Plex Mono', monospace; font-size: 9.5px; letter-spacing: 0.14em; color: #f0b44c; }
          h3 { margin: 4px 0 12px; font-family: 'Chakra Petch', sans-serif; font-size: 19px; letter-spacing: 0.04em; }
          .row { display: flex; justify-content: space-between; padding: 8px 0; border-top: 1px solid #282e38; font-family: 'IBM Plex Mono', monospace; font-size: 11.5px; }
          .btn { margin-top: 12px; width: 100%; padding: 9px; background: #f0b44c; color: #111; border: 0; font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 700; cursor: pointer; }
        `,
        html: `
          <div class="wrap"><canvas></canvas><div class="panel">
            <div class="k">QUICK DROP POD // SECTOR 04</div>
            <h3>SUPPLY CALL-IN</h3>
            <div class="row"><span>AMMO RESUPPLY</span><span>READY · 12S</span></div>
            <div class="row"><span>RECON DRONE</span><span>READY · 25S</span></div>
            <div class="row"><span>SHIELD BATTERY</span><span>COOLDOWN 8S</span></div>
            <button type="button" class="btn">CONFIRM DROP [E]</button>
          </div></div>
        `,
        mount(root, { sfx }) {
          const bg = startTacticalBackdrop(root.querySelector('canvas'));
          root.querySelector('.btn').addEventListener('click', () => sfx.snap(460));
          return () => bg.destroy();
        },
      },
    },
  },

  // DUEL 19: Anti-Slop Boundary — Corner Radius (Strict 0-2px Sharp/Chamfer vs Soft 8px Hardware Rounded)
  {
    id: 'd19-boundary-radius',
    contextBadge: 'GEOMETRY BOUNDARY',
    axis: 'Anti-Slop Boundary (Corners): Strict 0–2px Sharp Architectural Edges vs Controlled 6–8px Hardware Rounding',
    interactHint: 'Одинаковый контент и цвета — разница только в геометрии углов и силуэтах кнопок.',
    variants: {
      left: {
        id: 'corners-sharp-0px',
        secretLabel: 'Строго 0–2px острые архитектурные углы (полный отказ от скруглений)',
        css: `
          .wrap { width: 100%; height: 100%; background: #101216; display: grid; place-items: center; padding: 18px; }
          .card { width: min(410px, 92%); background: #171a20; border: 1px solid #323844; padding: 18px; color: #edf1f6; }
          .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
          .ttl { font-family: 'Space Grotesk', sans-serif; font-size: 17px; font-weight: 700; }
          .chip { font-family: 'IBM Plex Mono', monospace; font-size: 10px; padding: 3px 7px; border: 1px solid #52b788; color: #75d19b; }
          .squad { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }
          .slot { background: #111318; border: 1px solid #2b313c; padding: 10px; }
          .nm { font-weight: 600; font-size: 13px; }
          .rl { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #8c95a3; margin-top: 2px; }
          .acts { display: flex; gap: 8px; }
          .btn { flex: 1; padding: 10px; border: 1px solid #e5a93b; background: #e5a93b; color: #111; font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 700; cursor: pointer; }
          .btn.sec { background: transparent; border-color: #3a4150; color: #d5dce6; }
        `,
        html: `
          <div class="wrap"><div class="card">
            <div class="top"><span class="ttl">SQUAD LOBBY · MATCH #409</span><span class="chip">READY 2/2</span></div>
            <div class="squad">
              <div class="slot"><div class="nm">KAZ_RUST</div><div class="rl">ENGINEER · LVL 28</div></div>
              <div class="slot"><div class="nm">MIRA_09</div><div class="rl">RECON · LVL 31</div></div>
            </div>
            <div class="acts"><button type="button" class="btn">QUEUE MATCH</button><button type="button" class="btn sec">LOADOUT</button></div>
          </div></div>
        `,
        mount(root, { sfx }) {
          root.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => sfx.snap(480)));
        },
      },
      right: {
        id: 'corners-hardware-8px',
        secretLabel: 'Мягкие индустриальные скругления 6–8px (тактильный «железный» корпус / консоль)',
        css: `
          .wrap { width: 100%; height: 100%; background: #101216; display: grid; place-items: center; padding: 18px; }
          .card { width: min(410px, 92%); background: #171a20; border: 1px solid #323844; border-radius: 10px; padding: 18px; color: #edf1f6; }
          .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
          .ttl { font-family: 'Space Grotesk', sans-serif; font-size: 17px; font-weight: 700; }
          .chip { font-family: 'IBM Plex Mono', monospace; font-size: 10px; padding: 3px 9px; border: 1px solid #52b788; color: #75d19b; border-radius: 999px; }
          .squad { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }
          .slot { background: #111318; border: 1px solid #2b313c; border-radius: 7px; padding: 10px; }
          .nm { font-weight: 600; font-size: 13px; }
          .rl { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #8c95a3; margin-top: 2px; }
          .acts { display: flex; gap: 8px; }
          .btn { flex: 1; padding: 10px; border: 1px solid #e5a93b; border-radius: 7px; background: #e5a93b; color: #111; font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 700; cursor: pointer; }
          .btn.sec { background: transparent; border-color: #3a4150; color: #d5dce6; }
        `,
        html: `
          <div class="wrap"><div class="card">
            <div class="top"><span class="ttl">SQUAD LOBBY · MATCH #409</span><span class="chip">READY 2/2</span></div>
            <div class="squad">
              <div class="slot"><div class="nm">KAZ_RUST</div><div class="rl">ENGINEER · LVL 28</div></div>
              <div class="slot"><div class="nm">MIRA_09</div><div class="rl">RECON · LVL 31</div></div>
            </div>
            <div class="acts"><button type="button" class="btn">QUEUE MATCH</button><button type="button" class="btn sec">LOADOUT</button></div>
          </div></div>
        `,
        mount(root, { sfx }) {
          root.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => sfx.snap(420)));
        },
      },
    },
  },

  // DUEL 20: Anti-Slop Boundary — Desaturated Matte + Zero Glow vs Deep Obsidian + High-Chroma Micro-Glow
  {
    id: 'd20-boundary-saturation-glow',
    contextBadge: 'COLOR / GLOW BOUNDARY',
    axis: 'Anti-Slop Boundary (Chroma & Glow): Warm Desaturated Graphite + Zero Glow vs Deep Obsidian + Vivid Micro-Bloom',
    interactHint: 'Финальная дуэль — покликай модули апгрейда и проверь свою терпимость к свечению (glow) и высокой насыщенности.',
    variants: {
      left: {
        id: 'palette-desaturated-zero-glow',
        secretLabel: 'Приглушённый тёплый графит + матовый акцент, строго 0% свечения (zero glow)',
        css: `
          .wrap { width: 100%; height: 100%; background: #141413; display: grid; place-items: center; padding: 18px; }
          .bench { width: min(430px, 94%); background: #1c1b19; border: 1px solid #383530; padding: 18px; color: #ece8df; }
          .k { font-family: 'IBM Plex Mono', monospace; font-size: 9.5px; letter-spacing: 0.14em; color: #9c9589; }
          h3 { margin: 4px 0 14px; font-family: 'Barlow Condensed', sans-serif; font-size: 26px; letter-spacing: 0.04em; color: #f6f2ea; }
          .mods { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 14px; }
          .mod { padding: 10px; background: #141311; border: 1px solid #302d28; color: #c7c0b4; text-align: left; cursor: pointer; }
          .mod.active { border-color: #d96b38; background: #261d17; color: #f8f2e8; }
          .mt { font-family: 'IBM Plex Mono', monospace; font-size: 9px; color: #948d81; }
          .mn { font-family: 'Space Grotesk', sans-serif; font-size: 12.5px; font-weight: 700; margin-top: 3px; }
          .stat { display: flex; justify-content: space-between; font-family: 'IBM Plex Mono', monospace; font-size: 11px; margin-bottom: 5px; }
          .bar { height: 5px; background: #2c2925; margin-bottom: 10px; }
          .fill { height: 100%; background: #d96b38; width: 78%; }
        `,
        html: `
          <div class="wrap"><div class="bench">
            <div class="k">WEAPON BENCH // MK-IV RAIL</div>
            <h3>BARREL CONFIGURATION</h3>
            <div class="mods">
              <button type="button" class="mod active"><div class="mt">SLOT 01</div><div class="mn">HEAVY COIL</div></button>
              <button type="button" class="mod"><div class="mt">SLOT 02</div><div class="mn">VENTED SHROUD</div></button>
              <button type="button" class="mod"><div class="mt">SLOT 03</div><div class="mn">CRYO CELL</div></button>
            </div>
            <div class="stat"><span>MUZZLE VELOCITY</span><span>1,420 M/S</span></div>
            <div class="bar"><div class="fill"></div></div>
            <div class="stat"><span>HEAT DISSIPATION</span><span>64%</span></div>
            <div class="bar"><div class="fill" style="width:64%;background:#b8b0a2"></div></div>
          </div></div>
        `,
        mount(root, { sfx }) {
          root.querySelectorAll('.mod').forEach((m) => {
            m.addEventListener('click', () => {
              sfx.snap(460);
              root.querySelectorAll('.mod').forEach((x) => x.classList.remove('active'));
              m.classList.add('active');
            });
          });
        },
      },
      right: {
        id: 'palette-obsidian-micro-glow',
        secretLabel: 'Глубокий обсидиан + яркий хроматический акцент и контролируемое микро-свечение',
        css: `
          .wrap { width: 100%; height: 100%; background: #07090e; display: grid; place-items: center; padding: 18px; }
          .bench {
            width: min(430px, 94%); background: #0d111a; border: 1px solid rgba(56, 214, 245, 0.35);
            box-shadow: 0 0 28px rgba(56, 214, 245, 0.08); padding: 18px; color: #ebf4ff;
          }
          .k { font-family: 'IBM Plex Mono', monospace; font-size: 9.5px; letter-spacing: 0.14em; color: #38d6f5; text-shadow: 0 0 8px rgba(56,214,245,0.55); }
          h3 { margin: 4px 0 14px; font-family: 'Barlow Condensed', sans-serif; font-size: 26px; letter-spacing: 0.04em; color: #fff; }
          .mods { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 14px; }
          .mod { padding: 10px; background: #090d14; border: 1px solid #1e2a3d; color: #9eb3cc; text-align: left; cursor: pointer; }
          .mod.active { border-color: #38d6f5; background: rgba(56,214,245,0.1); color: #fff; box-shadow: 0 0 14px rgba(56,214,245,0.22); }
          .mt { font-family: 'IBM Plex Mono', monospace; font-size: 9px; color: #5b7899; }
          .mn { font-family: 'Space Grotesk', sans-serif; font-size: 12.5px; font-weight: 700; margin-top: 3px; }
          .stat { display: flex; justify-content: space-between; font-family: 'IBM Plex Mono', monospace; font-size: 11px; margin-bottom: 5px; }
          .bar { height: 5px; background: #162030; margin-bottom: 10px; }
          .fill { height: 100%; background: linear-gradient(90deg, #38d6f5, #7b6dff); width: 78%; box-shadow: 0 0 10px rgba(56,214,245,0.55); }
        `,
        html: `
          <div class="wrap"><div class="bench">
            <div class="k">WEAPON BENCH // MK-IV RAIL</div>
            <h3>BARREL CONFIGURATION</h3>
            <div class="mods">
              <button type="button" class="mod active"><div class="mt">SLOT 01</div><div class="mn">HEAVY COIL</div></button>
              <button type="button" class="mod"><div class="mt">SLOT 02</div><div class="mn">VENTED SHROUD</div></button>
              <button type="button" class="mod"><div class="mt">SLOT 03</div><div class="mn">CRYO CELL</div></button>
            </div>
            <div class="stat"><span>MUZZLE VELOCITY</span><span style="color:#38d6f5">1,420 M/S</span></div>
            <div class="bar"><div class="fill"></div></div>
            <div class="stat"><span>HEAT DISSIPATION</span><span>64%</span></div>
            <div class="bar"><div class="fill" style="width:64%;background:#7b6dff"></div></div>
          </div></div>
        `,
        mount(root, { sfx }) {
          root.querySelectorAll('.mod').forEach((m) => {
            m.addEventListener('click', () => {
              sfx.snap(580);
              root.querySelectorAll('.mod').forEach((x) => x.classList.remove('active'));
              m.classList.add('active');
            });
          });
        },
      },
    },
  },
];
