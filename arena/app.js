import { DUELS } from './duels/index.js';
import { sfx } from './sfx.js';

const DIAGNOSTIC_TAGS = [
  { id: 'too-timid', label: 'Скромно / шаблонно', kind: 'neg' },
  { id: 'too-saas', label: 'Слишком SaaS', kind: 'neg' },
  { id: 'neon-glow', label: 'Неон / Glow', kind: 'neg' },
  { id: 'low-readability', label: 'Слабая читаемость', kind: 'neg' },
  { id: 'dead-static', label: 'Мёртвая статика', kind: 'neg' },
  { id: 'cluttered', label: 'Перегружено', kind: 'neg' },
  { id: 'wrong-vibe', label: 'Не тот вайб', kind: 'neg' },
  { id: 'bold-avant-garde', label: 'Смелый UX/UI авангард', kind: 'pos' },
  { id: 'great-tactility', label: 'Кайф тактильность', kind: 'pos' },
  { id: 'great-hierarchy', label: 'Чёткая иерархия', kind: 'pos' },
  { id: 'great-type', label: 'Сильная типографика', kind: 'pos' },
  { id: 'great-restraint', label: 'Крутая сдержанность', kind: 'pos' },
];

const state = {
  stage: 'calibration', // 'calibration' | 'battles'
  viewMode: 'split',    // 'split' | 'toggle' | 'curtain'
  toggleSide: 'A',      // 'A' | 'B'
  curtainPct: 50,
  currentIndex: 0,
  cleanups: [],

  // Stage 1 calibration session
  calibration: null,

  // Stage 2 battle packs
  battlePacks: [],
  battleResults: {},
  activePackId: null,
  battleIndex: 0,
  gauntletRound: 0,
};

const els = {
  viewport: document.getElementById('stage-viewport'),
  panesWrap: document.getElementById('arena-panes'),
  paneA: document.querySelector('.pane-a'),
  paneB: document.querySelector('.pane-b'),
  paneASub: document.getElementById('pane-a-sub'),
  paneBSub: document.getElementById('pane-b-sub'),
  mountA: document.getElementById('mount-a'),
  mountB: document.getElementById('mount-b'),
  curtainHandle: document.getElementById('curtain-handle'),

  duelIndex: document.getElementById('duel-index'),
  duelTotal: document.getElementById('duel-total'),
  progressDots: document.getElementById('progress-dots'),
  contextBadge: document.getElementById('duel-context-badge'),
  contextHint: document.getElementById('duel-hint'),
  toggleIndicator: document.getElementById('toggle-indicator'),
  toggleActiveLabel: document.getElementById('toggle-active-label'),
  saveStatus: document.getElementById('save-status'),

  verdictDock: document.getElementById('verdict-dock'),
  verdictBtns: [...document.querySelectorAll('.verdict-btn')],
  tagsRow: document.getElementById('tags-row'),
  duelNote: document.getElementById('duel-note'),
  btnSaveNext: document.getElementById('btn-save-next'),

  modeTabs: [...document.querySelectorAll('.mode-tab')],
  viewBtns: [...document.querySelectorAll('.view-btn')],
  btnPrev: document.getElementById('btn-prev'),
  btnNext: document.getElementById('btn-next'),
  btnSfx: document.getElementById('btn-sfx'),
  btnReveal: document.getElementById('btn-reveal'),

  battlesEmpty: document.getElementById('battles-empty'),
  btnBackToCal: document.getElementById('btn-back-to-cal'),
  battlePackBar: document.getElementById('battle-pack-bar'),
  battlePackSelect: document.getElementById('battle-pack-select'),
  battlePromptPreview: document.getElementById('battle-prompt-preview'),

  revealScreen: document.getElementById('reveal-screen'),
  revealTitle: document.getElementById('reveal-title'),
  revealSubtitle: document.getElementById('reveal-subtitle'),
  revealStats: document.getElementById('reveal-stats'),
  revealTableWrap: document.getElementById('reveal-table-wrap'),
  btnCloseReveal: document.getElementById('btn-close-reveal'),
  btnResetSession: document.getElementById('btn-reset-session'),
};

function randCoinFlip() {
  if (window.crypto?.getRandomValues) {
    const buf = new Uint32Array(1);
    window.crypto.getRandomValues(buf);
    return (buf[0] & 1) === 1;
  }
  return Math.random() < 0.5;
}

function createFreshCalibrationSession() {
  const assignments = {};
  for (const duel of DUELS) {
    const swapped = randCoinFlip();
    assignments[duel.id] = swapped
      ? { A: 'right', B: 'left' }
      : { A: 'left', B: 'right' };
  }
  return {
    version: 1,
    sessionId: `cal-${Date.now()}`,
    createdAt: new Date().toISOString(),
    assignments,
    votes: {},
  };
}

function setSaveStatus(text, isSaved = false) {
  els.saveStatus.textContent = text;
  els.saveStatus.classList.toggle('saved', isSaved);
}

let saveTimer = null;
async function persistCalibration(immediate = false) {
  setSaveStatus('Сохраняю...');
  const doSave = async () => {
    try {
      const res = await fetch('/api/calibration/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state.calibration),
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      setSaveStatus('Сохранено в JSON', true);
    } catch {
      setSaveStatus('Ошибка сохранения');
    }
  };
  clearTimeout(saveTimer);
  if (immediate) return doSave();
  saveTimer = setTimeout(doSave, 180);
}

let battleSaveTimer = null;
async function persistBattlePack(packId, immediate = false) {
  setSaveStatus('Сохраняю баттл...');
  const doSave = async () => {
    try {
      const payload = state.battleResults[packId];
      const res = await fetch('/api/battles/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      setSaveStatus('Баттл сохранён', true);
    } catch {
      setSaveStatus('Ошибка сохранения');
    }
  };
  clearTimeout(battleSaveTimer);
  if (immediate) return doSave();
  battleSaveTimer = setTimeout(doSave, 220);
}

function runCleanups() {
  for (const fn of state.cleanups) {
    try {
      fn();
    } catch {
      // ignore cleanup error
    }
  }
  state.cleanups = [];
}

function mountShadowVariant(container, variant, duelMeta) {
  container.innerHTML = '';
  const host = document.createElement('div');
  host.style.width = '100%';
  host.style.height = '100%';
  host.style.position = 'relative';
  container.appendChild(host);

  const shadow = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = `
    :host { display: block; width: 100%; height: 100%; font-family: 'IBM Plex Sans', system-ui, sans-serif; }
    *, *::before, *::after { box-sizing: border-box; }
    ${variant.css || ''}
  `;
  const wrapper = document.createElement('div');
  wrapper.className = 'duel-root';
  wrapper.style.width = '100%';
  wrapper.style.height = '100%';
  wrapper.style.position = 'relative';
  wrapper.innerHTML = variant.html || '';

  shadow.appendChild(style);
  shadow.appendChild(wrapper);

  if (typeof variant.mount === 'function') {
    const cleanup = variant.mount(wrapper, { shadow, sfx, duelMeta });
    if (typeof cleanup === 'function') {
      state.cleanups.push(cleanup);
    }
  }
}

function renderTagsBar() {
  els.tagsRow.innerHTML = '';
  for (const tag of DIAGNOSTIC_TAGS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tag-chip ${tag.kind}`;
    btn.dataset.tag = tag.id;
    btn.textContent = tag.label;
    btn.addEventListener('click', () => {
      sfx.tick(760, 0.018, 0.03);
      toggleTag(tag.id);
    });
    els.tagsRow.appendChild(btn);
  }
}

function shuffleIndices(n) {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    let j;
    if (window.crypto?.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      j = buf[0] % (i + 1);
    } else {
      j = Math.floor(Math.random() * (i + 1));
    }
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function isGauntletPack(pack) {
  return Boolean(pack && pack.mode === 'gauntlet');
}

function getContenderLabel(contender) {
  if (!contender) return '';
  const base = contender.skillVersion || contender.entry || '';
  const extra = contender.label || contender.styleName || '';
  if (!extra) return base;
  if (!base || extra.includes(base)) return extra;
  return `${base} (${extra})`;
}

function getCurrentRecord() {
  if (state.stage === 'calibration') {
    const duel = DUELS[state.currentIndex];
    return state.calibration.votes[duel.id] || null;
  }
  const pack = getActiveBattlePack();
  if (!pack) return null;
  const match = pack.matches[state.battleIndex];
  const res = state.battleResults[pack.id];
  if (isGauntletPack(pack)) {
    return res?.gauntlets?.[match.id]?.rounds?.[state.gauntletRound] || null;
  }
  return res?.votes?.[match.id] || null;
}

function renderProgressDots() {
  els.progressDots.innerHTML = '';
  if (state.stage === 'calibration') {
    DUELS.forEach((duel, idx) => {
      const vote = state.calibration.votes[duel.id];
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'prog-dot';
      dot.title = `Дуэль ${String(idx + 1).padStart(2, '0')}`;
      if (idx === state.currentIndex) dot.classList.add('current');
      if (vote?.choice === 'A') dot.classList.add('voted-a');
      else if (vote?.choice === 'B') dot.classList.add('voted-b');
      else if (vote?.choice === 'TIE') dot.classList.add('voted-tie');
      else if (vote?.choice === 'SLOP') dot.classList.add('voted-slop');
      dot.addEventListener('click', () => {
        sfx.tick(820, 0.018, 0.025);
        state.currentIndex = idx;
        renderCurrentItem();
      });
      els.progressDots.appendChild(dot);
    });
    return;
  }

  const pack = getActiveBattlePack();
  if (!pack) return;
  if (isGauntletPack(pack)) {
    const rec = ensureBattleResultRecord(pack);
    pack.matches.forEach((m, mIdx) => {
      const g = rec.gauntlets[m.id];
      const totalRounds = Math.max(1, m.contenders.length - 1);
      for (let r = 0; r < totalRounds; r++) {
        const rd = g.rounds[r];
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'prog-dot';
        if (r === 0 && mIdx > 0) dot.style.marginLeft = '7px';
        dot.title = `${m.archetype || m.id} — Раунд ${r + 1}/${totalRounds}`;
        if (!rd) {
          dot.disabled = true;
          dot.style.opacity = '0.32';
          dot.style.cursor = 'not-allowed';
        }
        if (mIdx === state.battleIndex && r === state.gauntletRound) dot.classList.add('current');
        if (rd?.choice === 'A') dot.classList.add('voted-a');
        else if (rd?.choice === 'B') dot.classList.add('voted-b');
        else if (rd?.choice === 'TIE') dot.classList.add('voted-tie');
        else if (rd?.choice === 'SLOP') dot.classList.add('voted-slop');
        dot.addEventListener('click', () => {
          if (!g.rounds[r]) return;
          state.battleIndex = mIdx;
          state.gauntletRound = r;
          renderCurrentItem();
        });
        els.progressDots.appendChild(dot);
      }
    });
    return;
  }

  const votes = state.battleResults[pack.id]?.votes || {};
  pack.matches.forEach((m, idx) => {
    const vote = votes[m.id];
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'prog-dot';
    if (idx === state.battleIndex) dot.classList.add('current');
    if (vote?.choice === 'A') dot.classList.add('voted-a');
    else if (vote?.choice === 'B') dot.classList.add('voted-b');
    else if (vote?.choice === 'TIE') dot.classList.add('voted-tie');
    else if (vote?.choice === 'SLOP') dot.classList.add('voted-slop');
    dot.addEventListener('click', () => {
      state.battleIndex = idx;
      renderCurrentItem();
    });
    els.progressDots.appendChild(dot);
  });
}

function syncVerdictUI() {
  const rec = getCurrentRecord();
  els.verdictBtns.forEach((btn) => {
    btn.classList.toggle('selected', rec?.choice === btn.dataset.verdict);
  });
  els.paneA.classList.toggle('is-selected', rec?.choice === 'A');
  els.paneB.classList.toggle('is-selected', rec?.choice === 'B');

  const activeTags = new Set(rec?.tags || []);
  els.tagsRow.querySelectorAll('.tag-chip').forEach((chip) => {
    chip.classList.toggle('active', activeTags.has(chip.dataset.tag));
  });

  els.duelNote.value = rec?.note || '';
}

function applyViewMode() {
  els.viewport.classList.remove('view-split', 'view-toggle', 'view-curtain');
  els.viewport.classList.add(`view-${state.viewMode}`);

  els.viewBtns.forEach((b) => b.classList.toggle('active', b.dataset.view === state.viewMode));

  if (state.viewMode === 'toggle') {
    els.toggleIndicator.classList.remove('hidden');
    els.paneA.classList.toggle('toggle-visible', state.toggleSide === 'A');
    els.paneB.classList.toggle('toggle-visible', state.toggleSide === 'B');
    els.toggleActiveLabel.textContent = state.toggleSide === 'A' ? 'OPTION A' : 'OPTION B';
  } else {
    els.toggleIndicator.classList.add('hidden');
    els.paneA.classList.remove('toggle-visible');
    els.paneB.classList.remove('toggle-visible');
  }

  if (state.viewMode === 'curtain') {
    setCurtainPosition(state.curtainPct);
  }
}

function setCurtainPosition(pct) {
  state.curtainPct = Math.max(5, Math.min(95, pct));
  els.panesWrap.style.setProperty('--curtain', `${state.curtainPct}%`);
  els.panesWrap.style.setProperty('--curtain-frac', String(state.curtainPct / 100));
  els.curtainHandle.setAttribute('aria-valuenow', String(Math.round(state.curtainPct)));
}

function getActiveBattlePack() {
  return state.battlePacks.find((p) => p.id === state.activePackId) || null;
}

function ensureBattleResultRecord(pack) {
  if (!state.battleResults[pack.id]) {
    if (isGauntletPack(pack)) {
      const gauntlets = {};
      for (const m of pack.matches) {
        const queue = shuffleIndices(m.contenders.length);
        gauntlets[m.id] = {
          matchId: m.id,
          archetype: m.archetype,
          queue,
          rounds: [
            {
              round: 0,
              aIdx: queue[0],
              bIdx: queue[1],
              choice: null,
              winnerIdx: null,
              winnerSkill: null,
              loserSkill: null,
              tags: [],
              note: '',
            },
          ],
          championIdx: null,
          championSkill: null,
        };
      }
      state.battleResults[pack.id] = {
        packId: pack.id,
        packTitle: pack.title || pack.id,
        mode: 'gauntlet',
        gauntlets,
      };
    } else {
      const assignments = {};
      for (const m of pack.matches) {
        const swapped = randCoinFlip();
        assignments[m.id] = swapped ? { A: 1, B: 0 } : { A: 0, B: 1 };
      }
      state.battleResults[pack.id] = {
        packId: pack.id,
        packTitle: pack.title || pack.id,
        assignments,
        votes: {},
      };
    }
  }
  return state.battleResults[pack.id];
}

function renderCurrentItem() {
  runCleanups();

  if (state.stage === 'calibration') {
    els.battlesEmpty.classList.add('hidden');
    els.battlePackBar.classList.add('hidden');
    els.panesWrap.classList.remove('hidden');
    els.verdictDock.classList.remove('hidden');

    const duel = DUELS[state.currentIndex];
    const assign = state.calibration.assignments[duel.id];
    const variantA = duel.variants[assign.A];
    const variantB = duel.variants[assign.B];

    els.duelIndex.textContent = String(state.currentIndex + 1).padStart(2, '0');
    els.duelTotal.textContent = String(DUELS.length).padStart(2, '0');
    els.contextBadge.textContent = duel.contextBadge;
    els.contextHint.textContent = duel.interactHint;
    els.paneASub.textContent = 'OPTION A (BLIND)';
    els.paneBSub.textContent = 'OPTION B (BLIND)';

    mountShadowVariant(els.mountA, variantA, duel);
    mountShadowVariant(els.mountB, variantB, duel);

    renderProgressDots();
    syncVerdictUI();
    applyViewMode();
    return;
  }

  // Stage 2: Battles
  const pack = getActiveBattlePack();
  if (!pack || !pack.matches.length) {
    els.battlesEmpty.classList.remove('hidden');
    els.battlePackBar.classList.add('hidden');
    els.panesWrap.classList.add('hidden');
    els.verdictDock.classList.add('hidden');
    els.duelIndex.textContent = '00';
    els.duelTotal.textContent = '00';
    els.progressDots.innerHTML = '';
    els.contextBadge.textContent = 'STAGE 2';
    els.contextHint.textContent = 'Нет загруженных баттлов.';
    return;
  }

  els.battlesEmpty.classList.add('hidden');
  els.battlePackBar.classList.remove('hidden');
  els.panesWrap.classList.remove('hidden');
  els.verdictDock.classList.remove('hidden');

  const rec = ensureBattleResultRecord(pack);
  const match = pack.matches[state.battleIndex];

  if (isGauntletPack(pack)) {
    const g = rec.gauntlets[match.id];
    const totalRounds = Math.max(1, match.contenders.length - 1);
    if (state.gauntletRound >= g.rounds.length) {
      state.gauntletRound = g.rounds.length - 1;
    }
    const rd = g.rounds[state.gauntletRound];
    const contenderA = match.contenders[rd.aIdx];
    const contenderB = match.contenders[rd.bIdx];

    const flatTotal = pack.matches.reduce((sum, m) => sum + Math.max(1, m.contenders.length - 1), 0);
    let flatIndex = state.gauntletRound + 1;
    for (let i = 0; i < state.battleIndex; i++) {
      flatIndex += Math.max(1, pack.matches[i].contenders.length - 1);
    }

    els.duelIndex.textContent = String(flatIndex).padStart(2, '0');
    els.duelTotal.textContent = String(flatTotal).padStart(2, '0');
    els.contextBadge.textContent = `${match.archetype || 'GAUNTLET'} R${state.gauntletRound + 1}/${totalRounds}`;
    els.contextHint.textContent = match.promptSummary || 'Царь горы: победитель идёт дальше против нового претендента.';
    els.battlePromptPreview.textContent = match.prompt || '';
    els.paneASub.textContent =
      state.gauntletRound === 0 ? 'AGENT A (BLIND)' : `ПОБЕДИТЕЛЬ R${state.gauntletRound} (BLIND)`;
    els.paneBSub.textContent =
      state.gauntletRound === totalRounds - 1
        ? 'ФИНАЛЬНЫЙ ПРЕТЕНДЕНТ (BLIND)'
        : state.gauntletRound === 0
        ? 'AGENT B (BLIND)'
        : 'НОВЫЙ ПРЕТЕНДЕНТ (BLIND)';

    els.mountA.innerHTML = `<iframe src="./battles/${encodeURIComponent(pack.id)}/${contenderA.entry}" title="Option A" sandbox="allow-scripts allow-same-origin allow-forms"></iframe>`;
    els.mountB.innerHTML = `<iframe src="./battles/${encodeURIComponent(pack.id)}/${contenderB.entry}" title="Option B" sandbox="allow-scripts allow-same-origin allow-forms"></iframe>`;

    renderProgressDots();
    syncVerdictUI();
    applyViewMode();
    return;
  }

  const assign = rec.assignments[match.id];
  const contenderA = match.contenders[assign.A];
  const contenderB = match.contenders[assign.B];

  els.duelIndex.textContent = String(state.battleIndex + 1).padStart(2, '0');
  els.duelTotal.textContent = String(pack.matches.length).padStart(2, '0');
  els.contextBadge.textContent = match.archetype || 'SKILL BATTLE';
  els.contextHint.textContent = match.promptSummary || 'Сравни две живые генерации вслепую.';
  els.battlePromptPreview.textContent = match.prompt || '';
  els.paneASub.textContent = 'AGENT A (BLIND)';
  els.paneBSub.textContent = 'AGENT B (BLIND)';

  els.mountA.innerHTML = `<iframe src="./battles/${encodeURIComponent(pack.id)}/${contenderA.entry}" title="Option A" sandbox="allow-scripts allow-same-origin allow-forms"></iframe>`;
  els.mountB.innerHTML = `<iframe src="./battles/${encodeURIComponent(pack.id)}/${contenderB.entry}" title="Option B" sandbox="allow-scripts allow-same-origin allow-forms"></iframe>`;

  renderProgressDots();
  syncVerdictUI();
  applyViewMode();
}

function recordVote(choice) {
  if (choice === 'SLOP') sfx.vote('slop');
  else if (choice === 'TIE') sfx.vote('tie');
  else sfx.vote('win');

  if (state.stage === 'calibration') {
    const duel = DUELS[state.currentIndex];
    const assign = state.calibration.assignments[duel.id];
    const prev = state.calibration.votes[duel.id] || { tags: [], note: '' };
    const winnerVariantKey =
      choice === 'A' ? assign.A : choice === 'B' ? assign.B : choice;
    const loserVariantKey =
      choice === 'A' ? assign.B : choice === 'B' ? assign.A : null;

    state.calibration.votes[duel.id] = {
      duelId: duel.id,
      context: duel.contextBadge,
      axis: duel.axis,
      choice,
      winnerVariantKey,
      winnerId:
        winnerVariantKey === 'left' || winnerVariantKey === 'right'
          ? duel.variants[winnerVariantKey].id
          : choice,
      winnerLabel:
        winnerVariantKey === 'left' || winnerVariantKey === 'right'
          ? duel.variants[winnerVariantKey].secretLabel
          : choice,
      loserId: loserVariantKey ? duel.variants[loserVariantKey].id : null,
      loserLabel: loserVariantKey ? duel.variants[loserVariantKey].secretLabel : null,
      tags: prev.tags || [],
      note: els.duelNote.value.trim(),
      timestamp: new Date().toISOString(),
    };
    renderProgressDots();
    syncVerdictUI();
    persistCalibration();
    return;
  }

  const pack = getActiveBattlePack();
  if (!pack) return;
  const rec = ensureBattleResultRecord(pack);
  const match = pack.matches[state.battleIndex];

  if (isGauntletPack(pack)) {
    const g = rec.gauntlets[match.id];
    const rd = g.rounds[state.gauntletRound];
    const totalRounds = Math.max(1, match.contenders.length - 1);
    const survivorIdx = choice === 'B' ? rd.bIdx : rd.aIdx;
    const eliminatedIdx = choice === 'B' ? rd.aIdx : rd.bIdx;

    rd.choice = choice;
    rd.winnerIdx = survivorIdx;
    const survivorLabel = getContenderLabel(match.contenders[survivorIdx]);
    const eliminatedLabel = getContenderLabel(match.contenders[eliminatedIdx]);
    const aLabel = getContenderLabel(match.contenders[rd.aIdx]);
    const bLabel = getContenderLabel(match.contenders[rd.bIdx]);
    rd.winnerSkill =
      choice === 'A' || choice === 'B'
        ? survivorLabel
        : choice;
    rd.loserSkill =
      choice === 'A' || choice === 'B'
        ? eliminatedLabel
        : `${aLabel} vs ${bLabel}`;
    rd.note = els.duelNote.value.trim();
    rd.timestamp = new Date().toISOString();

    const nextRoundIdx = state.gauntletRound + 1;
    if (nextRoundIdx < totalRounds) {
      const existingNext = g.rounds[nextRoundIdx];
      if (!existingNext || existingNext.aIdx !== survivorIdx) {
        g.rounds.length = nextRoundIdx;
        g.rounds.push({
          round: nextRoundIdx,
          aIdx: survivorIdx,
          bIdx: g.queue[nextRoundIdx + 1],
          choice: null,
          winnerIdx: null,
          winnerSkill: null,
          loserSkill: null,
          tags: [],
          note: '',
        });
        g.championIdx = null;
        g.championSkill = null;
      }
    } else {
      g.championIdx = survivorIdx;
      g.championSkill =
        choice === 'SLOP' ? 'SLOP' : survivorLabel;
    }

    renderProgressDots();
    syncVerdictUI();
    persistBattlePack(pack.id);
    return;
  }

  const assign = rec.assignments[match.id];
  const prev = rec.votes[match.id] || { tags: [], note: '' };

  const winnerContender =
    choice === 'A'
      ? match.contenders[assign.A]
      : choice === 'B'
      ? match.contenders[assign.B]
      : null;
  const loserContender =
    choice === 'A'
      ? match.contenders[assign.B]
      : choice === 'B'
      ? match.contenders[assign.A]
      : null;

  rec.votes[match.id] = {
    matchId: match.id,
    archetype: match.archetype,
    choice,
    winnerSkill: winnerContender ? getContenderLabel(winnerContender) : choice,
    loserSkill: loserContender ? getContenderLabel(loserContender) : null,
    tags: prev.tags || [],
    note: els.duelNote.value.trim(),
    timestamp: new Date().toISOString(),
  };
  renderProgressDots();
  syncVerdictUI();
  persistBattlePack(pack.id);
}

function toggleTag(tagId) {
  if (state.stage === 'calibration') {
    const duel = DUELS[state.currentIndex];
    const prev = state.calibration.votes[duel.id] || {
      duelId: duel.id,
      context: duel.contextBadge,
      axis: duel.axis,
      choice: null,
      tags: [],
      note: '',
    };
    const set = new Set(prev.tags || []);
    if (set.has(tagId)) set.delete(tagId);
    else set.add(tagId);
    prev.tags = [...set];
    state.calibration.votes[duel.id] = prev;
    syncVerdictUI();
    persistCalibration();
    return;
  }

  const pack = getActiveBattlePack();
  if (!pack) return;
  const rec = ensureBattleResultRecord(pack);
  const match = pack.matches[state.battleIndex];
  if (isGauntletPack(pack)) {
    const rd = rec.gauntlets[match.id].rounds[state.gauntletRound];
    const set = new Set(rd.tags || []);
    if (set.has(tagId)) set.delete(tagId);
    else set.add(tagId);
    rd.tags = [...set];
    syncVerdictUI();
    persistBattlePack(pack.id);
    return;
  }
  const prev = rec.votes[match.id] || { matchId: match.id, choice: null, tags: [], note: '' };
  const set = new Set(prev.tags || []);
  if (set.has(tagId)) set.delete(tagId);
  else set.add(tagId);
  prev.tags = [...set];
  rec.votes[match.id] = prev;
  syncVerdictUI();
  persistBattlePack(pack.id);
}

function updateNoteFromInput() {
  const text = els.duelNote.value;
  if (state.stage === 'calibration') {
    const duel = DUELS[state.currentIndex];
    const prev = state.calibration.votes[duel.id] || {
      duelId: duel.id,
      context: duel.contextBadge,
      axis: duel.axis,
      choice: null,
      tags: [],
      note: '',
    };
    prev.note = text.trim();
    state.calibration.votes[duel.id] = prev;
    persistCalibration();
    return;
  }

  const pack = getActiveBattlePack();
  if (!pack) return;
  const rec = ensureBattleResultRecord(pack);
  const match = pack.matches[state.battleIndex];
  if (isGauntletPack(pack)) {
    const rd = rec.gauntlets[match.id].rounds[state.gauntletRound];
    rd.note = text.trim();
    persistBattlePack(pack.id);
    return;
  }
  const prev = rec.votes[match.id] || { matchId: match.id, choice: null, tags: [], note: '' };
  prev.note = text.trim();
  rec.votes[match.id] = prev;
  persistBattlePack(pack.id);
}

function goDelta(delta) {
  if (state.stage === 'calibration') {
    const next = (state.currentIndex + delta + DUELS.length) % DUELS.length;
    state.currentIndex = next;
    renderCurrentItem();
  } else {
    const pack = getActiveBattlePack();
    if (!pack || !pack.matches.length) return;
    if (isGauntletPack(pack)) {
      const rec = ensureBattleResultRecord(pack);
      const curMatch = pack.matches[state.battleIndex];
      const curRounds = rec.gauntlets[curMatch.id].rounds;
      const nextRound = state.gauntletRound + delta;
      if (nextRound >= 0 && nextRound < curRounds.length) {
        state.gauntletRound = nextRound;
      } else {
        state.battleIndex = (state.battleIndex + delta + pack.matches.length) % pack.matches.length;
        const targetRounds = rec.gauntlets[pack.matches[state.battleIndex].id].rounds;
        state.gauntletRound = delta < 0 ? targetRounds.length - 1 : 0;
      }
      renderCurrentItem();
      return;
    }
    state.battleIndex = (state.battleIndex + delta + pack.matches.length) % pack.matches.length;
    renderCurrentItem();
  }
}

function goNextUnvotedOrFinish() {
  if (state.stage === 'calibration') {
    const total = DUELS.length;
    for (let offset = 1; offset <= total; offset++) {
      const idx = (state.currentIndex + offset) % total;
      if (!state.calibration.votes[DUELS[idx].id]?.choice) {
        state.currentIndex = idx;
        renderCurrentItem();
        return;
      }
    }
    // All voted! Show reveal summary
    persistCalibration(true).then(() => openRevealScreen());
    return;
  }

  const pack = getActiveBattlePack();
  if (!pack) return;
  if (isGauntletPack(pack)) {
    const rec = ensureBattleResultRecord(pack);
    const curMatch = pack.matches[state.battleIndex];
    const g = rec.gauntlets[curMatch.id];
    if (state.gauntletRound + 1 < g.rounds.length && !g.rounds[state.gauntletRound + 1].choice) {
      state.gauntletRound += 1;
      renderCurrentItem();
      return;
    }
    for (let offset = 0; offset < pack.matches.length; offset++) {
      const mIdx = (state.battleIndex + 1 + offset) % pack.matches.length;
      const mg = rec.gauntlets[pack.matches[mIdx].id];
      const unvotedIdx = mg.rounds.findIndex((r) => !r.choice);
      if (unvotedIdx >= 0) {
        state.battleIndex = mIdx;
        state.gauntletRound = unvotedIdx;
        renderCurrentItem();
        return;
      }
    }
    persistBattlePack(pack.id, true).then(() => openRevealScreen());
    return;
  }

  const votes = state.battleResults[pack.id]?.votes || {};
  for (let offset = 1; offset <= pack.matches.length; offset++) {
    const idx = (state.battleIndex + offset) % pack.matches.length;
    if (!votes[pack.matches[idx].id]?.choice) {
      state.battleIndex = idx;
      renderCurrentItem();
      return;
    }
  }
  persistBattlePack(pack.id, true).then(() => openRevealScreen());
}

function openRevealScreen() {
  els.revealScreen.classList.remove('hidden');

  if (state.stage === 'calibration') {
    const votes = Object.values(state.calibration.votes).filter((v) => v.choice);
    const total = DUELS.length;
    const slopCount = votes.filter((v) => v.choice === 'SLOP').length;
    const tieCount = votes.filter((v) => v.choice === 'TIE').length;
    const decisiveCount = votes.length - slopCount - tieCount;

    els.revealTitle.textContent = `Этап 1: Раскрытие слепых рецептов (${votes.length}/${total})`;
    els.revealSubtitle.textContent =
      'Все голоса автоматически записаны в arena/data/calibration-results.json — просто напиши в чат «готово», и я соберу Skill v1.';

    els.revealStats.innerHTML = `
      <div class="stat-card"><div class="stat-label">Пройдено дуэлей</div><div class="stat-val">${votes.length} / ${total}</div></div>
      <div class="stat-card"><div class="stat-label">Явных выборов</div><div class="stat-val">${decisiveCount}</div></div>
      <div class="stat-card"><div class="stat-label">Оба хороши (Tie)</div><div class="stat-val">${tieCount}</div></div>
      <div class="stat-card"><div class="stat-label">Оба слоп (Red Flag)</div><div class="stat-val" style="color:${slopCount ? '#e67c78' : 'inherit'}">${slopCount}</div></div>
    `;

    const rows = DUELS.map((duel, idx) => {
      const v = state.calibration.votes[duel.id];
      let verdictHtml = '<span style="color:#6d7480">Не пройдено</span>';
      if (v?.choice === 'SLOP') verdictHtml = '<span class="badge-slop">ОБА СЛОП</span>';
      else if (v?.choice === 'TIE') verdictHtml = '<span class="badge-tie">ОБА ХОРОШИ</span>';
      else if (v?.choice === 'A' || v?.choice === 'B') {
        verdictHtml = `<span class="badge-win">${escapeHtml(v.winnerLabel)}</span><br><span style="color:#777f8c;font-size:11px">vs ${escapeHtml(v.loserLabel)}</span>`;
      }
      const tags = (v?.tags || []).map((id) => DIAGNOSTIC_TAGS.find((t) => t.id === id)?.label || id).join(', ');
      return `
        <tr>
          <td style="font-family:var(--mono);color:var(--text-dim)">${String(idx + 1).padStart(2, '0')}</td>
          <td><strong>${escapeHtml(duel.contextBadge)}</strong><br><span style="color:var(--text-dim)">${escapeHtml(duel.axis)}</span></td>
          <td>${verdictHtml}</td>
          <td style="color:var(--text-dim)">${escapeHtml(tags || '—')}</td>
          <td>${escapeHtml(v?.note || '—')}</td>
        </tr>
      `;
    }).join('');

    els.revealTableWrap.innerHTML = `
      <table class="reveal-table">
        <thead>
          <tr><th>#</th><th>Контекст и скрытая ось</th><th>Выигравший рецепт</th><th>Теги</th><th>Заметка</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
    return;
  }

  // Stage 2 Reveal
  const pack = getActiveBattlePack();
  if (!pack) return;
  const rec = ensureBattleResultRecord(pack);

  if (isGauntletPack(pack)) {
    const crownsBySkill = {};
    const roundWinsBySkill = {};
    let totalVotedRounds = 0;
    const totalPlannedRounds = pack.matches.reduce((s, m) => s + Math.max(1, m.contenders.length - 1), 0);

    for (const m of pack.matches) {
      const g = rec.gauntlets[m.id];
      if (g.championSkill && g.championSkill !== 'SLOP') {
        crownsBySkill[g.championSkill] = (crownsBySkill[g.championSkill] || 0) + 1;
      }
      for (const rd of g.rounds) {
        if (!rd.choice) continue;
        totalVotedRounds++;
        if (rd.choice === 'A' || rd.choice === 'B') {
          roundWinsBySkill[rd.winnerSkill] = (roundWinsBySkill[rd.winnerSkill] || 0) + 1;
        }
      }
    }

    els.revealTitle.textContent = `Турнир «Царь горы»: ${pack.title || pack.id}`;
    els.revealSubtitle.textContent = 'Полная сетка сохранена в arena/data/battle-results.json.';

    const allSkills = new Set([...Object.keys(crownsBySkill), ...Object.keys(roundWinsBySkill)]);
    const scoreCards = [...allSkills]
      .sort((a, b) => (crownsBySkill[b] || 0) - (crownsBySkill[a] || 0) || (roundWinsBySkill[b] || 0) - (roundWinsBySkill[a] || 0))
      .map(
        (sk) =>
          `<div class="stat-card"><div class="stat-label">${escapeHtml(sk)}</div><div class="stat-val">${crownsBySkill[sk] || 0} ♛ · ${roundWinsBySkill[sk] || 0} R</div></div>`
      )
      .join('');

    els.revealStats.innerHTML = `
      <div class="stat-card"><div class="stat-label">Раундов пройдено</div><div class="stat-val">${totalVotedRounds} / ${totalPlannedRounds}</div></div>
      ${scoreCards}
    `;

    const rows = [];
    pack.matches.forEach((m, mIdx) => {
      const g = rec.gauntlets[m.id];
      const totalR = Math.max(1, m.contenders.length - 1);
      for (let r = 0; r < totalR; r++) {
        const rd = g.rounds[r];
        let verdictHtml = '<span style="color:#6d7480">Не пройдено</span>';
        if (rd?.choice === 'SLOP') verdictHtml = `<span class="badge-slop">ОБА СЛОП</span><br><span style="color:#777f8c;font-size:11px">${escapeHtml(rd.loserSkill)}</span>`;
        else if (rd?.choice === 'TIE') verdictHtml = `<span class="badge-tie">НИЧЬЯ</span><br><span style="color:#777f8c;font-size:11px">${escapeHtml(rd.loserSkill)}</span>`;
        else if (rd?.choice) {
          const crown = r === totalR - 1 ? ' ♛ ЧЕМПИОН' : '';
          verdictHtml = `<span class="badge-win">${escapeHtml(rd.winnerSkill)}${crown}</span><br><span style="color:#777f8c;font-size:11px">vs ${escapeHtml(rd.loserSkill)}</span>`;
        }
        const tags = (rd?.tags || []).map((id) => DIAGNOSTIC_TAGS.find((t) => t.id === id)?.label || id).join(', ');
        rows.push(`
          <tr>
            <td style="font-family:var(--mono)">${String(mIdx + 1).padStart(2, '0')}·R${r + 1}</td>
            <td><strong>${escapeHtml(m.archetype || m.id)}</strong></td>
            <td>${verdictHtml}</td>
            <td style="color:var(--text-dim)">${escapeHtml(tags || '—')}</td>
            <td>${escapeHtml(rd?.note || '—')}</td>
          </tr>
        `);
      }
    });

    els.revealTableWrap.innerHTML = `
      <table class="reveal-table">
        <thead><tr><th>Раунд</th><th>Игра</th><th>Победитель раунда</th><th>Теги</th><th>Заметка</th></tr></thead>
        <tbody>${rows.join('')}</tbody>
      </table>
    `;
    return;
  }

  const votes = Object.values(rec.votes).filter((v) => v.choice);
  const winsBySkill = {};
  for (const v of votes) {
    if (v.choice === 'A' || v.choice === 'B') {
      winsBySkill[v.winnerSkill] = (winsBySkill[v.winnerSkill] || 0) + 1;
    }
  }

  els.revealTitle.textContent = `Этап 2: Итоги баттла «${pack.title || pack.id}»`;
  els.revealSubtitle.textContent = 'Результаты сохранены в arena/data/battle-results.json.';

  const scoreCards = Object.entries(winsBySkill)
    .map(([skill, count]) => `<div class="stat-card"><div class="stat-label">${escapeHtml(skill)}</div><div class="stat-val">${count} побед</div></div>`)
    .join('');

  els.revealStats.innerHTML = `
    <div class="stat-card"><div class="stat-label">Оценено матчей</div><div class="stat-val">${votes.length} / ${pack.matches.length}</div></div>
    ${scoreCards}
  `;

  const rows = pack.matches.map((m, idx) => {
    const v = rec.votes[m.id];
    let verdictHtml = '<span style="color:#6d7480">Не пройдено</span>';
    if (v?.choice === 'SLOP') verdictHtml = '<span class="badge-slop">ОБА СЛОП</span>';
    else if (v?.choice === 'TIE') verdictHtml = '<span class="badge-tie">НИЧЬЯ</span>';
    else if (v?.choice) verdictHtml = `<span class="badge-win">${escapeHtml(v.winnerSkill)}</span> vs ${escapeHtml(v.loserSkill)}`;
    const tags = (v?.tags || []).map((id) => DIAGNOSTIC_TAGS.find((t) => t.id === id)?.label || id).join(', ');
    return `
      <tr>
        <td style="font-family:var(--mono)">${String(idx + 1).padStart(2, '0')}</td>
        <td><strong>${escapeHtml(m.archetype || m.id)}</strong><br><span style="color:var(--text-dim)">${escapeHtml(m.promptSummary || '')}</span></td>
        <td>${verdictHtml}</td>
        <td style="color:var(--text-dim)">${escapeHtml(tags || '—')}</td>
        <td>${escapeHtml(v?.note || '—')}</td>
      </tr>
    `;
  }).join('');

  els.revealTableWrap.innerHTML = `
    <table class="reveal-table">
      <thead><tr><th>#</th><th>Матч</th><th>Победившая версия / стиль</th><th>Теги</th><th>Заметка</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isTypingInField(event) {
  const path = event.composedPath ? event.composedPath() : [event.target];
  return path.some((el) => {
    if (!el || !el.tagName) return false;
    const tag = el.tagName.toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  });
}

function bindEvents() {
  els.modeTabs.forEach((tab) => {
    tab.addEventListener('click', async () => {
      sfx.tick(720, 0.02, 0.03);
      state.stage = tab.dataset.stage;
      els.modeTabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      els.revealScreen.classList.add('hidden');
      if (state.stage === 'battles') {
        await refreshBattlePacks();
      }
      renderCurrentItem();
    });
  });

  els.btnBackToCal.addEventListener('click', () => {
    els.modeTabs[0].click();
  });

  els.viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sfx.tick(880, 0.018, 0.03);
      state.viewMode = btn.dataset.view;
      applyViewMode();
    });
  });

  els.btnPrev.addEventListener('click', () => {
    sfx.tick(640, 0.02, 0.03);
    goDelta(-1);
  });

  els.btnNext.addEventListener('click', () => {
    sfx.tick(780, 0.02, 0.03);
    goDelta(1);
  });

  els.btnSfx.addEventListener('click', () => {
    sfx.enabled = !sfx.enabled;
    els.btnSfx.textContent = sfx.enabled ? 'SFX: ON' : 'SFX: OFF';
    els.btnSfx.classList.toggle('active', sfx.enabled);
    if (sfx.enabled) sfx.tick(980, 0.025, 0.04);
  });

  els.btnReveal.addEventListener('click', () => {
    sfx.snap(520);
    openRevealScreen();
  });

  els.btnCloseReveal.addEventListener('click', () => {
    els.revealScreen.classList.add('hidden');
  });

  els.btnResetSession.addEventListener('click', async () => {
    if (state.stage === 'battles') {
      const pack = getActiveBattlePack();
      if (!pack) return;
      if (!confirm(`Сбросить слепую сессию для «${pack.title || pack.id}»? Текущие голоса уйдут в архив в arena/data/.`)) return;
      await fetch('/api/battles/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ packId: pack.id }),
      });
      delete state.battleResults[pack.id];
      state.battleIndex = 0;
      state.gauntletRound = 0;
      ensureBattleResultRecord(pack);
      await persistBattlePack(pack.id, true);
      els.revealScreen.classList.add('hidden');
      renderCurrentItem();
      return;
    }

    if (!confirm('Начать новую чистую слепую сессию калибровки? Текущая уйдёт в архив в arena/data/.')) return;
    await fetch('/api/calibration/reset', { method: 'POST' });
    state.calibration = createFreshCalibrationSession();
    state.currentIndex = 0;
    await persistCalibration(true);
    els.revealScreen.classList.add('hidden');
    renderCurrentItem();
  });

  els.verdictBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      recordVote(btn.dataset.verdict);
    });
  });

  els.duelNote.addEventListener('input', updateNoteFromInput);
  els.duelNote.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      els.duelNote.blur();
      goNextUnvotedOrFinish();
    } else if (e.key === 'Escape') {
      els.duelNote.blur();
    }
  });

  els.btnSaveNext.addEventListener('click', () => {
    sfx.tick(900, 0.02, 0.03);
    goNextUnvotedOrFinish();
  });

  els.battlePackSelect.addEventListener('change', () => {
    state.activePackId = els.battlePackSelect.value;
    state.battleIndex = 0;
    state.gauntletRound = 0;
    renderCurrentItem();
  });

  // Curtain drag
  let dragging = false;
  const updateFromClientX = (clientX) => {
    const rect = els.panesWrap.getBoundingClientRect();
    const innerLeft = rect.left + 10;
    const innerWidth = Math.max(1, rect.width - 20);
    const pct = ((clientX - innerLeft) / innerWidth) * 100;
    setCurtainPosition(pct);
  };

  els.curtainHandle.addEventListener('pointerdown', (e) => {
    dragging = true;
    els.curtainHandle.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });

  window.addEventListener('pointerup', () => {
    dragging = false;
  });

  // Global keyboard controls (safe for typing & live duel WASD/Arrows)
  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (isTypingInField(e)) return;
    if (!els.revealScreen.classList.contains('hidden')) {
      if (e.key === 'Escape') els.revealScreen.classList.add('hidden');
      return;
    }

    if (e.key === '1') {
      e.preventDefault();
      recordVote('A');
    } else if (e.key === '2') {
      e.preventDefault();
      recordVote('B');
    } else if (e.key === '3') {
      e.preventDefault();
      recordVote('TIE');
    } else if (e.key === '0') {
      e.preventDefault();
      recordVote('SLOP');
    } else if (e.key === '[') {
      e.preventDefault();
      goDelta(-1);
    } else if (e.key === ']') {
      e.preventDefault();
      goDelta(1);
    } else if (e.key === ' ') {
      e.preventDefault();
      if (state.viewMode !== 'toggle') {
        state.viewMode = 'toggle';
        state.toggleSide = 'A';
      } else {
        state.toggleSide = state.toggleSide === 'A' ? 'B' : 'A';
      }
      sfx.tick(state.toggleSide === 'A' ? 780 : 940, 0.018, 0.03);
      applyViewMode();
    } else if (e.key.toLowerCase() === 'v') {
      e.preventDefault();
      const order = ['split', 'toggle', 'curtain'];
      state.viewMode = order[(order.indexOf(state.viewMode) + 1) % order.length];
      sfx.tick(840, 0.018, 0.03);
      applyViewMode();
    } else if (e.key.toLowerCase() === 'n') {
      e.preventDefault();
      els.duelNote.focus();
    } else if (e.key.toLowerCase() === 'm') {
      e.preventDefault();
      els.btnSfx.click();
    } else if (e.key === 'Enter' && e.target === document.body) {
      e.preventDefault();
      goNextUnvotedOrFinish();
    }
  });
}

async function refreshBattlePacks() {
  try {
    const res = await fetch('/api/battles');
    const data = await res.json();
    state.battlePacks = data.packs || [];
    state.battleResults = data.results || {};
    if (state.battlePacks.length) {
      if (!state.activePackId || !state.battlePacks.some((p) => p.id === state.activePackId)) {
        state.activePackId = state.battlePacks[0].id;
      }
      els.battlePackSelect.innerHTML = state.battlePacks
        .map((p) => `<option value="${escapeHtml(p.id)}" ${p.id === state.activePackId ? 'selected' : ''}>${escapeHtml(p.title || p.id)} (${p.matches.length})</option>`)
        .join('');
    }
  } catch {
    state.battlePacks = [];
  }
}

async function init() {
  renderTagsBar();
  bindEvents();

  // Load calibration state from local server
  try {
    const res = await fetch('/api/calibration/state');
    const data = await res.json();
    if (data.exists && data.state?.assignments) {
      state.calibration = data.state;
      // Ensure any newly added duel has an assignment
      for (const duel of DUELS) {
        if (!state.calibration.assignments[duel.id]) {
          state.calibration.assignments[duel.id] = randCoinFlip()
            ? { A: 'right', B: 'left' }
            : { A: 'left', B: 'right' };
        }
      }
      // Jump to first unvoted duel
      const firstUnvoted = DUELS.findIndex((d) => !state.calibration.votes?.[d.id]?.choice);
      state.currentIndex = firstUnvoted >= 0 ? firstUnvoted : 0;
    } else {
      state.calibration = createFreshCalibrationSession();
      await persistCalibration(true);
    }
  } catch {
    state.calibration = createFreshCalibrationSession();
  }

  // Load Stage 2 battle packs
  await refreshBattlePacks();

  renderCurrentItem();
}

init();
