const MENU_MODES = [
  { key: 'CONTINUE', meta: 'CHAPTER 04 · 06:42:18' },
  { key: 'NEW RUN', meta: 'STANDARD / IRONMAN' },
  { key: 'LOADOUT LAB', meta: '14 MODULES UNLOCKED' },
  { key: 'SETTINGS', meta: 'VIDEO · AUDIO · INPUT' },
  { key: 'QUIT TO OS', meta: 'SAVE AUTO-SYNCED' },
];

const ABILITIES = [
  { code: 'Q', name: 'PHASE BLINK', cd: '4.0S' },
  { code: 'E', name: 'ARC SLAM', cd: '8.5S' },
  { code: 'R', name: 'OVERCLOCK', cd: '22.0S' },
  { code: 'F', name: 'MAG SHIELD', cd: '6.0S' },
];

export const STYLIZED_INDIE_DUELS = [
  // DUEL 12: Aggressive Asymmetric Diagonals vs Disciplined Swiss Poster Grid
  {
    id: 'd12-indie-composition',
    contextBadge: 'STYLIZED INDIE',
    axis: 'Expressive Main Menu: Asymmetric Kinetic Diagonals vs Strict Swiss-Grid Poster Typography',
    interactHint: 'Поводи курсором и покликай пункты главного меню — оцени характер и смелость композиции.',
    variants: {
      left: {
        id: 'indie-kinetic-diagonals',
        secretLabel: 'Агрессивные диагонали и кинетические срезы (Persona 5 / Hi-Fi RUSH энергия)',
        css: `
          .wrap {
            position: relative; width: 100%; height: 100%; overflow: hidden;
            background: #141216; color: #f6f4ef; display: flex; flex-direction: column; justify-content: space-between; padding: 22px 26px;
          }
          .slash-bg {
            position: absolute; top: -20%; right: -12%; width: 58%; height: 150%;
            background: #d93829; transform: rotate(11deg); z-index: 0;
          }
          .slash-stripe {
            position: absolute; top: -20%; right: 41%; width: 10px; height: 150%;
            background: #f5e642; transform: rotate(11deg); z-index: 1;
          }
          .logo { position: relative; z-index: 2; }
          .logo .k { font-family: 'IBM Plex Mono', monospace; font-size: 10px; letter-spacing: 0.2em; color: #f5e642; }
          .logo h1 {
            margin: 2px 0 0; font-family: 'Archivo Black', sans-serif; font-size: 36px; line-height: 0.9;
            transform: skewX(-9deg); letter-spacing: -0.02em; text-shadow: 4px 4px 0 #000;
          }
          .menu { position: relative; z-index: 2; display: flex; flex-direction: column; gap: 6px; width: 250px; }
          .item {
            appearance: none; border: 0; background: #1c1a20; color: #f4f2ec; text-align: left; cursor: pointer;
            padding: 9px 14px; font-family: 'Oswald', sans-serif; font-size: 16px; font-weight: 700; letter-spacing: 0.08em;
            transform: skewX(-10deg); border-left: 4px solid #3c3844; transition: transform 90ms ease, background 90ms ease;
          }
          .item span { display: inline-block; transform: skewX(10deg); }
          .item:hover, .item.active {
            background: #f5e642; color: #121014; border-left-color: #121014; transform: skewX(-10deg) translateX(12px);
          }
          .foot { position: relative; z-index: 2; font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: rgba(255,255,255,0.75); }
        `,
        html: `
          <div class="wrap">
            <div class="slash-bg"></div><div class="slash-stripe"></div>
            <div class="logo"><div class="k">BUILD 0.94 // DEMO</div><h1>VOLT<br>BREAKER</h1></div>
            <div class="menu">${MENU_MODES.slice(0, 4).map((m, i) => `<button type="button" class="item ${i === 0 ? 'active' : ''}"><span>${m.key}</span></button>`).join('')}</div>
            <div class="foot">[W/S] MOVE · [ENTER] PLAY</div>
          </div>
        `,
        mount(root, { sfx }) {
          root.querySelectorAll('.item').forEach((b) => {
            b.addEventListener('mouseenter', () => {
              sfx.tick(960, 0.016, 0.03);
              root.querySelectorAll('.item').forEach((x) => x.classList.remove('active'));
              b.classList.add('active');
            });
            b.addEventListener('click', () => sfx.pop(360));
          });
        },
      },
      right: {
        id: 'indie-swiss-poster',
        secretLabel: 'Швейцарская постерная сетка (Control / Playdate: жёсткое выравнивание и типографика)',
        css: `
          .wrap {
            position: relative; width: 100%; height: 100%; overflow: hidden;
            background: #f0ece3; color: #121315; display: grid; grid-template-columns: 1fr 190px;
          }
          .main { padding: 22px 24px; display: flex; flex-direction: column; justify-content: space-between; border-right: 2px solid #121315; }
          .meta { display: flex; justify-content: space-between; font-family: 'IBM Plex Mono', monospace; font-size: 10px; letter-spacing: 0.1em; border-bottom: 1px solid #121315; padding-bottom: 6px; }
          .title { font-family: 'Syne', sans-serif; font-size: 38px; font-weight: 800; line-height: 0.92; letter-spacing: -0.04em; margin: 14px 0; }
          .title .red { color: #d13426; }
          .ver { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #54524d; }
          .side { display: flex; flex-direction: column; justify-content: space-between; background: #e6e1d5; }
          .menu { display: flex; flex-direction: column; }
          .item {
            appearance: none; border: 0; border-bottom: 1px solid #121315; background: transparent; color: #121315;
            text-align: left; padding: 14px 14px; cursor: pointer; font-family: 'IBM Plex Mono', monospace; font-size: 12px; font-weight: 600;
            display: flex; justify-content: space-between; transition: background 80ms ease, color 80ms ease;
          }
          .item:hover, .item.active { background: #121315; color: #f0ece3; }
          .item.active .idx { color: #d13426; }
          .side-foot { padding: 12px 14px; font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #54524d; }
        `,
        html: `
          <div class="wrap">
            <div class="main">
              <div class="meta"><span>ISSUE 04</span><span>BUILD 0.94</span></div>
              <div class="title">VOLT<br><span class="red">BREAKER</span></div>
              <div class="ver">FEDERAL KINETIC RESEARCH · 60 FPS LOCKED</div>
            </div>
            <div class="side">
              <div class="menu">${MENU_MODES.slice(0, 4).map((m, i) => `<button type="button" class="item ${i === 0 ? 'active' : ''}"><span>${m.key}</span><span class="idx">0${i + 1}</span></button>`).join('')}</div>
              <div class="side-foot">[↑/↓] SELECT<br>[ENTER] START</div>
            </div>
          </div>
        `,
        mount(root, { sfx }) {
          root.querySelectorAll('.item').forEach((b) => {
            b.addEventListener('mouseenter', () => {
              sfx.tick(780, 0.014, 0.025);
              root.querySelectorAll('.item').forEach((x) => x.classList.remove('active'));
              b.classList.add('active');
            });
            b.addEventListener('click', () => sfx.snap(480));
          });
        },
      },
    },
  },

  // DUEL 13: LIVE INTERACTIVE MOTION & GAME FEEL TEST (Snappy 90ms Mechanical vs Springy 220ms Juicy Overshoot)
  {
    id: 'd13-indie-motion-feel',
    contextBadge: 'GAME FEEL / MOTION',
    axis: 'Motion & Tactile Feel: Snappy Mechanical 90ms Snap vs Elastic Juicy 220ms Spring Overshoot',
    interactHint: 'ОБЯЗАТЕЛЬНО ПОКЛИКАЙ! Визуал в покое почти одинаковый — пощёлкай карточки способностей, тумблер и кнопку DEPLOY, чтобы почувствовать разницу в отклике.',
    variants: {
      left: {
        id: 'motion-snappy-mechanical',
        secretLabel: 'Сухой механический отклик 85–110ms cubic-out + чёткий бордер-снап (без bounce)',
        css: `
          .wrap { width: 100%; height: 100%; background: #131519; display: grid; place-items: center; padding: 18px; }
          .box { width: min(420px, 94%); background: #181b21; border: 1px solid #303642; padding: 16px; }
          .hdr { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
          .ttl { font-family: 'Chakra Petch', sans-serif; font-size: 16px; font-weight: 700; color: #f3f5f8; letter-spacing: 0.06em; }
          .tog { display: flex; align-items: center; gap: 7px; font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #9ea7b4; cursor: pointer; background: none; border: 0; }
          .sw { width: 34px; height: 18px; background: #262c36; border: 1px solid #3f4756; position: relative; transition: background 90ms cubic-bezier(0.2,0.9,0.3,1); }
          .sw::after { content: ''; position: absolute; top: 2px; left: 2px; width: 12px; height: 12px; background: #cfd6e0; transition: transform 90ms cubic-bezier(0.2,0.9,0.3,1); }
          .tog.on .sw { background: #e5a93b; border-color: #e5a93b; }
          .tog.on .sw::after { transform: translateX(16px); background: #121316; }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
          .tile {
            text-align: left; padding: 11px 12px; background: #12151a; border: 1px solid #2c323e; color: #e6ebf2; cursor: pointer;
            transition: transform 85ms cubic-bezier(0.2,0.9,0.3,1), border-color 75ms ease, background 75ms ease;
          }
          .tile:hover { border-color: #8c96a6; background: #1b2029; transform: translateY(-1px); }
          .tile:active { transform: translateY(1px) scale(0.985); }
          .tile.active { border-color: #e5a93b; background: #242119; box-shadow: inset 3px 0 0 #e5a93b; }
          .key { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #e5a93b; }
          .nm { font-family: 'Chakra Petch', sans-serif; font-size: 14px; font-weight: 700; margin-top: 2px; }
          .cd { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #838d9c; margin-top: 3px; }
          .cta {
            width: 100%; padding: 10px; border: 1px solid #e5a93b; background: #e5a93b; color: #121316;
            font-family: 'IBM Plex Mono', monospace; font-size: 12px; font-weight: 700; letter-spacing: 0.1em; cursor: pointer;
            transition: transform 80ms cubic-bezier(0.2,0.9,0.3,1), filter 80ms ease;
          }
          .cta:hover { filter: brightness(1.08); }
          .cta:active { transform: scale(0.985); }
        `,
        html: `
          <div class="wrap"><div class="box">
            <div class="hdr">
              <div class="ttl">LOADOUT MODULE</div>
              <button type="button" class="tog on" data-k="tog"><span>AUTO-CAST</span><span class="sw"></span></button>
            </div>
            <div class="grid">${ABILITIES.map((a, i) => `
              <button type="button" class="tile ${i === 0 ? 'active' : ''}">
                <div class="key">[${a.code}]</div><div class="nm">${a.name}</div><div class="cd">CD ${a.cd}</div>
              </button>
            `).join('')}</div>
            <button type="button" class="cta" data-k="cta">DEPLOY RIG</button>
          </div></div>
        `,
        mount(root, { sfx }) {
          root.querySelectorAll('.tile').forEach((t) => {
            t.addEventListener('mouseenter', () => sfx.tick(960, 0.015, 0.028));
            t.addEventListener('click', () => {
              sfx.snap(480);
              root.querySelectorAll('.tile').forEach((x) => x.classList.remove('active'));
              t.classList.add('active');
            });
          });
          root.querySelector('[data-k="tog"]').addEventListener('click', (e) => {
            sfx.snap(640);
            e.currentTarget.classList.toggle('on');
          });
          root.querySelector('[data-k="cta"]').addEventListener('click', (e) => {
            sfx.snap(320);
            e.currentTarget.textContent = 'LOCKED IN ✓';
            setTimeout(() => { e.currentTarget.textContent = 'DEPLOY RIG'; }, 600);
          });
        },
      },
      right: {
        id: 'motion-juicy-spring',
        secretLabel: 'Упругий пружинный game feel 210ms overshoot + кинетический отскок',
        css: `
          .wrap { width: 100%; height: 100%; background: #131519; display: grid; place-items: center; padding: 18px; }
          .box { width: min(420px, 94%); background: #181b21; border: 1px solid #303642; padding: 16px; }
          .hdr { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
          .ttl { font-family: 'Chakra Petch', sans-serif; font-size: 16px; font-weight: 700; color: #f3f5f8; letter-spacing: 0.06em; }
          .tog { display: flex; align-items: center; gap: 7px; font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #9ea7b4; cursor: pointer; background: none; border: 0; }
          .sw { width: 34px; height: 18px; background: #262c36; border: 1px solid #3f4756; position: relative; transition: background 210ms ease; }
          .sw::after { content: ''; position: absolute; top: 2px; left: 2px; width: 12px; height: 12px; background: #cfd6e0; transition: transform 240ms cubic-bezier(0.34,1.65,0.64,1); }
          .tog.on .sw { background: #e5a93b; border-color: #e5a93b; }
          .tog.on .sw::after { transform: translateX(16px); background: #121316; }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
          .tile {
            text-align: left; padding: 11px 12px; background: #12151a; border: 1px solid #2c323e; color: #e6ebf2; cursor: pointer;
            transition: transform 220ms cubic-bezier(0.34,1.65,0.64,1), border-color 180ms ease, background 180ms ease;
          }
          .tile:hover { border-color: #b4becd; background: #1e242e; transform: translateY(-4px) scale(1.03); }
          .tile:active { transform: translateY(2px) scale(0.94); }
          .tile.active { border-color: #e5a93b; background: #242119; transform: scale(1.035); box-shadow: inset 3px 0 0 #e5a93b; }
          .key { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #e5a93b; }
          .nm { font-family: 'Chakra Petch', sans-serif; font-size: 14px; font-weight: 700; margin-top: 2px; }
          .cd { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #838d9c; margin-top: 3px; }
          .cta {
            width: 100%; padding: 10px; border: 1px solid #e5a93b; background: #e5a93b; color: #121316;
            font-family: 'IBM Plex Mono', monospace; font-size: 12px; font-weight: 700; letter-spacing: 0.1em; cursor: pointer;
            transition: transform 230ms cubic-bezier(0.34,1.65,0.64,1);
          }
          .cta:hover { transform: scale(1.025); }
          .cta:active { transform: scale(0.93); }
        `,
        html: `
          <div class="wrap"><div class="box">
            <div class="hdr">
              <div class="ttl">LOADOUT MODULE</div>
              <button type="button" class="tog on" data-k="tog"><span>AUTO-CAST</span><span class="sw"></span></button>
            </div>
            <div class="grid">${ABILITIES.map((a, i) => `
              <button type="button" class="tile ${i === 0 ? 'active' : ''}">
                <div class="key">[${a.code}]</div><div class="nm">${a.name}</div><div class="cd">CD ${a.cd}</div>
              </button>
            `).join('')}</div>
            <button type="button" class="cta" data-k="cta">DEPLOY RIG</button>
          </div></div>
        `,
        mount(root, { sfx }) {
          root.querySelectorAll('.tile').forEach((t) => {
            t.addEventListener('mouseenter', () => sfx.tick(620, 0.025, 0.03));
            t.addEventListener('click', () => {
              sfx.pop(360);
              root.querySelectorAll('.tile').forEach((x) => x.classList.remove('active'));
              t.classList.add('active');
            });
          });
          root.querySelector('[data-k="tog"]').addEventListener('click', (e) => {
            sfx.pop(420);
            e.currentTarget.classList.toggle('on');
          });
          root.querySelector('[data-k="cta"]').addEventListener('click', (e) => {
            sfx.pop(280);
            e.currentTarget.textContent = 'LOCKED IN ✓';
            setTimeout(() => { e.currentTarget.textContent = 'DEPLOY RIG'; }, 700);
          });
        },
      },
    },
  },

  // DUEL 14: Keyboard / Gamepad Focus Affordance (Inverted Bar + Bracket Cursor vs Accent Rail + Illuminated Prompt Glyph)
  {
    id: 'd14-indie-focus-affordance',
    contextBadge: 'INPUT / FOCUS',
    axis: 'Gamepad & Keyboard Focus Affordance: High-Contrast Inverted Bar + Brackets vs Left Accent Rail + Key Glyph',
    interactHint: 'ПОПРОБУЙ КЛАВИАТУРОЙ! Жми W / S или ↑ / ↓ (работает синхронно в обоих окнах) — оцени, где фокус читается мгновенно.',
    variants: {
      left: {
        id: 'focus-inverted-brackets',
        secretLabel: 'Высококонтрастная инверсная полоса + анимированный курсор-скобки',
        css: `
          .wrap { width: 100%; height: 100%; background: #111316; display: grid; place-items: center; padding: 18px; }
          .panel { width: min(390px, 94%); }
          .kicker { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #7e8694; letter-spacing: 0.14em; margin-bottom: 10px; }
          .list { display: flex; flex-direction: column; gap: 4px; }
          .row {
            display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 11px 14px;
            border: 1px solid #242830; background: #16191e; color: #a7b0bd; cursor: pointer;
            font-family: 'Chakra Petch', sans-serif; font-size: 15px; font-weight: 700; letter-spacing: 0.06em;
            transition: background 75ms ease, color 75ms ease;
          }
          .row .meta { font-family: 'IBM Plex Mono', monospace; font-size: 10px; font-weight: 400; opacity: 0.7; }
          .row .cur { display: inline-block; width: 22px; font-family: 'IBM Plex Mono', monospace; opacity: 0; }
          .row.focused { background: #f2f4f7; color: #0e1013; border-color: #f2f4f7; }
          .row.focused .cur { opacity: 1; color: #d94c26; }
          .row.focused .meta { color: #363c46; opacity: 1; }
          .legend { margin-top: 12px; display: flex; gap: 14px; font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #7e8694; }
          .legend b { color: #e5e8ee; }
        `,
        html: `
          <div class="wrap"><div class="panel">
            <div class="kicker">NAVIGATION FOCUS TEST · USE W/S OR ↑/↓</div>
            <div class="list">${MENU_MODES.map((m, i) => `
              <button type="button" class="row ${i === 0 ? 'focused' : ''}" data-i="${i}">
                <span><span class="cur">▸</span>${m.key}</span><span class="meta">${m.meta}</span>
              </button>
            `).join('')}</div>
            <div class="legend"><span><b>[W/S]</b> MOVE</span><span><b>[ENTER]</b> CONFIRM</span><span><b>[ESC]</b> BACK</span></div>
          </div></div>
        `,
        mount(root, { sfx }) {
          let idx = 0;
          const rows = [...root.querySelectorAll('.row')];
          const setFocus = (next) => {
            idx = (next + rows.length) % rows.length;
            rows.forEach((r, i) => r.classList.toggle('focused', i === idx));
          };
          rows.forEach((r, i) => {
            r.addEventListener('mouseenter', () => { sfx.tick(880, 0.014, 0.02); setFocus(i); });
          });
          const onKey = (e) => {
            const target = e.composedPath ? e.composedPath()[0] : e.target;
            if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
            if (['ArrowDown', 's', 'S'].includes(e.key)) { e.preventDefault(); sfx.tick(820, 0.015, 0.025); setFocus(idx + 1); }
            else if (['ArrowUp', 'w', 'W'].includes(e.key)) { e.preventDefault(); sfx.tick(920, 0.015, 0.025); setFocus(idx - 1); }
          };
          window.addEventListener('keydown', onKey);
          return () => window.removeEventListener('keydown', onKey);
        },
      },
      right: {
        id: 'focus-accent-rail-glyph',
        secretLabel: 'Левая акцентная полоса + приподнятая плашка + подсвеченный бейдж кнопки (A / Enter)',
        css: `
          .wrap { width: 100%; height: 100%; background: #111316; display: grid; place-items: center; padding: 18px; }
          .panel { width: min(390px, 94%); }
          .kicker { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #7e8694; letter-spacing: 0.14em; margin-bottom: 10px; }
          .list { display: flex; flex-direction: column; gap: 5px; }
          .row {
            display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 10px 14px;
            border: 1px solid #22262e; border-left: 3px solid transparent; background: #15181d; color: #8c95a3; cursor: pointer;
            transition: transform 90ms ease, background 90ms ease, border-color 90ms ease;
          }
          .title { font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 700; display: block; text-align: left; }
          .meta { font-family: 'IBM Plex Mono', monospace; font-size: 9.5px; color: #67707e; display: block; text-align: left; margin-top: 2px; }
          .glyph {
            font-family: 'IBM Plex Mono', monospace; font-size: 10px; font-weight: 700; padding: 3px 6px;
            border: 1px solid #e5a93b; color: #e5a93b; opacity: 0; transition: opacity 80ms ease;
          }
          .row.focused {
            background: #1e222a; border-color: #3a414f; border-left-color: #e5a93b; color: #f6f8fb; transform: translateX(6px);
          }
          .row.focused .meta { color: #aeb6c4; }
          .row.focused .glyph { opacity: 1; }
          .legend { margin-top: 12px; display: flex; gap: 14px; font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #7e8694; }
          .legend b { color: #e5a93b; }
        `,
        html: `
          <div class="wrap"><div class="panel">
            <div class="kicker">NAVIGATION FOCUS TEST · USE W/S OR ↑/↓</div>
            <div class="list">${MENU_MODES.map((m, i) => `
              <button type="button" class="row ${i === 0 ? 'focused' : ''}" data-i="${i}">
                <div><span class="title">${m.key}</span><span class="meta">${m.meta}</span></div>
                <span class="glyph">ENTER</span>
              </button>
            `).join('')}</div>
            <div class="legend"><span><b>[W/S]</b> MOVE</span><span><b>[ENTER]</b> CONFIRM</span><span><b>[ESC]</b> BACK</span></div>
          </div></div>
        `,
        mount(root, { sfx }) {
          let idx = 0;
          const rows = [...root.querySelectorAll('.row')];
          const setFocus = (next) => {
            idx = (next + rows.length) % rows.length;
            rows.forEach((r, i) => r.classList.toggle('focused', i === idx));
          };
          rows.forEach((r, i) => {
            r.addEventListener('mouseenter', () => { sfx.tick(780, 0.014, 0.02); setFocus(i); });
          });
          const onKey = (e) => {
            const target = e.composedPath ? e.composedPath()[0] : e.target;
            if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
            if (['ArrowDown', 's', 'S'].includes(e.key)) { e.preventDefault(); setFocus(idx + 1); }
            else if (['ArrowUp', 'w', 'W'].includes(e.key)) { e.preventDefault(); setFocus(idx - 1); }
          };
          window.addEventListener('keydown', onKey);
          return () => window.removeEventListener('keydown', onKey);
        },
      },
    },
  },
];
