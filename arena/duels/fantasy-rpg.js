import { startFantasyBackdrop } from './shared-canvas.js';

const RELICS = [
  {
    name: 'Ashen Thurible',
    tag: 'CURSED RELIC',
    effect: '+35% Crit Damage',
    drawback: '-15 Max Vitality',
    lore: 'Swung through catacomb smoke until the brass turned black.',
    emblem: `<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="26" r="12" stroke="currentColor" stroke-width="1.8"/><path d="M24 6v8M16 14h16M18 26h12M24 20v12M19 38l5 4 5-4" stroke="currentColor" stroke-width="1.6"/></svg>`,
  },
  {
    name: 'Oathbreaker Seal',
    tag: 'BLOOD BOON',
    effect: 'Parry restores 12 Stamina',
    drawback: 'Guard breaks 20% faster',
    lore: 'Cracked wax stamped by a garrison that never surrendered.',
    emblem: `<svg viewBox="0 0 48 48" fill="none"><polygon points="24,6 40,16 40,32 24,42 8,32 8,16" stroke="currentColor" stroke-width="1.8"/><path d="M16 18l16 12M32 18L16 30" stroke="currentColor" stroke-width="1.6"/></svg>`,
  },
  {
    name: 'Vesper Bell',
    tag: 'ECHO CHARM',
    effect: 'Dodges leave 1.5s decoy',
    drawback: '+0.4s Roll Recovery',
    lore: 'Its bronze tongue rings only for those who refuse to fall.',
    emblem: `<svg viewBox="0 0 48 48" fill="none"><path d="M14 34h20l-3-16a7 7 0 0 0-14 0l-3 16Z" stroke="currentColor" stroke-width="1.8"/><circle cx="24" cy="38" r="2.5" fill="currentColor"/><path d="M24 7v4" stroke="currentColor" stroke-width="1.8"/></svg>`,
  },
];

export const FANTASY_RPG_DUELS = [
  // DUEL 09: Tactile Materiality/Slate/Brass vs Razor-Clean Obsidian Editorial Luxury
  {
    id: 'd09-rpg-materiality',
    contextBadge: 'FANTASY / RPG',
    axis: 'RPG Surface Craft: Tactile Carved Slate & Warm Brass vs Razor-Clean Obsidian Editorial Serif',
    interactHint: 'Наводи на характеристики и кнопки действий — оцени баланс атмосферы и чистоты чтения.',
    variants: {
      left: {
        id: 'rpg-tactile-slate-brass',
        secretLabel: 'Тактильный тёмный сланец с зерном, резными углами и тёплой латунной кромкой',
        css: `
          .wrap { position: relative; width: 100%; height: 100%; display: grid; place-items: center; overflow: hidden; }
          canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
          .sheet {
            position: relative; z-index: 2; width: min(440px, 92%); padding: 20px 22px;
            background:
              radial-gradient(circle at 20% 0%, rgba(196,154,92,0.12), transparent 55%),
              repeating-linear-gradient(45deg, rgba(255,255,255,0.014) 0 2px, transparent 2px 5px),
              #1b1816;
            border: 1px solid #6b573c;
            box-shadow: inset 0 0 0 4px #141110, inset 0 0 0 5px rgba(176,141,87,0.35), 0 20px 44px rgba(0,0,0,0.75);
            color: #e9dfd0;
          }
          .corner { position: absolute; width: 10px; height: 10px; border: 2px solid #c49b5a; }
          .tl { top: 4px; left: 4px; border-right: 0; border-bottom: 0; }
          .tr { top: 4px; right: 4px; border-left: 0; border-bottom: 0; }
          .bl { bottom: 4px; left: 4px; border-right: 0; border-top: 0; }
          .br { bottom: 4px; right: 4px; border-left: 0; border-top: 0; }
          .title { font-family: 'Cinzel', Georgia, serif; font-size: 20px; font-weight: 700; color: #f0d7a7; letter-spacing: 0.08em; text-align: center; }
          .sub { font-family: 'Newsreader', Georgia, serif; font-style: italic; font-size: 13px; color: #a89984; text-align: center; margin: 2px 0 14px; }
          .rows { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
          .row { display: flex; justify-content: space-between; align-items: center; padding: 7px 10px; background: rgba(12,10,9,0.55); border: 1px solid rgba(176,141,87,0.22); }
          .row:hover { border-color: #c49b5a; background: rgba(196,155,90,0.09); }
          .rk { font-family: 'Cinzel', serif; font-size: 11px; letter-spacing: 0.08em; color: #c7b8a1; }
          .rv { font-family: 'IBM Plex Mono', monospace; font-size: 13px; font-weight: 600; color: #f4e6cc; }
          .acts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
          .btn {
            padding: 9px; font-family: 'Cinzel', serif; font-size: 11px; font-weight: 700; letter-spacing: 0.1em;
            background: linear-gradient(to bottom, #3a2f22, #261e16); border: 1px solid #b89154; color: #f4dfb4; cursor: pointer;
          }
          .btn:hover { background: #b89154; color: #16110c; }
          .btn.sec { background: #191614; border-color: #4d4237; color: #b5a898; }
          .btn.sec:hover { border-color: #9c8870; color: #efe5d5; }
        `,
        html: `
          <div class="wrap"><canvas></canvas><div class="sheet">
            <span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
            <div class="title">WARDEN OF ASH</div>
            <div class="sub">Level 14 · Oath of the Hollow Kiln</div>
            <div class="rows">
              <div class="row"><span class="rk">VITALITY</span><span class="rv">340 / 340</span></div>
              <div class="row"><span class="rk">POISE</span><span class="rv">68.5</span></div>
              <div class="row"><span class="rk">ASHEN RESOLVE</span><span class="rv">+24% CRIT</span></div>
            </div>
            <div class="acts">
              <button type="button" class="btn" data-k="lvl">KINDLE LEVEL</button>
              <button type="button" class="btn sec">INSPECT OATH</button>
            </div>
          </div></div>
        `,
        mount(root, { sfx }) {
          const bg = startFantasyBackdrop(root.querySelector('canvas'));
          root.querySelectorAll('.btn').forEach((b) => {
            b.addEventListener('mouseenter', () => sfx.tick(620, 0.02, 0.025));
            b.addEventListener('click', () => { sfx.snap(310); b.textContent = 'CONFIRMED'; });
          });
          return () => bg.destroy();
        },
      },
      right: {
        id: 'rpg-obsidian-editorial',
        secretLabel: 'Минималистичный тёмно-чернильный люкс (Elden Ring / NieR: тонкие линии и сериф)',
        css: `
          .wrap { position: relative; width: 100%; height: 100%; display: grid; place-items: center; overflow: hidden; }
          canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
          .sheet {
            position: relative; z-index: 2; width: min(440px, 92%); padding: 24px 26px;
            background: rgba(11, 10, 11, 0.9); border-top: 1px solid rgba(226, 206, 174, 0.45); border-bottom: 1px solid rgba(226, 206, 174, 0.25);
            color: #ece6dc;
          }
          .kicker { font-family: 'IBM Plex Mono', monospace; font-size: 9px; letter-spacing: 0.22em; color: #9c9182; margin-bottom: 4px; }
          .title { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 32px; font-weight: 600; color: #f6f0e4; line-height: 1; letter-spacing: 0.03em; }
          .rule { height: 1px; background: linear-gradient(to right, rgba(224,198,154,0.6), transparent); margin: 12px 0 14px; }
          .row { display: flex; justify-content: space-between; align-items: baseline; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.08); transition: padding-left 120ms ease; }
          .row:hover { padding-left: 6px; border-bottom-color: rgba(224,198,154,0.45); }
          .rk { font-family: 'Newsreader', Georgia, serif; font-size: 14px; color: #b7aea1; }
          .rv { font-family: 'IBM Plex Mono', monospace; font-size: 13px; color: #f6f0e4; font-variant-numeric: tabular-nums; }
          .acts { display: flex; gap: 12px; margin-top: 18px; }
          .btn {
            flex: 1; padding: 9px 12px; background: transparent; border: 1px solid rgba(224,198,154,0.55); color: #f4ebd8;
            font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: 0.14em; cursor: pointer;
            transition: background 110ms ease, color 110ms ease;
          }
          .btn:hover { background: #e6d3b1; color: #111; }
          .btn.sec { border-color: rgba(255,255,255,0.16); color: #a79e92; }
          .btn.sec:hover { background: rgba(255,255,255,0.08); color: #fff; }
        `,
        html: `
          <div class="wrap"><canvas></canvas><div class="sheet">
            <div class="kicker">LEVEL 14 · OATH OF THE HOLLOW KILN</div>
            <div class="title">Warden of Ash</div>
            <div class="rule"></div>
            <div class="row"><span class="rk">Vitality</span><span class="rv">340 / 340</span></div>
            <div class="row"><span class="rk">Poise</span><span class="rv">68.5</span></div>
            <div class="row"><span class="rk">Ashen Resolve</span><span class="rv">+24% CRIT</span></div>
            <div class="acts">
              <button type="button" class="btn">KINDLE LEVEL</button>
              <button type="button" class="btn sec">INSPECT OATH</button>
            </div>
          </div></div>
        `,
        mount(root, { sfx }) {
          const bg = startFantasyBackdrop(root.querySelector('canvas'));
          root.querySelectorAll('.btn').forEach((b) => {
            b.addEventListener('mouseenter', () => sfx.tick(740, 0.018, 0.02));
            b.addEventListener('click', () => { sfx.snap(390); b.textContent = 'CONFIRMED'; });
          });
          return () => bg.destroy();
        },
      },
    },
  },

  // DUEL 10: Relic Selection Card Hierarchy (Bold Emblem + Short Keywords vs Lore/Rule Structured Card)
  {
    id: 'd10-rpg-card-hierarchy',
    contextBadge: 'ROGUELIKE / RPG',
    axis: 'Relic / Boon Cards: Bold Emblem + Scannable Numeric Callouts vs Heraldic Split Lore + Mechanics',
    interactHint: 'Выбери одну из трёх реликвий кликом — оцени скорость принятия решения во время забега.',
    variants: {
      left: {
        id: 'card-bold-scannable',
        secretLabel: 'Крупный фокус-символ + мгновенные числовые теги (максимум скорости чтения в бою)',
        css: `
          .wrap { width: 100%; height: 100%; background: #100f12; display: flex; flex-direction: column; justify-content: center; padding: 18px; }
          .hdr { text-align: center; font-family: 'Barlow Condensed', sans-serif; font-size: 20px; font-weight: 700; letter-spacing: 0.1em; color: #f0e6d2; margin-bottom: 14px; }
          .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; max-width: 560px; width: 100%; margin: 0 auto; }
          .card {
            background: #17161b; border: 1px solid #302d38; padding: 14px 11px; cursor: pointer; text-align: center;
            display: flex; flex-direction: column; align-items: center; gap: 8px; transition: transform 90ms ease, border-color 90ms ease;
          }
          .card:hover { transform: translateY(-4px); border-color: #d9a452; }
          .card.picked { border-color: #e6b85c; background: #221d16; box-shadow: inset 0 0 0 1px #e6b85c; }
          .ico { width: 52px; height: 52px; color: #e2b86e; display: grid; place-items: center; background: #111014; border: 1px solid #2b2833; }
          .ico svg { width: 34px; height: 34px; }
          .name { font-family: 'Space Grotesk', sans-serif; font-size: 13px; font-weight: 700; color: #f5f3ef; }
          .pos { font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 600; color: #75d19b; background: rgba(117,209,155,0.12); padding: 4px 6px; width: 100%; }
          .neg { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #e27873; background: rgba(226,120,115,0.11); padding: 3px 6px; width: 100%; }
        `,
        html: `
          <div class="wrap">
            <div class="hdr">CHOOSE ONE BOON</div>
            <div class="grid">${RELICS.map((r, i) => `
              <button type="button" class="card ${i === 1 ? 'picked' : ''}" data-i="${i}">
                <div class="ico">${r.emblem}</div>
                <div class="name">${r.name}</div>
                <div class="pos">${r.effect}</div>
                <div class="neg">${r.drawback}</div>
              </button>
            `).join('')}</div>
          </div>
        `,
        mount(root, { sfx }) {
          root.querySelectorAll('.card').forEach((c) => {
            c.addEventListener('mouseenter', () => sfx.tick(800, 0.016, 0.025));
            c.addEventListener('click', () => {
              sfx.snap(480);
              root.querySelectorAll('.card').forEach((x) => x.classList.remove('picked'));
              c.classList.add('picked');
            });
          });
        },
      },
      right: {
        id: 'card-heraldic-lore-mech',
        secretLabel: 'Структурированная реликвия: тег редкости + механика + отделённый лор-блок',
        css: `
          .wrap { width: 100%; height: 100%; background: #100f12; display: flex; flex-direction: column; justify-content: center; padding: 18px; }
          .hdr { text-align: center; font-family: 'Cinzel', serif; font-size: 16px; letter-spacing: 0.16em; color: #d8c39e; margin-bottom: 14px; }
          .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; max-width: 560px; width: 100%; margin: 0 auto; }
          .card {
            background: #161414; border: 1px solid #3c342b; padding: 12px; cursor: pointer; text-align: left;
            display: flex; flex-direction: column; justify-content: space-between; gap: 10px; transition: border-color 110ms ease, background 110ms ease;
          }
          .card:hover { border-color: #c9a05d; background: #1c1917; }
          .card.picked { border-color: #e2b86d; background: #211c17; }
          .top { display: flex; align-items: center; gap: 8px; padding-bottom: 8px; border-bottom: 1px solid #2b251f; }
          .ico { width: 28px; height: 28px; color: #d9af68; flex-shrink: 0; }
          .tag { font-family: 'IBM Plex Mono', monospace; font-size: 8px; letter-spacing: 0.12em; color: #a6957c; }
          .name { font-family: 'Cinzel', serif; font-size: 12px; font-weight: 700; color: #f3e8d4; }
          .mech { font-family: 'IBM Plex Sans', sans-serif; font-size: 11px; line-height: 1.45; }
          .mech .p { color: #e9e4db; font-weight: 600; }
          .mech .n { color: #c77b75; margin-top: 3px; }
          .lore { font-family: 'Newsreader', Georgia, serif; font-style: italic; font-size: 11.5px; color: #8c8276; border-top: 1px solid #26211c; padding-top: 7px; line-height: 1.35; }
        `,
        html: `
          <div class="wrap">
            <div class="hdr">SELECT RELIC OFFERING</div>
            <div class="grid">${RELICS.map((r, i) => `
              <button type="button" class="card ${i === 1 ? 'picked' : ''}" data-i="${i}">
                <div>
                  <div class="top"><div class="ico">${r.emblem}</div><div><div class="tag">${r.tag}</div><div class="name">${r.name}</div></div></div>
                  <div class="mech" style="margin-top:8px"><div class="p">• ${r.effect}</div><div class="n">• ${r.drawback}</div></div>
                </div>
                <div class="lore">“${r.lore}”</div>
              </button>
            `).join('')}</div>
          </div>
        `,
        mount(root, { sfx }) {
          root.querySelectorAll('.card').forEach((c) => {
            c.addEventListener('mouseenter', () => sfx.tick(660, 0.018, 0.022));
            c.addEventListener('click', () => {
              sfx.snap(360);
              root.querySelectorAll('.card').forEach((x) => x.classList.remove('picked'));
              c.classList.add('picked');
            });
          });
        },
      },
    },
  },

  // DUEL 11: Pause Menu Layout (Full-Viewport Asymmetric Left-Rail vs Compact Centered World-Preserving Modal)
  {
    id: 'd11-rpg-pause-menu',
    contextBadge: 'PAUSE / SETTINGS',
    axis: 'Pause Menu Architecture: Full-Viewport Left-Rail Dim vs Compact Centered Modal Preserving World View',
    interactHint: 'Переключай пункты меню и подвигай ползунки — оцени, как ощущается пауза прямо посреди игры.',
    variants: {
      left: {
        id: 'pause-asymmetric-rail',
        secretLabel: 'Полноэкранное атмосферное затемнение + асимметричный левый рельс навигации',
        css: `
          .wrap { position: relative; width: 100%; height: 100%; overflow: hidden; }
          canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
          .dim {
            position: absolute; inset: 0; display: grid; grid-template-columns: 205px 1fr;
            background: linear-gradient(to right, rgba(9,9,11,0.94) 0%, rgba(9,9,11,0.78) 48%, rgba(9,9,11,0.38) 100%);
          }
          .rail { padding: 26px 20px; border-right: 1px solid rgba(255,255,255,0.1); display: flex; flex-direction: column; justify-content: space-between; }
          .paused { font-family: 'Cinzel', serif; font-size: 18px; letter-spacing: 0.16em; color: #ebdcc2; margin-bottom: 18px; }
          .nav { display: flex; flex-direction: column; gap: 3px; }
          .nav button {
            text-align: left; background: transparent; border: 0; border-left: 2px solid transparent; padding: 8px 10px;
            font-family: 'IBM Plex Sans', sans-serif; font-size: 13px; color: #9c9892; cursor: pointer;
          }
          .nav button:hover { color: #fff; background: rgba(255,255,255,0.04); }
          .nav button.active { color: #f6ebd6; border-left-color: #d9a959; background: rgba(217,169,89,0.1); font-weight: 600; }
          .body { padding: 28px 24px; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; }
          .panel { width: 100%; max-width: 280px; background: rgba(14,13,15,0.82); border: 1px solid rgba(255,255,255,0.12); padding: 14px; }
          .sl { display: flex; justify-content: space-between; font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: #d8d3c9; margin-bottom: 5px; }
          input[type=range] { width: 100%; accent-color: #d9a959; margin-bottom: 10px; }
          .hint { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #7e7a74; }
        `,
        html: `
          <div class="wrap"><canvas></canvas><div class="dim">
            <div class="rail">
              <div>
                <div class="paused">PAUSED</div>
                <div class="nav">
                  <button type="button" class="active">Resume Game</button>
                  <button type="button">Quick Settings</button>
                  <button type="button">Controls & Input</button>
                  <button type="button">Return to Title</button>
                </div>
              </div>
              <div class="hint">[ESC] RESUME</div>
            </div>
            <div class="body">
              <div class="panel">
                <div class="sl"><span>MASTER AUDIO</span><span data-k="av">75%</span></div>
                <input type="range" min="0" max="100" value="75" data-k="a" />
                <div class="sl"><span>CAMERA FOV</span><span data-k="fv">95°</span></div>
                <input type="range" min="70" max="115" value="95" data-k="f" />
              </div>
            </div>
          </div></div>
        `,
        mount(root, { sfx }) {
          const bg = startFantasyBackdrop(root.querySelector('canvas'));
          root.querySelectorAll('.nav button').forEach((b) => {
            b.addEventListener('click', () => {
              sfx.tick(760, 0.02, 0.03);
              root.querySelectorAll('.nav button').forEach((x) => x.classList.remove('active'));
              b.classList.add('active');
            });
          });
          root.querySelector('[data-k="a"]').addEventListener('input', (e) => { root.querySelector('[data-k="av"]').textContent = `${e.target.value}%`; });
          root.querySelector('[data-k="f"]').addEventListener('input', (e) => { root.querySelector('[data-k="fv"]').textContent = `${e.target.value}°`; });
          return () => bg.destroy();
        },
      },
      right: {
        id: 'pause-compact-modal',
        secretLabel: 'Компактное центральное окно паузы (максимум обзора мира вокруг)',
        css: `
          .wrap { position: relative; width: 100%; height: 100%; display: grid; place-items: center; overflow: hidden; }
          canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
          .modal {
            position: relative; z-index: 2; width: min(300px, 86%); background: rgba(15, 14, 16, 0.94);
            border: 1px solid #474139; padding: 18px; box-shadow: 0 22px 48px rgba(0,0,0,0.72);
          }
          .top { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid #2b2723; padding-bottom: 9px; margin-bottom: 10px; }
          .ttl { font-family: 'Cinzel', serif; font-size: 15px; letter-spacing: 0.14em; color: #f0e2c8; }
          .esc { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #8c857b; }
          .nav { display: flex; flex-direction: column; gap: 5px; margin-bottom: 12px; }
          .nav button {
            width: 100%; padding: 8px 10px; text-align: center; background: #1d1b1f; border: 1px solid #302c28;
            color: #d7d0c5; font-family: 'IBM Plex Sans', sans-serif; font-size: 12px; cursor: pointer;
          }
          .nav button.active { background: #d9a959; border-color: #d9a959; color: #14110c; font-weight: 700; }
          .nav button:hover:not(.active) { border-color: #8c7a5f; color: #fff; }
          .sl { display: flex; justify-content: space-between; font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #a9a094; margin-bottom: 3px; }
          input[type=range] { width: 100%; accent-color: #d9a959; margin-bottom: 7px; }
        `,
        html: `
          <div class="wrap"><canvas></canvas><div class="modal">
            <div class="top"><span class="ttl">PAUSED</span><span class="esc">[ESC]</span></div>
            <div class="nav">
              <button type="button" class="active">Resume Game</button>
              <button type="button">Controls & Input</button>
              <button type="button">Return to Title</button>
            </div>
            <div class="sl"><span>MASTER AUDIO</span><span data-k="av">75%</span></div>
            <input type="range" min="0" max="100" value="75" data-k="a" />
            <div class="sl"><span>CAMERA FOV</span><span data-k="fv">95°</span></div>
            <input type="range" min="70" max="115" value="95" data-k="f" />
          </div></div>
        `,
        mount(root, { sfx }) {
          const bg = startFantasyBackdrop(root.querySelector('canvas'));
          root.querySelectorAll('.nav button').forEach((b) => {
            b.addEventListener('click', () => {
              sfx.tick(820, 0.02, 0.03);
              root.querySelectorAll('.nav button').forEach((x) => x.classList.remove('active'));
              b.classList.add('active');
            });
          });
          root.querySelector('[data-k="a"]').addEventListener('input', (e) => { root.querySelector('[data-k="av"]').textContent = `${e.target.value}%`; });
          root.querySelector('[data-k="f"]').addEventListener('input', (e) => { root.querySelector('[data-k="fv"]').textContent = `${e.target.value}°`; });
          return () => bg.destroy();
        },
      },
    },
  },
];
