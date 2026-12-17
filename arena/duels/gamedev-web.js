import { startTacticalBackdrop } from './shared-canvas.js';

const WIKI_ITEMS = [
  { name: 'Basalt Cleaver', cat: 'WEAPON', tier: 'EPIC', dmg: '9.2', weight: '6.4 kg', craft: 'Magma Anvil' },
  { name: 'Obsidian Pickaxe', cat: 'TOOL', tier: 'EPIC', dmg: '6.4', weight: '4.1 kg', craft: 'Obsidian Bench' },
  { name: 'Redstone Capacitor', cat: 'LOGIC', tier: 'RARE', dmg: '—', weight: '0.8 kg', craft: 'Circuit Table' },
  { name: 'Phase Shard', cat: 'RELIC', tier: 'RARE', dmg: '—', weight: '0.2 kg', craft: 'Drop: Rift Stalker' },
  { name: 'Tungsten Alloy Bar', cat: 'MAT', tier: 'RARE', dmg: '—', weight: '4.2 kg', craft: 'Blast Furnace' },
  { name: 'Soul Forged Lantern', cat: 'LIGHT', tier: 'UNCOMMON', dmg: '—', weight: '1.5 kg', craft: 'Forge Tier I' },
];

export const GAMEDEV_WEB_DUELS = [
  // DUEL 15: Game Landing Hero (Full-bleed Editorial Atmospheric vs Structured Tactical Dossier)
  {
    id: 'd15-web-hero-craft',
    contextBadge: 'GAMEDEV WEB',
    axis: 'Game Website Hero: Full-Bleed Atmospheric Editorial vs Structured Tactical Dossier Grid',
    interactHint: 'Сравни первый экран сайта игры (без SaaS-пилюль и счётчиков). Посмотри в Split и Toggle (Space).',
    variants: {
      left: {
        id: 'web-hero-editorial-art',
        secretLabel: 'Полноэкранный арт + editorial-типографика + 1 сырой CTA (чистая кинематографичность)',
        css: `
          .wrap { position: relative; width: 100%; height: 100%; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; color: #f6f4ee; }
          canvas { position: absolute; inset: 0; width: 100%; height: 100%; filter: contrast(1.06) brightness(0.76); }
          .scrim { position: absolute; inset: 0; background: linear-gradient(to top, rgba(10,11,13,0.92) 0%, rgba(10,11,13,0.22) 55%, rgba(10,11,13,0.6) 100%); }
          .nav { position: relative; z-index: 2; display: flex; justify-content: space-between; align-items: center; padding: 16px 24px; font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: 0.12em; }
          .links { display: flex; gap: 18px; color: rgba(255,255,255,0.75); }
          .hero { position: relative; z-index: 2; padding: 26px 28px 28px; max-width: 520px; }
          .date { font-family: 'IBM Plex Mono', monospace; font-size: 10px; letter-spacing: 0.2em; color: #e5a93b; margin-bottom: 8px; }
          h1 { margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 52px; font-weight: 700; line-height: 0.92; letter-spacing: -0.01em; }
          p { margin: 12px 0 20px; font-size: 13.5px; color: #d1d4da; line-height: 1.5; max-width: 390px; }
          .cta-row { display: flex; align-items: center; gap: 14px; }
          .btn {
            padding: 11px 22px; background: #f4f1ea; color: #111214; border: 0; font-family: 'IBM Plex Mono', monospace;
            font-size: 11px; font-weight: 700; letter-spacing: 0.12em; cursor: pointer;
          }
          .btn:hover { background: #e5a93b; }
          .trailer { background: transparent; border: 0; border-bottom: 1px solid rgba(255,255,255,0.5); color: #fff; font-family: 'IBM Plex Mono', monospace; font-size: 11px; padding: 4px 0; cursor: pointer; }
        `,
        html: `
          <div class="wrap">
            <canvas></canvas><div class="scrim"></div>
            <div class="nav"><span>IRON KILN STUDIO</span><div class="links"><span>WORLD</span><span>DEVLOG</span><span>PRESSKIT</span></div></div>
            <div class="hero">
              <div class="date">WINTER 2026 · PC / STEAM DECK</div>
              <h1>KILNWARD</h1>
              <p>An atmospheric extraction tactics game set inside a collapsing orbital foundry. No HUD clutter. No second chances.</p>
              <div class="cta-row">
                <button type="button" class="btn">WISHLIST ON STEAM</button>
                <button type="button" class="trailer">WATCH GAMEPLAY (02:14)</button>
              </div>
            </div>
          </div>
        `,
        mount(root, { sfx }) {
          const bg = startTacticalBackdrop(root.querySelector('canvas'));
          root.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => sfx.snap(420)));
          return () => bg.destroy();
        },
      },
      right: {
        id: 'web-hero-tactical-dossier',
        secretLabel: 'Структурированный тактический досье-лендинг (сетка координат, таблица платформ, тех-ритм)',
        css: `
          .wrap { width: 100%; height: 100%; background: #111316; color: #edf0f5; display: grid; grid-template-rows: 40px 1fr 78px; overflow: hidden; }
          .top { display: flex; justify-content: space-between; align-items: center; padding: 0 18px; border-bottom: 1px solid #282d36; font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #959fae; }
          .mid { display: grid; grid-template-columns: 1.1fr 0.9fr; overflow: hidden; }
          .left { padding: 22px; border-right: 1px solid #282d36; display: flex; flex-direction: column; justify-content: space-between; }
          .code { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: #e5a93b; letter-spacing: 0.14em; }
          h1 { margin: 8px 0 10px; font-family: 'Barlow Condensed', sans-serif; font-size: 46px; font-weight: 700; line-height: 0.9; letter-spacing: 0.03em; }
          p { margin: 0; font-size: 12.5px; color: #a7b0be; line-height: 1.5; }
          .cta { margin-top: 16px; display: flex; gap: 8px; }
          .btn { padding: 10px 16px; background: #e5a93b; border: 0; color: #111; font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 700; cursor: pointer; }
          .btn.sec { background: transparent; border: 1px solid #3c4350; color: #dce2eb; }
          .right { position: relative; overflow: hidden; }
          canvas { width: 100%; height: 100%; display: block; }
          .cap { position: absolute; bottom: 8px; left: 8px; background: rgba(12,14,17,0.86); border: 1px solid #303742; padding: 3px 7px; font-family: 'IBM Plex Mono', monospace; font-size: 9px; color: #cfd6e0; }
          .bot { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid #282d36; }
          .cell { padding: 10px 16px; border-right: 1px solid #282d36; font-family: 'IBM Plex Mono', monospace; }
          .cell:last-child { border-right: 0; }
          .ck { font-size: 9px; color: #7c8594; letter-spacing: 0.1em; }
          .cv { font-size: 13px; font-weight: 600; color: #f2f5f9; margin-top: 4px; }
        `,
        html: `
          <div class="wrap">
            <div class="top"><span>IRON KILN // DOSSIER 04</span><span>DEVLOG · PRESSKIT · DISCORD</span></div>
            <div class="mid">
              <div class="left">
                <div>
                  <div class="code">PROJECT 04 // TACTICAL EXTRACTION</div>
                  <h1>KILNWARD</h1>
                  <p>Descend into a collapsing orbital foundry. High-lethality positioning, zero HUD clutter, full controller parity.</p>
                </div>
                <div class="cta">
                  <button type="button" class="btn">WISHLIST STEAM</button>
                  <button type="button" class="btn sec">PLAYTEST</button>
                </div>
              </div>
              <div class="right"><canvas></canvas><div class="cap">CAPTURE: ENGINE PRE-ALPHA 0.8</div></div>
            </div>
            <div class="bot">
              <div class="cell"><div class="ck">RELEASE WINDOW</div><div class="cv">Q4 2026</div></div>
              <div class="cell"><div class="ck">PLATFORMS</div><div class="cv">WIN / LINUX / DECK</div></div>
              <div class="cell"><div class="ck">ENGINE</div><div class="cv">CUSTOM RUST</div></div>
            </div>
          </div>
        `,
        mount(root, { sfx }) {
          const bg = startTacticalBackdrop(root.querySelector('canvas'));
          root.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => sfx.snap(480)));
          return () => bg.destroy();
        },
      },
    },
  },

  // DUEL 16: Game Launcher / Horizon Server Hub (Utilitarian Native Client vs Editorial Key-Art Showcase Launcher)
  {
    id: 'd16-web-launcher-hub',
    contextBadge: 'LAUNCHER / HUB',
    axis: 'Game Launcher & Server Hub: Dense Native Utilitarian Client vs Key-Art Showcase + Bottom Dock',
    interactHint: 'Попереключай сервера/профили и нажми PLAY — оцени, каким должен быть лаунчер или хаб сервера.',
    variants: {
      left: {
        id: 'launcher-utilitarian-native',
        secretLabel: 'Плотный утилитарный клиент (телеметрия серверов, патчноут, Play в правом нижнем углу)',
        css: `
          .wrap { width: 100%; height: 100%; background: #121418; color: #e8ecf2; display: grid; grid-template-columns: 168px 1fr; }
          .side { background: #0d0f12; border-right: 1px solid #272c35; padding: 12px; display: flex; flex-direction: column; gap: 6px; }
          .logo { font-family: 'Silkscreen', monospace; font-size: 12px; color: #f0b44c; padding-bottom: 10px; border-bottom: 1px solid #242932; margin-bottom: 4px; }
          .srv {
            text-align: left; padding: 8px; background: #15181e; border: 1px solid #272c35; color: #c7cfd9; cursor: pointer;
            font-family: 'JetBrains Mono', monospace; font-size: 10.5px;
          }
          .srv.active { border-color: #f0b44c; background: #1e1c16; color: #fff; }
          .ping { font-size: 9px; color: #63c78e; margin-top: 2px; }
          .main { display: flex; flex-direction: column; justify-content: space-between; padding: 16px 18px; }
          .hdr { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 1px solid #252a33; padding-bottom: 10px; }
          .hdr h2 { margin: 0; font-family: 'Barlow Condensed', sans-serif; font-size: 24px; letter-spacing: 0.04em; }
          .ver { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #8c95a3; }
          .log { margin: 12px 0; flex: 1; overflow: auto; font-size: 12px; color: #b7c0cd; line-height: 1.55; }
          .log li { margin-bottom: 5px; }
          .dock { border-top: 1px solid #252a33; padding-top: 12px; display: flex; justify-content: space-between; align-items: center; }
          .tel { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; color: #8e97a6; }
          .play { padding: 10px 26px; background: #52b788; border: 0; color: #09150f; font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; cursor: pointer; }
          .play:hover { filter: brightness(1.08); }
        `,
        html: `
          <div class="wrap">
            <div class="side">
              <div class="logo">HORIZON RS</div>
              <button type="button" class="srv active" data-s="EU-NORTH · 20.0 TPS · 18ms"><div>EU-NORTH #1</div><div class="ping">18ms · 142/200</div></button>
              <button type="button" class="srv" data-s="DEV-TEST · 20.0 TPS · 4ms"><div>RUST-DEV LAB</div><div class="ping">4ms · 6/40</div></button>
              <button type="button" class="srv" data-s="HARDCORE · 19.9 TPS · 29ms"><div>ANARCHY ZERO</div><div class="ping">29ms · 198/200</div></button>
            </div>
            <div class="main">
              <div>
                <div class="hdr"><h2>BUILD 0.14.8 · PATCH NOTES</h2><span class="ver">RUST 1.84 · PROTOCOL 767</span></div>
                <ul class="log">
                  <li><b>Chunk Mesher:</b> 34% faster greedy meshing on volcanic biomes.</li>
                  <li><b>Custom UI:</b> New 9-slice inventory protocol with zero-alloc tooltip sync.</li>
                  <li><b>Netcode:</b> Reduced entity interpolation jitter under 200 concurrent players.</li>
                </ul>
              </div>
              <div class="dock">
                <div class="tel" data-k="tel">EU-NORTH · 20.0 TPS · 18ms</div>
                <button type="button" class="play" data-k="play">LAUNCH CLIENT</button>
              </div>
            </div>
          </div>
        `,
        mount(root, { sfx }) {
          const tel = root.querySelector('[data-k="tel"]');
          root.querySelectorAll('.srv').forEach((b) => {
            b.addEventListener('click', () => {
              sfx.tick(860, 0.016, 0.025);
              root.querySelectorAll('.srv').forEach((x) => x.classList.remove('active'));
              b.classList.add('active');
              tel.textContent = b.dataset.s;
            });
          });
          root.querySelector('[data-k="play"]').addEventListener('click', (e) => {
            sfx.snap(520);
            e.target.textContent = 'CONNECTING...';
          });
        },
      },
      right: {
        id: 'launcher-keyart-dock',
        secretLabel: 'Витринный лаунчер с крупным ключевым артом и чистым нижним доком запуска',
        css: `
          .wrap { position: relative; width: 100%; height: 100%; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; color: #f5f7fa; }
          canvas { position: absolute; inset: 0; width: 100%; height: 100%; filter: brightness(0.75); }
          .grad { position: absolute; inset: 0; background: linear-gradient(to top, #0d0f13 0%, rgba(13,15,19,0.2) 55%, rgba(13,15,19,0.7) 100%); }
          .top { position: relative; z-index: 2; display: flex; justify-content: space-between; padding: 14px 20px; font-family: 'IBM Plex Mono', monospace; font-size: 11px; }
          .pills { display: flex; gap: 6px; }
          .pill { background: rgba(14,16,20,0.8); border: 1px solid rgba(255,255,255,0.18); color: #cfd6e0; padding: 4px 10px; font-family: 'IBM Plex Mono', monospace; font-size: 10px; cursor: pointer; }
          .pill.active { border-color: #f0b44c; color: #f0b44c; }
          .mid { position: relative; z-index: 2; padding: 0 24px; }
          .mid h2 { margin: 0; font-family: 'Syne', sans-serif; font-size: 32px; font-weight: 800; letter-spacing: -0.02em; }
          .mid p { margin: 6px 0 0; font-size: 12.5px; color: #ccd3de; max-width: 340px; }
          .dock { position: relative; z-index: 2; margin: 16px 20px; background: rgba(14,16,20,0.92); border: 1px solid #323946; padding: 12px 16px; display: flex; justify-content: space-between; align-items: center; }
          .meta { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; color: #9ea8b8; }
          .play { padding: 10px 28px; background: #f0b44c; border: 0; color: #121212; font-family: 'IBM Plex Mono', monospace; font-size: 12px; font-weight: 700; cursor: pointer; }
        `,
        html: `
          <div class="wrap"><canvas></canvas><div class="grad"></div>
            <div class="top">
              <span style="font-weight:700;letter-spacing:0.12em">HORIZON</span>
              <div class="pills">
                <button type="button" class="pill active" data-s="EU-NORTH · 18ms">EU-NORTH</button>
                <button type="button" class="pill" data-s="RUST-DEV · 4ms">DEV LAB</button>
                <button type="button" class="pill" data-s="ANARCHY · 29ms">ANARCHY</button>
              </div>
            </div>
            <div class="mid">
              <h2>SEASON IV: BASALT</h2>
              <p>Greedy-meshed volcanic caverns, custom Rust UI protocol, 200-player zero-jitter realms.</p>
            </div>
            <div class="dock">
              <div><div style="font-weight:700;font-size:13px">Build 0.14.8 Ready</div><div class="meta" data-k="tel">EU-NORTH · 18ms</div></div>
              <button type="button" class="play" data-k="play">PLAY</button>
            </div>
          </div>
        `,
        mount(root, { sfx }) {
          const bg = startTacticalBackdrop(root.querySelector('canvas'));
          const tel = root.querySelector('[data-k="tel"]');
          root.querySelectorAll('.pill').forEach((p) => {
            p.addEventListener('click', () => {
              sfx.tick(840, 0.016, 0.025);
              root.querySelectorAll('.pill').forEach((x) => x.classList.remove('active'));
              p.classList.add('active');
              tel.textContent = p.dataset.s;
            });
          });
          root.querySelector('[data-k="play"]').addEventListener('click', (e) => {
            sfx.snap(520);
            e.target.textContent = 'LAUNCHING...';
          });
          return () => bg.destroy();
        },
      },
    },
  },

  // DUEL 17: Live Searchable Game Wiki / Item DB (Dense Tabular Inspector vs Visual Codex Cards)
  {
    id: 'd17-web-wiki-companion',
    contextBadge: 'WIKI / DATABASE',
    axis: 'Game Wiki / Item DB: Dense Factorio/PoE Tabular Inspector vs Visual Codex Card Index',
    interactHint: 'ПОПРОБУЙ ПОИСК! Введи в строку поиска например «basalt», «rare» или «logic» — оцени удобство базы данных.',
    variants: {
      left: {
        id: 'wiki-dense-tabular',
        secretLabel: 'Плотный табличный инспектор базы предметов (как Factorio/PoE wiki, максимум данных на экране)',
        css: `
          .wrap { width: 100%; height: 100%; background: #111317; color: #e6ebf2; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px; overflow: hidden; }
          .bar { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
          .ttl { font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 700; color: #f0b44c; letter-spacing: 0.1em; }
          input { width: 210px; background: #0b0d10; border: 1px solid #303744; color: #fff; padding: 5px 9px; font-family: 'JetBrains Mono', monospace; font-size: 11px; outline: none; }
          input:focus { border-color: #f0b44c; }
          .tbl-wrap { flex: 1; overflow: auto; border: 1px solid #262b35; }
          table { width: 100%; border-collapse: collapse; font-family: 'JetBrains Mono', monospace; font-size: 11px; font-variant-numeric: tabular-nums; }
          th { position: sticky; top: 0; background: #171a20; color: #8b94a3; font-size: 9.5px; letter-spacing: 0.1em; text-align: left; padding: 7px 9px; border-bottom: 1px solid #2c3340; }
          td { padding: 7px 9px; border-bottom: 1px solid #1e222b; }
          tr:hover td { background: #1b2029; }
          .tier-EPIC { color: #c98aff; }
          .tier-RARE { color: #f0b44c; }
          .tier-UNCOMMON { color: #67c3c9; }
        `,
        html: `
          <div class="wrap">
            <div class="bar"><span class="ttl">ITEM INDEX // 6 ENTRIES</span><input type="text" placeholder="Filter name, tier, cat..." data-k="q" /></div>
            <div class="tbl-wrap"><table>
              <thead><tr><th>ITEM</th><th>CAT</th><th>TIER</th><th>DMG</th><th>MASS</th><th>SOURCE</th></tr></thead>
              <tbody data-k="rows"></tbody>
            </table></div>
          </div>
        `,
        mount(root) {
          const input = root.querySelector('[data-k="q"]');
          const tbody = root.querySelector('[data-k="rows"]');
          const draw = (q = '') => {
            const needle = q.trim().toLowerCase();
            const list = WIKI_ITEMS.filter((it) => `${it.name} ${it.cat} ${it.tier} ${it.craft}`.toLowerCase().includes(needle));
            tbody.innerHTML = list.map((it) => `
              <tr>
                <td style="font-weight:600;color:#f5f7fa">${it.name}</td>
                <td style="color:#95a0af">${it.cat}</td>
                <td class="tier-${it.tier}">${it.tier}</td>
                <td>${it.dmg}</td>
                <td style="color:#95a0af">${it.weight}</td>
                <td style="color:#95a0af">${it.craft}</td>
              </tr>
            `).join('');
          };
          draw();
          input.addEventListener('input', (e) => draw(e.target.value));
        },
      },
      right: {
        id: 'wiki-codex-cards',
        secretLabel: 'Визуальный кодекс-картотека с крупной структурой карточек и тегами',
        css: `
          .wrap { width: 100%; height: 100%; background: #111317; color: #e6ebf2; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px; overflow: hidden; }
          .bar { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
          .ttl { font-family: 'Space Grotesk', sans-serif; font-size: 14px; font-weight: 700; }
          input { width: 210px; background: #0b0d10; border: 1px solid #303744; color: #fff; padding: 5px 9px; font-family: 'IBM Plex Sans', sans-serif; font-size: 11.5px; outline: none; }
          input:focus { border-color: #f0b44c; }
          .grid { flex: 1; overflow: auto; display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; align-content: start; }
          .card { background: #161a21; border: 1px solid #292f3b; padding: 10px 12px; display: flex; flex-direction: column; gap: 6px; }
          .card:hover { border-color: #566075; }
          .top { display: flex; justify-content: space-between; align-items: center; }
          .nm { font-family: 'Space Grotesk', sans-serif; font-size: 13px; font-weight: 700; color: #f6f8fb; }
          .badge { font-family: 'JetBrains Mono', monospace; font-size: 9px; padding: 2px 5px; background: #212630; color: #f0b44c; }
          .meta { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: #8f99a8; display: flex; justify-content: space-between; }
          .src { font-size: 11px; color: #b7c0ce; border-top: 1px solid #232833; padding-top: 5px; }
        `,
        html: `
          <div class="wrap">
            <div class="bar"><span class="ttl">Codex Database</span><input type="text" placeholder="Search codex..." data-k="q" /></div>
            <div class="grid" data-k="grid"></div>
          </div>
        `,
        mount(root) {
          const input = root.querySelector('[data-k="q"]');
          const grid = root.querySelector('[data-k="grid"]');
          const draw = (q = '') => {
            const needle = q.trim().toLowerCase();
            const list = WIKI_ITEMS.filter((it) => `${it.name} ${it.cat} ${it.tier} ${it.craft}`.toLowerCase().includes(needle));
            grid.innerHTML = list.map((it) => `
              <div class="card">
                <div class="top"><span class="nm">${it.name}</span><span class="badge">${it.tier}</span></div>
                <div class="meta"><span>${it.cat}</span><span>DMG ${it.dmg} · ${it.weight}</span></div>
                <div class="src">Craft: ${it.craft}</div>
              </div>
            `).join('');
          };
          draw();
          input.addEventListener('input', (e) => draw(e.target.value));
        },
      },
    },
  },
];
