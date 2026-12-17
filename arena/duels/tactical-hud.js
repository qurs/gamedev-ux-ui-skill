import { startTacticalBackdrop } from './shared-canvas.js';

function attachHudSim(root, canvas, sfx, onUpdate) {
  const sim = { hp: 82, shield: 64, ammo: 24, maxAmmo: 30, reserve: 120, compass: 142 };
  const ctrl = startTacticalBackdrop(canvas, {
    onTick(t) {
      sim.compass = Math.round((142 + Math.sin(t * 0.5) * 28 + 360) % 360);
      onUpdate(sim);
    },
  });

  const btnFire = root.querySelector('[data-act="fire"]');
  const btnHit = root.querySelector('[data-act="hit"]');
  const btnReload = root.querySelector('[data-act="reload"]');

  btnFire?.addEventListener('click', () => {
    sfx.snap(340);
    ctrl.triggerRecoil();
    if (sim.ammo > 0) sim.ammo -= 3;
    if (sim.ammo < 0) sim.ammo = 0;
    onUpdate(sim);
  });

  btnHit?.addEventListener('click', () => {
    sfx.snap(150);
    ctrl.triggerDamage();
    if (sim.shield > 0) sim.shield = Math.max(0, sim.shield - 24);
    else sim.hp = Math.max(8, sim.hp - 18);
    onUpdate(sim);
  });

  btnReload?.addEventListener('click', () => {
    sfx.tick(760, 0.03, 0.045);
    sim.ammo = sim.maxAmmo;
    sim.hp = 82;
    sim.shield = 64;
    onUpdate(sim);
  });

  onUpdate(sim);
  return () => ctrl.destroy();
}

const SIM_BAR_CSS = `
  .hud-stage { position: relative; width: 100%; height: 100%; overflow: hidden; user-select: none; }
  .hud-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  .sim-bar {
    position: absolute; top: 8px; right: 10px; z-index: 12; display: flex; gap: 4px;
    background: rgba(14,16,18,0.75); border: 1px solid rgba(255,255,255,0.14); padding: 3px;
  }
  .sim-btn {
    border: 0; background: rgba(255,255,255,0.08); color: #d8dee6; font-family: 'IBM Plex Mono', monospace;
    font-size: 10px; padding: 3px 7px; cursor: pointer; letter-spacing: 0.05em;
  }
  .sim-btn:hover { background: rgba(255,255,255,0.2); color: #fff; }
`;

const SIM_BAR_HTML = `
  <div class="sim-bar">
    <button class="sim-btn" data-act="fire">FIRE</button>
    <button class="sim-btn" data-act="hit">HIT</button>
    <button class="sim-btn" data-act="reload">RESET</button>
  </div>
`;

export const TACTICAL_HUD_DUELS = [
  // DUEL 01: Diegetic/Reticle-Anchored Minimal HUD vs Corner Tactical Telemetry
  {
    id: 'd01-hud-footprint',
    contextBadge: 'TACTICAL HUD',
    axis: 'HUD Footprint: Diegetic Reticle-Anchored Minimal vs Corner Telemetry Blocks',
    interactHint: 'Нажми FIRE / HIT / RESET в правом верхнем углу сцены, оцени читаемость поверх светлого неба и тёмного грунта.',
    variants: {
      left: {
        id: 'diegetic-reticle-hud',
        secretLabel: 'Диегетический / прицельный минимум (центр + адаптивный периферийный минимум)',
        css: `
          ${SIM_BAR_CSS}
          .compass-min {
            position: absolute; top: 18px; left: 50%; transform: translateX(-50%);
            font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 600;
            color: #fff; letter-spacing: 0.16em; text-shadow: 0 1px 4px rgba(0,0,0,0.85);
            display: flex; align-items: center; gap: 14px;
          }
          .compass-min .bearing { border-bottom: 1.5px solid #f0b44c; padding: 0 4px 2px; }
          .reticle-cluster {
            position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
            width: 170px; height: 120px; pointer-events: none;
          }
          .cross { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 22px; height: 22px; }
          .cross::before, .cross::after { content: ''; position: absolute; background: rgba(255,255,255,0.92); box-shadow: 0 0 2px #000; }
          .cross::before { width: 1.5px; height: 6px; left: 50%; top: 0; transform: translateX(-50%); }
          .cross::after { height: 1.5px; width: 6px; top: 50%; left: 0; transform: translateY(-50%); }
          .cross-dot { position: absolute; top: 50%; left: 50%; width: 3px; height: 3px; background: #f0b44c; transform: translate(-50%,-50%); }
          .arc-wrap {
            position: absolute; top: 50%; transform: translateY(-50%); width: 42px;
            display: flex; flex-direction: column; gap: 4px;
          }
          .arc-left { left: 0; align-items: flex-end; }
          .arc-right { right: 0; align-items: flex-start; }
          .mini-track { width: 4px; height: 54px; background: rgba(0,0,0,0.55); border: 1px solid rgba(255,255,255,0.22); position: relative; }
          .mini-fill { position: absolute; bottom: 0; left: 0; right: 0; transition: height 110ms ease-out; }
          .hp-fill { background: #f2f4f7; }
          .hp-fill.low { background: #e84c3d; }
          .ammo-fill { background: #f0b44c; }
          .arc-num {
            font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 600; color: #fff;
            text-shadow: 0 1px 4px rgba(0,0,0,0.9); font-variant-numeric: tabular-nums;
          }
          .obj-whisper {
            position: absolute; bottom: 18px; left: 22px;
            font-family: 'Chakra Petch', sans-serif; font-size: 12px; letter-spacing: 0.1em;
            color: rgba(255,255,255,0.88); text-shadow: 0 1px 6px rgba(0,0,0,0.95);
            display: flex; align-items: center; gap: 8px;
          }
          .obj-diamond { width: 7px; height: 7px; border: 1.5px solid #f0b44c; transform: rotate(45deg); }
        `,
        html: `
          <div class="hud-stage">
            <canvas class="hud-canvas"></canvas>
            ${SIM_BAR_HTML}
            <div class="compass-min">
              <span>W</span><span>NW</span><span class="bearing" data-k="compass">142°</span><span>E</span><span>SE</span>
            </div>
            <div class="reticle-cluster">
              <div class="arc-wrap arc-left">
                <div class="mini-track"><div class="mini-fill hp-fill" data-k="hpbar" style="height:82%"></div></div>
                <div class="arc-num" data-k="hp">82</div>
              </div>
              <div class="cross"><div class="cross-dot"></div></div>
              <div class="arc-wrap arc-right">
                <div class="mini-track"><div class="mini-fill ammo-fill" data-k="ammobar" style="height:80%"></div></div>
                <div class="arc-num" data-k="ammo">24</div>
              </div>
            </div>
            <div class="obj-whisper"><span class="obj-diamond"></span>RELAY TOWER B-04 · 184M</div>
          </div>
        `,
        mount(root, { sfx }) {
          return attachHudSim(root, root.querySelector('canvas'), sfx, (s) => {
            root.querySelector('[data-k="compass"]').textContent = `${s.compass}°`;
            root.querySelector('[data-k="hp"]').textContent = s.hp;
            const hpBar = root.querySelector('[data-k="hpbar"]');
            hpBar.style.height = `${s.hp}%`;
            hpBar.classList.toggle('low', s.hp <= 30);
            root.querySelector('[data-k="ammo"]').textContent = s.ammo;
            root.querySelector('[data-k="ammobar"]').style.height = `${(s.ammo / s.maxAmmo) * 100}%`;
          });
        },
      },
      right: {
        id: 'corner-telemetry-hud',
        secretLabel: 'Классические угловые телеметрические блоки (периферийные углы + чистый центр)',
        css: `
          ${SIM_BAR_CSS}
          .top-compass {
            position: absolute; top: 14px; left: 50%; transform: translateX(-50%);
            background: rgba(13, 15, 18, 0.78); border: 1px solid rgba(255,255,255,0.16);
            padding: 4px 16px; font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: #e6ebf0;
            display: flex; gap: 16px; align-items: center;
          }
          .top-compass .deg { color: #f0b44c; font-weight: 600; }
          .center-dot {
            position: absolute; top: 50%; left: 50%; width: 4px; height: 4px;
            background: rgba(255,255,255,0.9); box-shadow: 0 0 3px #000; transform: translate(-50%,-50%);
          }
          .corner {
            position: absolute; bottom: 18px; background: rgba(13, 15, 18, 0.84);
            border: 1px solid rgba(255,255,255,0.18); padding: 10px 14px; min-width: 178px;
          }
          .corner-left { left: 18px; border-left: 3px solid #e6ebf0; }
          .corner-right { right: 18px; text-align: right; border-right: 3px solid #f0b44c; }
          .lbl { font-family: 'IBM Plex Mono', monospace; font-size: 9px; letter-spacing: 0.12em; color: #95a0ad; }
          .val-row { display: flex; align-items: baseline; justify-content: space-between; margin: 2px 0 6px; }
          .big-num { font-family: 'Chakra Petch', sans-serif; font-size: 26px; font-weight: 700; color: #f5f7fa; line-height: 1; font-variant-numeric: tabular-nums; }
          .sub-num { font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: #95a0ad; }
          .bar { height: 5px; background: rgba(255,255,255,0.12); margin-bottom: 5px; }
          .bar-fill { height: 100%; transition: width 110ms ease-out; }
          .bar-hp { background: #eff3f8; }
          .bar-hp.low { background: #e84c3d; }
          .bar-sh { background: #7ca7c9; height: 3px; }
          .weap-name { font-family: 'Chakra Petch', sans-serif; font-size: 11px; letter-spacing: 0.1em; color: #c7d0da; margin-top: 4px; }
        `,
        html: `
          <div class="hud-stage">
            <canvas class="hud-canvas"></canvas>
            ${SIM_BAR_HTML}
            <div class="top-compass"><span>290</span><span class="deg" data-k="compass">142° SE</span><span>180</span></div>
            <div class="center-dot"></div>
            <div class="corner corner-left">
              <div class="lbl">INTEGRITY / ARMOR</div>
              <div class="val-row"><span class="big-num" data-k="hp">82</span><span class="sub-num">SH <b data-k="sh">64</b></span></div>
              <div class="bar"><div class="bar-fill bar-hp" data-k="hpbar" style="width:82%"></div></div>
              <div class="bar" style="height:3px;margin:0"><div class="bar-fill bar-sh" data-k="shbar" style="width:64%"></div></div>
            </div>
            <div class="corner corner-right">
              <div class="lbl">MAGAZINE · AUTO</div>
              <div class="val-row" style="justify-content:flex-end;gap:6px"><span class="big-num" data-k="ammo">24</span><span class="sub-num">/ 120</span></div>
              <div class="weap-name">KR-7 CARBINE</div>
            </div>
          </div>
        `,
        mount(root, { sfx }) {
          return attachHudSim(root, root.querySelector('canvas'), sfx, (s) => {
            root.querySelector('[data-k="compass"]').textContent = `${s.compass}° SE`;
            root.querySelector('[data-k="hp"]').textContent = s.hp;
            root.querySelector('[data-k="sh"]').textContent = s.shield;
            const hpBar = root.querySelector('[data-k="hpbar"]');
            hpBar.style.width = `${s.hp}%`;
            hpBar.classList.toggle('low', s.hp <= 30);
            root.querySelector('[data-k="shbar"]').style.width = `${s.shield}%`;
            root.querySelector('[data-k="ammo"]').textContent = s.ammo;
          });
        },
      },
    },
  },

  // DUEL 02: Chamfered Technical Frames vs Borderless Typographic Scrim
  {
    id: 'd02-hud-framing',
    contextBadge: 'TACTICAL HUD',
    axis: 'Surface Framing: Hard Chamfered Technical Chassis vs Borderless Ink Scrim & Hairlines',
    interactHint: 'Сравни подачу рамок и геометрии вокруг одинаковых данных HUD. Жми FIRE / HIT.',
    variants: {
      left: {
        id: 'chamfered-chassis',
        secretLabel: 'Скошенные 1px техно-шасси (chamfer-углы, тактическая рамка)',
        css: `
          ${SIM_BAR_CSS}
          .chamfer-box {
            position: absolute; background: rgba(15, 18, 22, 0.88);
            clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
            padding: 11px 15px; border: 1px solid rgba(255,255,255,0.22);
            box-shadow: inset 0 0 0 1px rgba(255,255,255,0.12);
          }
          .obj-box { top: 18px; left: 18px; width: 220px; }
          .vital-box { bottom: 18px; left: 18px; width: 210px; }
          .ammo-box { bottom: 18px; right: 18px; width: 170px; text-align: right; }
          .tag { font-family: 'IBM Plex Mono', monospace; font-size: 9px; letter-spacing: 0.14em; color: #e5a93b; text-transform: uppercase; }
          .obj-title { font-family: 'Chakra Petch', sans-serif; font-size: 13px; font-weight: 700; color: #f4f6f8; margin-top: 2px; }
          .obj-meta { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #9aa3ae; margin-top: 3px; }
          .num-xl { font-family: 'Chakra Petch', sans-serif; font-size: 28px; font-weight: 700; color: #fff; line-height: 1; font-variant-numeric: tabular-nums; }
          .seg-row { display: grid; grid-template-columns: repeat(10, 1fr); gap: 3px; margin-top: 8px; }
          .seg { height: 6px; background: rgba(255,255,255,0.14); }
          .seg.on { background: #f2f5f8; }
          .seg.warn { background: #e84c3d; }
        `,
        html: `
          <div class="hud-stage">
            <canvas class="hud-canvas"></canvas>
            ${SIM_BAR_HTML}
            <div class="chamfer-box obj-box">
              <div class="tag">SECTOR 04 // PRIMARY</div>
              <div class="obj-title">EXTRACT BLACKBOX</div>
              <div class="obj-meta">DIST 142M · HOSTILES ACTIVE</div>
            </div>
            <div class="chamfer-box vital-box">
              <div class="tag">SUIT INTEGRITY</div>
              <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:4px">
                <span class="num-xl" data-k="hp">82</span>
                <span style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:#9aa3ae">SH <b data-k="sh" style="color:#d6e2ec">64</b></span>
              </div>
              <div class="seg-row" data-k="segs"></div>
            </div>
            <div class="chamfer-box ammo-box">
              <div class="tag">BURST · 5.56</div>
              <div style="margin-top:4px"><span class="num-xl" data-k="ammo">24</span><span style="font-family:'IBM Plex Mono',monospace;font-size:12px;color:#9aa3ae"> / 120</span></div>
            </div>
          </div>
        `,
        mount(root, { sfx }) {
          const segsEl = root.querySelector('[data-k="segs"]');
          return attachHudSim(root, root.querySelector('canvas'), sfx, (s) => {
            root.querySelector('[data-k="hp"]').textContent = s.hp;
            root.querySelector('[data-k="sh"]').textContent = s.shield;
            root.querySelector('[data-k="ammo"]').textContent = s.ammo;
            const lit = Math.ceil(s.hp / 10);
            segsEl.innerHTML = Array.from({ length: 10 }, (_, i) =>
              `<span class="seg ${i < lit ? (s.hp <= 30 ? 'warn' : 'on') : ''}"></span>`
            ).join('');
          });
        },
      },
      right: {
        id: 'borderless-hairline-scrim',
        secretLabel: 'Безрамочные инк-подложки с типографическими направляющими (editorial military)',
        css: `
          ${SIM_BAR_CSS}
          .edge-scrim-top {
            position: absolute; top: 0; left: 0; right: 0; height: 96px; pointer-events: none;
            background: linear-gradient(to bottom, rgba(10,12,14,0.68), transparent);
          }
          .edge-scrim-bot {
            position: absolute; bottom: 0; left: 0; right: 0; height: 112px; pointer-events: none;
            background: linear-gradient(to top, rgba(10,12,14,0.82), transparent);
          }
          .cluster { position: absolute; color: #f6f7f9; }
          .obj { top: 20px; left: 22px; padding-left: 10px; border-left: 2px solid #e5a93b; }
          .obj .kicker { font-family: 'IBM Plex Mono', monospace; font-size: 9px; letter-spacing: 0.16em; color: rgba(255,255,255,0.72); }
          .obj .title { font-family: 'Barlow Condensed', sans-serif; font-size: 20px; font-weight: 700; letter-spacing: 0.04em; line-height: 1.1; }
          .vital { bottom: 20px; left: 22px; width: 190px; }
          .ammo { bottom: 20px; right: 22px; text-align: right; }
          .hairline { height: 1px; background: rgba(255,255,255,0.28); margin: 5px 0 6px; position: relative; }
          .hairline-fill { position: absolute; top: -1px; left: 0; height: 3px; background: #fff; transition: width 110ms ease-out; }
          .hairline-fill.warn { background: #e84c3d; }
          .num-clean { font-family: 'Barlow Condensed', sans-serif; font-size: 34px; font-weight: 700; line-height: 0.92; letter-spacing: 0.02em; font-variant-numeric: tabular-nums; }
          .meta-line { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: rgba(255,255,255,0.76); display: flex; justify-content: space-between; }
        `,
        html: `
          <div class="hud-stage">
            <canvas class="hud-canvas"></canvas>
            <div class="edge-scrim-top"></div>
            <div class="edge-scrim-bot"></div>
            ${SIM_BAR_HTML}
            <div class="cluster obj">
              <div class="kicker">SECTOR 04 · 142M</div>
              <div class="title">EXTRACT BLACKBOX</div>
            </div>
            <div class="cluster vital">
              <div class="meta-line"><span>INTEGRITY</span><span>SH <b data-k="sh">64</b></span></div>
              <div class="hairline"><div class="hairline-fill" data-k="hpbar" style="width:82%"></div></div>
              <div class="num-clean" data-k="hp">82</div>
            </div>
            <div class="cluster ammo">
              <div class="meta-line" style="justify-content:flex-end;gap:10px"><span>KR-7</span><span>BURST</span></div>
              <div class="hairline"></div>
              <div><span class="num-clean" data-k="ammo">24</span><span style="font-family:'IBM Plex Mono',monospace;font-size:13px;color:rgba(255,255,255,0.68)"> / 120</span></div>
            </div>
          </div>
        `,
        mount(root, { sfx }) {
          return attachHudSim(root, root.querySelector('canvas'), sfx, (s) => {
            root.querySelector('[data-k="hp"]').textContent = s.hp;
            root.querySelector('[data-k="sh"]').textContent = s.shield;
            root.querySelector('[data-k="ammo"]').textContent = s.ammo;
            const fill = root.querySelector('[data-k="hpbar"]');
            fill.style.width = `${s.hp}%`;
            fill.classList.toggle('warn', s.hp <= 30);
          });
        },
      },
    },
  },

  // DUEL 03: Monochrome + Surgical Signal Accent vs Multi-Channel Semantic Color
  {
    id: 'd03-hud-accent-lang',
    contextBadge: 'TACTICAL HUD',
    axis: 'Color Coding: Monochrome + Surgical Signal Accent vs Multi-Channel Semantic Palette',
    interactHint: 'Прокликай HIT до низкого HP и FIRE до пустого магазина — посмотри, где состояние считывается быстрее.',
    variants: {
      left: {
        id: 'monochrome-surgical-signal',
        secretLabel: 'Монохром + один хирургический сигнальный акцент (цвет появляется только при тревоге)',
        css: `
          ${SIM_BAR_CSS}
          .panel { position: absolute; bottom: 18px; left: 18px; right: 18px; display: flex; justify-content: space-between; align-items: flex-end; pointer-events: none; }
          .card { background: rgba(14,16,19,0.86); border: 1px solid rgba(255,255,255,0.16); padding: 10px 14px; min-width: 215px; }
          .row { display: grid; grid-template-columns: 54px 1fr 28px; align-items: center; gap: 8px; margin-bottom: 6px; font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #c7ced6; }
          .row:last-child { margin-bottom: 0; }
          .trk { height: 5px; background: rgba(255,255,255,0.12); }
          .fl { height: 100%; background: #eef2f6; transition: width 100ms ease, background 100ms ease; }
          .fl.muted { background: #8f9aa6; }
          .fl.crit { background: #f24c27; }
          .val { text-align: right; color: #fff; font-weight: 600; font-variant-numeric: tabular-nums; }
          .val.crit { color: #f24c27; }
          .ammo-card { min-width: 150px; text-align: right; }
          .ammo-big { font-family: 'Chakra Petch', sans-serif; font-size: 30px; font-weight: 700; color: #fff; line-height: 1; }
          .ammo-big.crit { color: #f24c27; }
          .sub { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #8c96a2; margin-top: 3px; }
        `,
        html: `
          <div class="hud-stage">
            <canvas class="hud-canvas"></canvas>
            ${SIM_BAR_HTML}
            <div class="panel">
              <div class="card">
                <div class="row"><span>HEALTH</span><div class="trk"><div class="fl" data-k="hpbar" style="width:82%"></div></div><span class="val" data-k="hp">82</span></div>
                <div class="row"><span>SHIELD</span><div class="trk"><div class="fl muted" data-k="shbar" style="width:64%"></div></div><span class="val" data-k="sh">64</span></div>
                <div class="row"><span>STAMINA</span><div class="trk"><div class="fl muted" style="width:91%"></div></div><span class="val">91</span></div>
              </div>
              <div class="card ammo-card">
                <div class="ammo-big" data-k="ammo">24</div>
                <div class="sub">RESERVE 120 · AUTO</div>
              </div>
            </div>
          </div>
        `,
        mount(root, { sfx }) {
          return attachHudSim(root, root.querySelector('canvas'), sfx, (s) => {
            const hpCrit = s.hp <= 35;
            const ammoCrit = s.ammo <= 6;
            const hpBar = root.querySelector('[data-k="hpbar"]');
            const hpVal = root.querySelector('[data-k="hp"]');
            const ammoEl = root.querySelector('[data-k="ammo"]');
            hpBar.style.width = `${s.hp}%`;
            hpBar.classList.toggle('crit', hpCrit);
            hpVal.textContent = s.hp;
            hpVal.classList.toggle('crit', hpCrit);
            root.querySelector('[data-k="shbar"]').style.width = `${s.shield}%`;
            root.querySelector('[data-k="sh"]').textContent = s.shield;
            ammoEl.textContent = s.ammo;
            ammoEl.classList.toggle('crit', ammoCrit);
          });
        },
      },
      right: {
        id: 'semantic-multi-channel',
        secretLabel: 'Семантическое цветовое кодирование каналов (HP / Shield / Stamina / Ammo)',
        css: `
          ${SIM_BAR_CSS}
          .panel { position: absolute; bottom: 18px; left: 18px; right: 18px; display: flex; justify-content: space-between; align-items: flex-end; pointer-events: none; }
          .card { background: rgba(14,16,19,0.86); border: 1px solid rgba(255,255,255,0.16); padding: 10px 14px; min-width: 215px; }
          .row { display: grid; grid-template-columns: 54px 1fr 28px; align-items: center; gap: 8px; margin-bottom: 6px; font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #c7ced6; }
          .row:last-child { margin-bottom: 0; }
          .trk { height: 5px; background: rgba(255,255,255,0.12); }
          .fl { height: 100%; transition: width 100ms ease; }
          .fl.hp { background: #e05252; }
          .fl.sh { background: #4ea8de; }
          .fl.st { background: #6bbf7a; }
          .val { text-align: right; font-weight: 600; font-variant-numeric: tabular-nums; }
          .val.hp { color: #f28b8b; }
          .val.sh { color: #8ad0f5; }
          .val.st { color: #9be0a7; }
          .ammo-card { min-width: 150px; text-align: right; }
          .ammo-big { font-family: 'Chakra Petch', sans-serif; font-size: 30px; font-weight: 700; color: #f2c14e; line-height: 1; }
          .sub { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #99a3af; margin-top: 3px; }
        `,
        html: `
          <div class="hud-stage">
            <canvas class="hud-canvas"></canvas>
            ${SIM_BAR_HTML}
            <div class="panel">
              <div class="card">
                <div class="row"><span>HEALTH</span><div class="trk"><div class="fl hp" data-k="hpbar" style="width:82%"></div></div><span class="val hp" data-k="hp">82</span></div>
                <div class="row"><span>SHIELD</span><div class="trk"><div class="fl sh" data-k="shbar" style="width:64%"></div></div><span class="val sh" data-k="sh">64</span></div>
                <div class="row"><span>STAMINA</span><div class="trk"><div class="fl st" style="width:91%"></div></div><span class="val st">91</span></div>
              </div>
              <div class="card ammo-card">
                <div class="ammo-big" data-k="ammo">24</div>
                <div class="sub">RESERVE 120 · AUTO</div>
              </div>
            </div>
          </div>
        `,
        mount(root, { sfx }) {
          return attachHudSim(root, root.querySelector('canvas'), sfx, (s) => {
            root.querySelector('[data-k="hpbar"]').style.width = `${s.hp}%`;
            root.querySelector('[data-k="hp"]').textContent = s.hp;
            root.querySelector('[data-k="shbar"]').style.width = `${s.shield}%`;
            root.querySelector('[data-k="sh"]').textContent = s.shield;
            root.querySelector('[data-k="ammo"]').textContent = s.ammo;
          });
        },
      },
    },
  },

  // DUEL 04: Soft Scrim / Floating Glyphs vs Solid Stepped Matte Plates
  {
    id: 'd04-hud-backing',
    contextBadge: 'TACTICAL HUD',
    axis: 'Readability Over Daylight Scene: Floating Glyphs + Soft Scrim vs Solid High-Opacity Chassis Plates',
    interactHint: 'Особое внимание — на верхний компас и уведомление поверх яркого неба. Используй режим Curtain (V) или Toggle (Space)!',
    variants: {
      left: {
        id: 'soft-scrim-floating',
        secretLabel: 'Плавающая типографика поверх градиентного scrim (минимум прямоугольников)',
        css: `
          ${SIM_BAR_CSS}
          .top-fade { position: absolute; top: 0; left: 0; right: 0; height: 110px; background: linear-gradient(to bottom, rgba(10,12,15,0.62), transparent); pointer-events: none; }
          .bot-fade { position: absolute; bottom: 0; left: 0; right: 0; height: 120px; background: linear-gradient(to top, rgba(10,12,15,0.78), transparent); pointer-events: none; }
          .feed { position: absolute; top: 18px; left: 20px; font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: #fff; text-shadow: 0 1px 4px rgba(0,0,0,0.9); line-height: 1.65; }
          .feed .dim { color: rgba(255,255,255,0.68); }
          .squad { position: absolute; bottom: 20px; left: 20px; display: flex; flex-direction: column; gap: 6px; }
          .mate { display: flex; align-items: center; gap: 8px; font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: #fff; text-shadow: 0 1px 4px rgba(0,0,0,0.95); }
          .mbar { width: 72px; height: 3px; background: rgba(255,255,255,0.22); }
          .mfill { height: 100%; background: #fff; }
          .abilities { position: absolute; bottom: 20px; right: 20px; display: flex; gap: 14px; }
          .ab { text-align: center; color: #fff; text-shadow: 0 1px 5px rgba(0,0,0,0.95); }
          .ab-key { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #f0b44c; margin-bottom: 2px; }
          .ab-name { font-family: 'Chakra Petch', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 0.06em; }
        `,
        html: `
          <div class="hud-stage">
            <canvas class="hud-canvas"></canvas>
            <div class="top-fade"></div><div class="bot-fade"></div>
            ${SIM_BAR_HTML}
            <div class="feed">
              <div><span style="color:#f0b44c">▲</span> SQUAD LEAD MARKED OVERWATCH</div>
              <div class="dim">03:41 · DRONE RECON ONLINE</div>
            </div>
            <div class="squad">
              <div class="mate"><span>VEX-01</span><div class="mbar"><div class="mfill" data-k="hpbar" style="width:82%"></div></div><span data-k="hp">82</span></div>
              <div class="mate"><span>KIRA-2</span><div class="mbar"><div class="mfill" style="width:94%"></div></div><span>94</span></div>
            </div>
            <div class="abilities">
              <div class="ab"><div class="ab-key">[Q]</div><div class="ab-name">SMOKE · 2</div></div>
              <div class="ab"><div class="ab-key">[E]</div><div class="ab-name">PULSE · RDY</div></div>
              <div class="ab"><div class="ab-key">[R]</div><div class="ab-name" data-k="ammo">24 / 120</div></div>
            </div>
          </div>
        `,
        mount(root, { sfx }) {
          return attachHudSim(root, root.querySelector('canvas'), sfx, (s) => {
            root.querySelector('[data-k="hpbar"]').style.width = `${s.hp}%`;
            root.querySelector('[data-k="hp"]').textContent = s.hp;
            root.querySelector('[data-k="ammo"]').textContent = `${s.ammo} / 120`;
          });
        },
      },
      right: {
        id: 'solid-matte-plates',
        secretLabel: 'Плотные матовые подложки-шасси (100% стабильный контраст на любом фоне)',
        css: `
          ${SIM_BAR_CSS}
          .plate { background: #13161a; border: 1px solid #303740; padding: 7px 11px; color: #edf1f5; }
          .feed { position: absolute; top: 18px; left: 18px; font-family: 'IBM Plex Mono', monospace; font-size: 11px; line-height: 1.55; border-left: 2px solid #f0b44c; }
          .feed .dim { color: #8c96a3; }
          .squad { position: absolute; bottom: 18px; left: 18px; display: flex; flex-direction: column; gap: 5px; }
          .mate { display: flex; align-items: center; gap: 8px; font-family: 'IBM Plex Mono', monospace; font-size: 11px; }
          .mbar { width: 72px; height: 4px; background: #262c34; }
          .mfill { height: 100%; background: #eef2f6; }
          .abilities { position: absolute; bottom: 18px; right: 18px; display: flex; gap: 6px; }
          .ab { min-width: 78px; text-align: center; }
          .ab-key { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #f0b44c; border-bottom: 1px solid #2a3038; padding-bottom: 3px; margin-bottom: 4px; }
          .ab-name { font-family: 'Chakra Petch', sans-serif; font-size: 12px; font-weight: 700; }
        `,
        html: `
          <div class="hud-stage">
            <canvas class="hud-canvas"></canvas>
            ${SIM_BAR_HTML}
            <div class="plate feed">
              <div><span style="color:#f0b44c">▲</span> SQUAD LEAD MARKED OVERWATCH</div>
              <div class="dim">03:41 · DRONE RECON ONLINE</div>
            </div>
            <div class="squad">
              <div class="plate mate"><span>VEX-01</span><div class="mbar"><div class="mfill" data-k="hpbar" style="width:82%"></div></div><span data-k="hp">82</span></div>
              <div class="plate mate"><span>KIRA-2</span><div class="mbar"><div class="mfill" style="width:94%"></div></div><span>94</span></div>
            </div>
            <div class="abilities">
              <div class="plate ab"><div class="ab-key">[Q]</div><div class="ab-name">SMOKE · 2</div></div>
              <div class="plate ab"><div class="ab-key">[E]</div><div class="ab-name">PULSE</div></div>
              <div class="plate ab"><div class="ab-key">[R]</div><div class="ab-name" data-k="ammo">24 / 120</div></div>
            </div>
          </div>
        `,
        mount(root, { sfx }) {
          return attachHudSim(root, root.querySelector('canvas'), sfx, (s) => {
            root.querySelector('[data-k="hpbar"]').style.width = `${s.hp}%`;
            root.querySelector('[data-k="hp"]').textContent = s.hp;
            root.querySelector('[data-k="ammo"]').textContent = `${s.ammo} / 120`;
          });
        },
      },
    },
  },
];
