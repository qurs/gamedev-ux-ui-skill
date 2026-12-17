import { startVoxelBackdrop } from './shared-canvas.js';

// Crisp custom SVG voxel/sandbox item sprites (zero emojis, zero blurry stock icons)
const ITEMS = [
  {
    id: 'pick',
    name: 'Obsidian Pickaxe',
    tier: 'EPIC',
    tierColor: '#c98aff',
    count: 1,
    dmg: 6.4,
    spd: 1.2,
    dur: '1420 / 1561',
    deltaDmg: '+1.4',
    deltaSpd: '-0.1',
    lore: 'Quenched in basalt vents. Ignores deep-slate hardness.',
    svg: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="3" y="2" width="8" height="2" fill="#5e4b7a"/><rect x="9" y="3" width="3" height="3" fill="#896eb3"/><rect x="11" y="5" width="2" height="5" fill="#5e4b7a"/><rect x="8" y="6" width="2" height="2" fill="#8d623b"/><rect x="6" y="8" width="2" height="2" fill="#734f2e"/><rect x="4" y="10" width="2" height="2" fill="#8d623b"/><rect x="2" y="12" width="2" height="2" fill="#5c3e24"/></svg>`,
  },
  {
    id: 'core',
    name: 'Redstone Capacitor',
    tier: 'RARE',
    tierColor: '#e86850',
    count: 16,
    dmg: 0,
    spd: 0,
    dur: 'STACK 16/64',
    deltaDmg: '—',
    deltaSpd: '+15 TICK',
    lore: 'Stores 15 ticks of signal charge for Rust-tick contraptions.',
    svg: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="3" y="3" width="10" height="10" fill="#474b52"/><rect x="4" y="4" width="8" height="8" fill="#23252a"/><rect x="6" y="5" width="4" height="6" fill="#d93b2b"/><rect x="7" y="6" width="2" height="4" fill="#ff8266"/><rect x="2" y="7" width="2" height="2" fill="#c78b4b"/><rect x="12" y="7" width="2" height="2" fill="#c78b4b"/></svg>`,
  },
  {
    id: 'lantern',
    name: 'Soul Forged Lantern',
    tier: 'UNCOMMON',
    tierColor: '#67c3c9',
    count: 4,
    dmg: 0,
    spd: 0,
    dur: 'LIGHT LVL 14',
    deltaDmg: '—',
    deltaSpd: '+2 RAD',
    lore: 'Burns cold cyan flame. Repels cavern stalkers.',
    svg: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="6" y="2" width="4" height="2" fill="#565e69"/><rect x="4" y="4" width="8" height="2" fill="#3a4048"/><rect x="5" y="6" width="6" height="6" fill="#327c85"/><rect x="6" y="7" width="4" height="4" fill="#8be8f0"/><rect x="4" y="12" width="8" height="2" fill="#3a4048"/></svg>`,
  },
  {
    id: 'ingot',
    name: 'Tungsten Alloy Bar',
    tier: 'RARE',
    tierColor: '#d9b566',
    count: 32,
    dmg: 0,
    spd: 0,
    dur: 'MASS 4.2 KG',
    deltaDmg: '+2 ARM',
    deltaSpd: '—',
    lore: 'Dense smelted bar for heavy blast doors and armor plates.',
    svg: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="3" y="6" width="10" height="5" fill="#6f7882"/><rect x="4" y="5" width="8" height="2" fill="#a8b4c0"/><rect x="3" y="10" width="10" height="2" fill="#464d54"/><rect x="5" y="6" width="3" height="1" fill="#dbe3ec"/></svg>`,
  },
  {
    id: 'blade',
    name: 'Basalt Cleaver',
    tier: 'EPIC',
    tierColor: '#e5a93b',
    count: 1,
    dmg: 9.2,
    spd: 0.9,
    dur: '890 / 1024',
    deltaDmg: '+2.8',
    deltaSpd: '-0.3',
    lore: 'Heavy edge forged on a magma anvil. Cleaves shields.',
    svg: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="10" y="2" width="4" height="4" fill="#cfd6de"/><rect x="8" y="4" width="4" height="4" fill="#9ba4ae"/><rect x="6" y="6" width="4" height="4" fill="#707882"/><rect x="4" y="9" width="4" height="2" fill="#b88446"/><rect x="3" y="11" width="2" height="3" fill="#6e4b28"/></svg>`,
  },
  {
    id: 'pearl',
    name: 'Phase Shard',
    tier: 'RARE',
    tierColor: '#56c29b',
    count: 9,
    dmg: 0,
    spd: 0,
    dur: 'COOLDOWN 3.5S',
    deltaDmg: '—',
    deltaSpd: 'BLINK 28M',
    lore: 'Fractured spatial crystal. Throw to warp instantaneously.',
    svg: `<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="5" y="3" width="6" height="10" fill="#1d594c"/><rect x="3" y="5" width="10" height="6" fill="#2a7d6a"/><rect x="5" y="5" width="6" height="6" fill="#4ec7a5"/><rect x="6" y="6" width="2" height="2" fill="#b7f5e1"/></svg>`,
  },
];

const RECIPES = [
  { name: 'Blast Furnace MK-II', out: ITEMS[3], reqs: [['Tungsten Alloy', 4, 32], ['Redstone Cap.', 2, 16], ['Soul Lantern', 1, 4]], canCraft: true },
  { name: 'Phase Beacon', out: ITEMS[5], reqs: [['Phase Shard', 4, 9], ['Tungsten Alloy', 6, 32], ['Redstone Cap.', 4, 16]], canCraft: true },
  { name: 'Void Quarry Core', out: ITEMS[1], reqs: [['Obsidian Pick', 1, 1], ['Phase Shard', 12, 9], ['Redstone Cap.', 8, 16]], canCraft: false },
];

function buildGridSlots(total = 18) {
  return Array.from({ length: total }, (_, idx) => ITEMS[idx] || null);
}

export const VOXEL_INVENTORY_DUELS = [
  // DUEL 05: Beveled 9-Slice Pixel Tactility vs Crisp Modern Flat Vector Grid
  {
    id: 'd05-voxel-slot-craft',
    contextBadge: 'VOXEL / HORIZON',
    axis: 'Voxel Inventory Slot Craft: Beveled 9-Slice Inset Depth vs Clean Flat-Vector Crisp Dividers',
    interactHint: 'Наводи и кликай по слотам инвентаря — сравни тактильность сетки и ощущение глубины.',
    variants: {
      left: {
        id: 'voxel-beveled-9slice',
        secretLabel: 'Пиксель-аутентичные скосы 9-slice (вдавленные слоты со светотенью кромки)',
        css: `
          .wrap { position: relative; width: 100%; height: 100%; display: grid; place-items: center; overflow: hidden; }
          canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
          .win {
            position: relative; z-index: 2; width: min(470px, 92%); background: #2c2d31;
            border: 3px solid #121316;
            box-shadow: inset 3px 3px 0 #484a52, inset -3px -3px 0 #1b1c20, 0 16px 40px rgba(0,0,0,0.65);
            padding: 14px;
          }
          .hdr { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; font-family: 'Silkscreen', monospace; font-size: 12px; color: #e2e4e8; text-shadow: 2px 2px 0 #141518; }
          .grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; }
          .slot {
            aspect-ratio: 1; background: #1d1e22; position: relative; cursor: pointer; display: grid; place-items: center;
            box-shadow: inset 2px 2px 0 #0f1013, inset -2px -2px 0 #3f424a;
            transition: background 60ms steps(2);
          }
          .slot:hover { background: #2d3038; box-shadow: inset 2px 2px 0 #0f1013, inset -2px -2px 0 #666c78, 0 0 0 2px #e5a93b; z-index: 3; }
          .slot.active { background: #36342c; box-shadow: inset 2px 2px 0 #161410, inset -2px -2px 0 #b88c3b, 0 0 0 2px #f2c14e; }
          .slot svg { width: 70%; height: 70%; image-rendering: pixelated; }
          .cnt { position: absolute; right: 4px; bottom: 2px; font-family: 'Silkscreen', monospace; font-size: 10px; color: #fff; text-shadow: 2px 2px 0 #000; }
          .foot { margin-top: 10px; padding-top: 8px; border-top: 2px solid #1b1c20; display: flex; justify-content: space-between; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #b5bac4; }
        `,
        html: `
          <div class="wrap">
            <canvas></canvas>
            <div class="win">
              <div class="hdr"><span>STORAGE CHEST · HORIZON</span><span style="color:#9ea4b0">6 / 18</span></div>
              <div class="grid" data-k="grid"></div>
              <div class="foot"><span data-k="sel">Selected: Obsidian Pickaxe</span><span>[SHIFT+CLICK] MOVE</span></div>
            </div>
          </div>
        `,
        mount(root, { sfx }) {
          const bg = startVoxelBackdrop(root.querySelector('canvas'));
          const grid = root.querySelector('[data-k="grid"]');
          const sel = root.querySelector('[data-k="sel"]');
          const slots = buildGridSlots(18);
          grid.innerHTML = slots.map((it, i) => `
            <button type="button" class="slot ${i === 0 ? 'active' : ''}" data-idx="${i}">
              ${it ? it.svg + (it.count > 1 ? `<span class="cnt">${it.count}</span>` : '') : ''}
            </button>
          `).join('');
          grid.querySelectorAll('.slot').forEach((btn) => {
            btn.addEventListener('mouseenter', () => sfx.tick(820, 0.014, 0.025));
            btn.addEventListener('click', () => {
              sfx.snap(380);
              grid.querySelectorAll('.slot').forEach((b) => b.classList.remove('active'));
              btn.classList.add('active');
              const it = slots[Number(btn.dataset.idx)];
              sel.textContent = it ? `Selected: ${it.name} (${it.tier})` : 'Empty slot';
            });
          });
          return () => bg.destroy();
        },
      },
      right: {
        id: 'voxel-flat-crisp-grid',
        secretLabel: 'Чистая плоская crisp-сетка с 1px архитектурными разделителями (без bevel)',
        css: `
          .wrap { position: relative; width: 100%; height: 100%; display: grid; place-items: center; overflow: hidden; }
          canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
          .win {
            position: relative; z-index: 2; width: min(470px, 92%); background: #14161a;
            border: 1px solid #353a44; padding: 14px; box-shadow: 0 20px 44px rgba(0,0,0,0.62);
          }
          .hdr { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; font-family: 'Space Grotesk', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 0.06em; color: #f1f3f7; }
          .grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 1px; background: #2c313a; border: 1px solid #2c313a; }
          .slot {
            aspect-ratio: 1; background: #181b20; border: 0; position: relative; cursor: pointer; display: grid; place-items: center;
            transition: background 80ms ease;
          }
          .slot:hover { background: #232831; }
          .slot.active { background: #26221b; box-shadow: inset 0 0 0 1.5px #e5a93b; z-index: 2; }
          .slot svg { width: 66%; height: 66%; image-rendering: pixelated; }
          .cnt { position: absolute; right: 5px; bottom: 3px; font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 700; color: #e8ecf2; }
          .foot { margin-top: 10px; padding-top: 8px; border-top: 1px solid #282c34; display: flex; justify-content: space-between; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8c95a3; }
        `,
        html: `
          <div class="wrap">
            <canvas></canvas>
            <div class="win">
              <div class="hdr"><span>STORAGE CHEST · HORIZON</span><span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#8c95a3">06 / 18</span></div>
              <div class="grid" data-k="grid"></div>
              <div class="foot"><span data-k="sel">Selected: Obsidian Pickaxe</span><span>[SHIFT+CLICK] MOVE</span></div>
            </div>
          </div>
        `,
        mount(root, { sfx }) {
          const bg = startVoxelBackdrop(root.querySelector('canvas'));
          const grid = root.querySelector('[data-k="grid"]');
          const sel = root.querySelector('[data-k="sel"]');
          const slots = buildGridSlots(18);
          grid.innerHTML = slots.map((it, i) => `
            <button type="button" class="slot ${i === 0 ? 'active' : ''}" data-idx="${i}">
              ${it ? it.svg + (it.count > 1 ? `<span class="cnt">${it.count}</span>` : '') : ''}
            </button>
          `).join('');
          grid.querySelectorAll('.slot').forEach((btn) => {
            btn.addEventListener('mouseenter', () => sfx.tick(900, 0.014, 0.025));
            btn.addEventListener('click', () => {
              sfx.snap(440);
              grid.querySelectorAll('.slot').forEach((b) => b.classList.remove('active'));
              btn.classList.add('active');
              const it = slots[Number(btn.dataset.idx)];
              sel.textContent = it ? `Selected: ${it.name} (${it.tier})` : 'Empty slot';
            });
          });
          return () => bg.destroy();
        },
      },
    },
  },

  // DUEL 06: Tooltip Stat Bars + Delta Badges vs Structured Tabular Ledger
  {
    id: 'd06-voxel-tooltip-density',
    contextBadge: 'VOXEL / HORIZON',
    axis: 'Item Tooltip Comparison: Visual Stat-Bars & Delta Badges vs Structured Tabular Numeric Ledger',
    interactHint: 'Наводи на разные предметы слева — смотри, какой тултип считывается быстрее и чище.',
    variants: {
      left: {
        id: 'tooltip-bars-deltas',
        secretLabel: 'Тултип со шкалами прогресса и цветными дельта-бейджами сравнения',
        css: `
          .wrap { position: relative; width: 100%; height: 100%; display: grid; place-items: center; background: #101216; }
          .stage { display: grid; grid-template-columns: 120px 280px; gap: 18px; align-items: start; }
          .items { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
          .slot { aspect-ratio: 1; background: #1a1d24; border: 1px solid #303540; display: grid; place-items: center; cursor: pointer; }
          .slot.active, .slot:hover { border-color: #e5a93b; background: #24231e; }
          .slot svg { width: 68%; height: 68%; }
          .tip { background: #15171c; border: 1px solid #3a404c; padding: 13px 14px; }
          .tier { font-family: 'IBM Plex Mono', monospace; font-size: 9px; letter-spacing: 0.12em; margin-bottom: 2px; }
          .name { font-family: 'Space Grotesk', sans-serif; font-size: 16px; font-weight: 700; color: #f5f7fa; margin-bottom: 10px; }
          .stat { margin-bottom: 8px; }
          .stat-top { display: flex; justify-content: space-between; font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #b8c0cc; margin-bottom: 3px; }
          .delta-pos { color: #5ec48b; background: rgba(94,196,139,0.14); padding: 0 5px; font-size: 10px; }
          .delta-neg { color: #e56b65; background: rgba(229,107,101,0.14); padding: 0 5px; font-size: 10px; }
          .bar { height: 5px; background: #252932; }
          .fill { height: 100%; background: #e5a93b; }
          .lore { margin-top: 10px; padding-top: 8px; border-top: 1px solid #262b34; font-size: 11px; color: #8c95a3; line-height: 1.45; }
        `,
        html: `
          <div class="wrap"><div class="stage">
            <div class="items" data-k="list"></div>
            <div class="tip" data-k="tip"></div>
          </div></div>
        `,
        mount(root, { sfx }) {
          const list = root.querySelector('[data-k="list"]');
          const tip = root.querySelector('[data-k="tip"]');
          const renderTip = (it) => {
            const dmgPct = Math.min(100, Math.round((it.dmg / 10) * 100));
            const spdPct = Math.min(100, Math.round((it.spd / 1.6) * 100));
            tip.innerHTML = `
              <div class="tier" style="color:${it.tierColor}">${it.tier} · EQUIPPED COMPARE</div>
              <div class="name">${it.name}</div>
              <div class="stat">
                <div class="stat-top"><span>ATTACK DMG: <b>${it.dmg || '—'}</b></span><span class="${it.deltaDmg.startsWith('+') ? 'delta-pos' : 'delta-neg'}">${it.deltaDmg}</span></div>
                <div class="bar"><div class="fill" style="width:${dmgPct || 25}%"></div></div>
              </div>
              <div class="stat">
                <div class="stat-top"><span>SWING / RATE: <b>${it.spd || '—'}</b></span><span class="${it.deltaSpd.startsWith('-') ? 'delta-neg' : 'delta-pos'}">${it.deltaSpd}</span></div>
                <div class="bar"><div class="fill" style="width:${spdPct || 55}%;background:#79a7d3"></div></div>
              </div>
              <div class="stat-top" style="margin-top:8px"><span>SPEC</span><span style="color:#e5e9f0">${it.dur}</span></div>
              <div class="lore">${it.lore}</div>
            `;
          };
          list.innerHTML = ITEMS.map((it, i) => `<button type="button" class="slot ${i === 4 ? 'active' : ''}" data-i="${i}">${it.svg}</button>`).join('');
          renderTip(ITEMS[4]);
          list.querySelectorAll('.slot').forEach((el) => {
            el.addEventListener('mouseenter', () => {
              sfx.tick(860, 0.014, 0.02);
              list.querySelectorAll('.slot').forEach((s) => s.classList.remove('active'));
              el.classList.add('active');
              renderTip(ITEMS[Number(el.dataset.i)]);
            });
          });
        },
      },
      right: {
        id: 'tooltip-tabular-ledger',
        secretLabel: 'Строгий табличный регистр тултипа (tabular-nums, выровненные колонки, тихий лор)',
        css: `
          .wrap { position: relative; width: 100%; height: 100%; display: grid; place-items: center; background: #101216; }
          .stage { display: grid; grid-template-columns: 120px 280px; gap: 18px; align-items: start; }
          .items { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
          .slot { aspect-ratio: 1; background: #1a1d24; border: 1px solid #303540; display: grid; place-items: center; cursor: pointer; }
          .slot.active, .slot:hover { border-color: #e5a93b; background: #24231e; }
          .slot svg { width: 68%; height: 68%; }
          .tip { background: #121418; border: 1px solid #414856; border-top: 2px solid var(--tier, #e5a93b); padding: 12px 14px; }
          .top { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 8px; border-bottom: 1px solid #262b33; margin-bottom: 8px; }
          .name { font-family: 'Barlow Condensed', sans-serif; font-size: 20px; font-weight: 700; color: #f6f8fb; letter-spacing: 0.03em; }
          .tier { font-family: 'JetBrains Mono', monospace; font-size: 9px; letter-spacing: 0.1em; }
          table { width: 100%; border-collapse: collapse; font-family: 'JetBrains Mono', monospace; font-size: 11px; font-variant-numeric: tabular-nums; }
          td { padding: 4px 0; border-bottom: 1px dashed #232730; }
          td.k { color: #8c95a3; }
          td.v { text-align: right; color: #eef2f6; font-weight: 600; }
          td.d { text-align: right; width: 64px; font-size: 10px; }
          .pos { color: #63c78e; }
          .neg { color: #e26b65; }
          .lore { margin-top: 9px; font-family: 'Newsreader', Georgia, serif; font-style: italic; font-size: 12.5px; color: #9ea6b2; line-height: 1.4; }
        `,
        html: `
          <div class="wrap"><div class="stage">
            <div class="items" data-k="list"></div>
            <div class="tip" data-k="tip"></div>
          </div></div>
        `,
        mount(root, { sfx }) {
          const list = root.querySelector('[data-k="list"]');
          const tip = root.querySelector('[data-k="tip"]');
          const renderTip = (it) => {
            tip.style.setProperty('--tier', it.tierColor);
            tip.innerHTML = `
              <div class="top">
                <span class="name">${it.name}</span>
                <span class="tier" style="color:${it.tierColor}">${it.tier}</span>
              </div>
              <table>
                <tr><td class="k">DAMAGE</td><td class="v">${it.dmg || '—'}</td><td class="d ${it.deltaDmg.startsWith('+') ? 'pos' : ''}">${it.deltaDmg}</td></tr>
                <tr><td class="k">SPEED</td><td class="v">${it.spd || '—'}</td><td class="d ${it.deltaSpd.startsWith('-') ? 'neg' : 'pos'}">${it.deltaSpd}</td></tr>
                <tr><td class="k">SPEC</td><td class="v" colspan="2">${it.dur}</td></tr>
              </table>
              <div class="lore">“${it.lore}”</div>
            `;
          };
          list.innerHTML = ITEMS.map((it, i) => `<button type="button" class="slot ${i === 4 ? 'active' : ''}" data-i="${i}">${it.svg}</button>`).join('');
          renderTip(ITEMS[4]);
          list.querySelectorAll('.slot').forEach((el) => {
            el.addEventListener('mouseenter', () => {
              sfx.tick(920, 0.014, 0.02);
              list.querySelectorAll('.slot').forEach((s) => s.classList.remove('active'));
              el.classList.add('active');
              renderTip(ITEMS[Number(el.dataset.i)]);
            });
          });
        },
      },
    },
  },

  // DUEL 07: Inline Quick-Craft Drawer vs Split-Pane Recipe Inspector
  {
    id: 'd07-voxel-craft-ergonomics',
    contextBadge: 'VOXEL / HORIZON',
    axis: 'Crafting UX: Inline Quick-Craft Drawer Beside Grid vs Split-Pane Recipe Inspector',
    interactHint: 'Покликай рецепты и кнопку крафта — оцени скорость доступа и ясность нехватки ингредиентов.',
    variants: {
      left: {
        id: 'craft-inline-drawer',
        secretLabel: 'Компактная панель быстрого крафта рядом с инвентарём (1 клик)',
        css: `
          .wrap { width: 100%; height: 100%; display: grid; place-items: center; background: #111317; }
          .layout { display: grid; grid-template-columns: 170px 260px; gap: 10px; width: min(460px, 94%); }
          .box { background: #171a20; border: 1px solid #2e343e; padding: 10px; }
          .ttl { font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.1em; color: #8c96a4; margin-bottom: 8px; }
          .qlist { display: flex; flex-direction: column; gap: 5px; }
          .qbtn {
            display: flex; align-items: center; gap: 8px; width: 100%; text-align: left; padding: 6px;
            background: #1e222a; border: 1px solid #323946; color: #eef2f7; cursor: pointer; font-size: 11px;
          }
          .qbtn:hover:not(:disabled) { border-color: #e5a93b; background: #26241d; }
          .qbtn:disabled { opacity: 0.42; cursor: not-allowed; }
          .qbtn svg { width: 22px; height: 22px; flex-shrink: 0; }
          .inv-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; }
          .slot { aspect-ratio: 1; background: #121419; border: 1px solid #2a2f39; display: grid; place-items: center; position: relative; }
          .slot svg { width: 64%; height: 64%; }
          .cnt { position: absolute; right: 3px; bottom: 2px; font-family: 'JetBrains Mono', monospace; font-size: 9px; color: #d5dce4; }
          .toast { margin-top: 8px; font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #63c78e; min-height: 15px; }
        `,
        html: `
          <div class="wrap"><div class="layout">
            <div class="box">
              <div class="ttl">QUICK CRAFT</div>
              <div class="qlist" data-k="qlist"></div>
              <div class="toast" data-k="toast"></div>
            </div>
            <div class="box">
              <div class="ttl">BACKPACK · 6 ITEMS</div>
              <div class="inv-grid" data-k="inv"></div>
            </div>
          </div></div>
        `,
        mount(root, { sfx }) {
          const qlist = root.querySelector('[data-k="qlist"]');
          const inv = root.querySelector('[data-k="inv"]');
          const toast = root.querySelector('[data-k="toast"]');
          qlist.innerHTML = RECIPES.map((r, i) => `
            <button type="button" class="qbtn" data-i="${i}" ${r.canCraft ? '' : 'disabled'}>
              ${r.out.svg}<div><div style="font-weight:600">${r.name}</div><div style="font-size:9px;color:#8e97a5">${r.canCraft ? 'Ready · 1 click' : 'Missing Shard (9/12)'}</div></div>
            </button>
          `).join('');
          inv.innerHTML = buildGridSlots(12).map((it) => `<div class="slot">${it ? it.svg + (it.count > 1 ? `<span class="cnt">${it.count}</span>` : '') : ''}</div>`).join('');
          qlist.querySelectorAll('.qbtn').forEach((b) => {
            b.addEventListener('click', () => {
              sfx.snap(520);
              toast.textContent = `+1 ${RECIPES[Number(b.dataset.i)].name}`;
            });
          });
        },
      },
      right: {
        id: 'craft-split-inspector',
        secretLabel: 'Фокусный сплит-инспектор рецепта с явным чеклистом ресурсов и кнопкой крафта',
        css: `
          .wrap { width: 100%; height: 100%; display: grid; place-items: center; background: #111317; }
          .win { width: min(460px, 94%); background: #16191f; border: 1px solid #303742; display: grid; grid-template-columns: 165px 1fr; }
          .left { border-right: 1px solid #2a303a; padding: 10px; }
          .right { padding: 12px 14px; display: flex; flex-direction: column; justify-content: space-between; }
          .ttl { font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.1em; color: #8c96a4; margin-bottom: 8px; }
          .ritem {
            display: flex; align-items: center; gap: 7px; width: 100%; text-align: left; padding: 7px; margin-bottom: 4px;
            background: transparent; border: 1px solid transparent; color: #c7cfd9; cursor: pointer; font-size: 11px;
          }
          .ritem:hover { background: #1f242d; }
          .ritem.active { background: #23221c; border-color: #e5a93b; color: #fff; }
          .ritem svg { width: 18px; height: 18px; flex-shrink: 0; }
          .det-head { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
          .det-head svg { width: 32px; height: 32px; background: #101216; border: 1px solid #2f3642; padding: 4px; }
          .req { display: flex; justify-content: space-between; font-family: 'JetBrains Mono', monospace; font-size: 11px; padding: 5px 0; border-bottom: 1px solid #222730; }
          .ok { color: #63c78e; }
          .miss { color: #e26b65; }
          .craft-btn {
            margin-top: 12px; width: 100%; padding: 8px; border: 1px solid #e5a93b; background: #e5a93b; color: #121212;
            font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700; cursor: pointer;
          }
          .craft-btn:disabled { background: #262b33; border-color: #363d49; color: #7c8492; cursor: not-allowed; }
        `,
        html: `
          <div class="wrap"><div class="win">
            <div class="left"><div class="ttl">RECIPES</div><div data-k="list"></div></div>
            <div class="right" data-k="detail"></div>
          </div></div>
        `,
        mount(root, { sfx }) {
          const list = root.querySelector('[data-k="list"]');
          const detail = root.querySelector('[data-k="detail"]');
          let selected = 0;
          const renderDetail = () => {
            const r = RECIPES[selected];
            detail.innerHTML = `
              <div>
                <div class="det-head">${r.out.svg}<div><div style="font-weight:700;font-size:14px;color:#fff">${r.name}</div><div style="font-size:10px;color:#8c96a4;font-family:'JetBrains Mono',monospace">WORKBENCH TIER II</div></div></div>
                ${r.reqs.map(([n, need, have]) => `
                  <div class="req"><span style="color:#cfd6e0">${n}</span><span class="${have >= need ? 'ok' : 'miss'}">${have} / ${need}</span></div>
                `).join('')}
              </div>
              <button type="button" class="craft-btn" data-k="go" ${r.canCraft ? '' : 'disabled'}>${r.canCraft ? 'CRAFT ITEM [SPACE]' : 'INSUFFICIENT MATERIALS'}</button>
            `;
            detail.querySelector('[data-k="go"]')?.addEventListener('click', (e) => {
              sfx.snap(520);
              e.target.textContent = 'CRAFTED ✓';
            });
          };
          list.innerHTML = RECIPES.map((r, i) => `
            <button type="button" class="ritem ${i === 0 ? 'active' : ''}" data-i="${i}">${r.out.svg}<span>${r.name}</span></button>
          `).join('');
          renderDetail();
          list.querySelectorAll('.ritem').forEach((b) => {
            b.addEventListener('click', () => {
              sfx.tick(840, 0.018, 0.03);
              selected = Number(b.dataset.i);
              list.querySelectorAll('.ritem').forEach((x) => x.classList.remove('active'));
              b.classList.add('active');
              renderDetail();
            });
          });
        },
      },
    },
  },

  // DUEL 08: Pixel/Bitmap Display Typography vs Modern Condensed Grotesk in Voxel UI
  {
    id: 'd08-voxel-typography',
    contextBadge: 'VOXEL / HORIZON',
    axis: 'Voxel Typography: Crisp Pixel/Bitmap Headers + Mono vs Refined Condensed Sans + Tabular Mono',
    interactHint: 'Сравни читаемость текста, координат и статов сервера в воксельной игре.',
    variants: {
      left: {
        id: 'voxel-pixel-display',
        secretLabel: 'Пиксельные display-заголовки (Silkscreen) + crisp monospace для цифр',
        css: `
          .wrap { position: relative; width: 100%; height: 100%; display: grid; place-items: center; overflow: hidden; }
          canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
          .card { position: relative; z-index: 2; width: min(440px, 92%); background: #191b20; border: 2px solid #3c424d; padding: 16px; }
          .h1 { font-family: 'Silkscreen', monospace; font-size: 16px; color: #f4f6fa; letter-spacing: 0.02em; margin-bottom: 4px; }
          .sub { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: #8c96a4; margin-bottom: 14px; }
          .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 14px; }
          .st { background: #121418; border: 1px solid #2b303a; padding: 8px; }
          .sk { font-family: 'Silkscreen', monospace; font-size: 9px; color: #8d96a5; }
          .sv { font-family: 'JetBrains Mono', monospace; font-size: 15px; font-weight: 700; color: #f0b44c; margin-top: 3px; }
          .hotbar { display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; }
          .hb { aspect-ratio: 1; background: #121418; border: 2px solid #2f3540; display: grid; place-items: center; position: relative; }
          .hb.on { border-color: #f0b44c; }
          .hb svg { width: 66%; height: 66%; }
          .hk { position: absolute; top: 2px; left: 4px; font-family: 'Silkscreen', monospace; font-size: 8px; color: #7e8795; }
        `,
        html: `
          <div class="wrap"><canvas></canvas><div class="card">
            <div class="h1">HORIZON // CHUNK 48,-12</div>
            <div class="sub">BIOME: BASALT DELTA · RUST TICK 20.0 TPS · PING 18MS</div>
            <div class="stats">
              <div class="st"><div class="sk">DEPTH</div><div class="sv">Y -42</div></div>
              <div class="st"><div class="sk">LIGHT</div><div class="sv">14 LVL</div></div>
              <div class="st"><div class="sk">LOAD</div><div class="sv">68%</div></div>
            </div>
            <div class="hotbar">${ITEMS.map((it, i) => `<div class="hb ${i === 0 ? 'on' : ''}"><span class="hk">${i + 1}</span>${it.svg}</div>`).join('')}</div>
          </div></div>
        `,
        mount(root) {
          const bg = startVoxelBackdrop(root.querySelector('canvas'));
          return () => bg.destroy();
        },
      },
      right: {
        id: 'voxel-modern-condensed',
        secretLabel: 'Узкий индустриальный гротеск (Barlow Condensed) + tabular mono (осовремененный воксель)',
        css: `
          .wrap { position: relative; width: 100%; height: 100%; display: grid; place-items: center; overflow: hidden; }
          canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
          .card { position: relative; z-index: 2; width: min(440px, 92%); background: #15171c; border: 1px solid #353b46; padding: 16px; }
          .h1 { font-family: 'Barlow Condensed', sans-serif; font-size: 24px; font-weight: 700; color: #f6f8fb; letter-spacing: 0.05em; line-height: 1; margin-bottom: 4px; }
          .sub { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: #8c96a4; margin-bottom: 14px; }
          .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 14px; }
          .st { background: #101216; border: 1px solid #282d36; padding: 8px 10px; }
          .sk { font-family: 'IBM Plex Mono', monospace; font-size: 9px; letter-spacing: 0.1em; color: #8d96a5; }
          .sv { font-family: 'Barlow Condensed', sans-serif; font-size: 22px; font-weight: 700; color: #f0b44c; margin-top: 1px; font-variant-numeric: tabular-nums; }
          .hotbar { display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; }
          .hb { aspect-ratio: 1; background: #101216; border: 1px solid #2d333d; display: grid; place-items: center; position: relative; }
          .hb.on { border-color: #f0b44c; background: #211d15; }
          .hb svg { width: 64%; height: 64%; }
          .hk { position: absolute; top: 3px; left: 5px; font-family: 'IBM Plex Mono', monospace; font-size: 9px; color: #7e8795; }
        `,
        html: `
          <div class="wrap"><canvas></canvas><div class="card">
            <div class="h1">HORIZON // CHUNK 48, −12</div>
            <div class="sub">BIOME: BASALT DELTA · RUST TICK 20.0 TPS · PING 18MS</div>
            <div class="stats">
              <div class="st"><div class="sk">DEPTH</div><div class="sv">Y −42</div></div>
              <div class="st"><div class="sk">LIGHT</div><div class="sv">14 LVL</div></div>
              <div class="st"><div class="sk">LOAD</div><div class="sv">68%</div></div>
            </div>
            <div class="hotbar">${ITEMS.map((it, i) => `<div class="hb ${i === 0 ? 'on' : ''}"><span class="hk">${i + 1}</span>${it.svg}</div>`).join('')}</div>
          </div></div>
        `,
        mount(root) {
          const bg = startVoxelBackdrop(root.querySelector('canvas'));
          return () => bg.destroy();
        },
      },
    },
  },
];
