#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';

const TARGET = process.argv[2];
if (!TARGET) {
  console.error('Usage: node audit-web-ui.mjs <file-or-directory>');
  process.exit(2);
}

const ALLOWED_EXTS = new Set(['.html', '.htm', '.css', '.js', '.mjs', '.ts', '.jsx', '.tsx', '.vue', '.svelte']);

async function collectFiles(entry) {
  const st = await fs.stat(entry);
  if (st.isFile()) return [entry];
  const out = [];
  const entries = await fs.readdir(entry, { withFileTypes: true });
  for (const e of entries) {
    if (['node_modules', '.git', 'dist', 'build', '.next'].includes(e.name)) continue;
    const full = path.join(entry, e.name);
    if (e.isDirectory()) out.push(...(await collectFiles(full)));
    else if (ALLOWED_EXTS.has(path.extname(e.name).toLowerCase())) out.push(full);
  }
  return out;
}

const RULES = [
  {
    id: 'no-backdrop-blur',
    severity: 'ERROR',
    regex: /backdrop-filter\s*:\s*[^;]*blur\s*\(/gi,
    message: 'Glassmorphism blur detected (strict 0px backdrop-filter blur policy).',
  },
  {
    id: 'no-saas-default-fonts',
    severity: 'ERROR',
    regex: /font-family\s*:[^;]*(?:\bInter\b|\bRoboto\b|\bPoppins\b)/gi,
    message: 'Default SaaS font family (Inter/Roboto/Poppins) detected. Pick a world-native typeface.',
  },
  {
    id: 'no-cyber-neon-gradient',
    severity: 'ERROR',
    regex: /linear-gradient\([^)]*(?:#(?:a855f7|9333ea|ec4899|06b6d4|22d3ee|38d6f5|00f0ff|ff00ff)|cyan|magenta)[^)]*\)/gi,
    message: 'Cyber-neon gradient detected.',
  },
  {
    id: 'no-middle-dot-slop',
    severity: 'ERROR',
    regex: /(?:>|['"`])[^<>{}\n"'`]{1,60}\s·\s[^<>{}\n"'`]{1,60}(?:<|['"`])/g,
    message: 'Middle-dot (" · ") metadata concatenation in UI copy. Separate spatially or trim.',
  },
  {
    id: 'no-double-slash-slop',
    severity: 'ERROR',
    regex: />[^<>{}\n]{0,40}\s\/\/\s[^<>{}\n]{1,40}</g,
    message: 'Decorative double-slash (" // ") AI kicker detected in visible UI copy.',
  },
  {
    id: 'no-cliche-ai-kicker',
    severity: 'WARN',
    regex: />[^<>{}\n]*(?:SECTOR\s*0\d|BUILD\s*0\.\d|SYSTEM\s+(?:ONLINE|READY)|OPERATIONAL\s+STATUS|STATUS\s*:\s*ONLINE|SERVER\s+ONLINE)[^<>{}\n]*</gi,
    message: 'Cliché AI sci-fi/status filler chrome detected. Remove unsolicited decorative telemetry.',
  },
  {
    id: 'no-raw-synth-oscillator',
    severity: 'WARN',
    regex: /createOscillator\s*\(\s*\)/g,
    message: 'Raw WebAudio oscillator detected. Avoid cheap synthetic UI beeps unless engineered with filtered foley audio.',
  },
  {
    id: 'no-emoji-icons',
    severity: 'ERROR',
    regex: /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}]/gu,
    message: 'Raw emoji used in UI. Replace with custom SVG/canvas/atlas iconography.',
  },
  {
    id: 'no-pill-buttons',
    severity: 'WARN',
    regex: /border-radius\s*:\s*(?:999px|9999px|50rem)/gi,
    message: 'Pill border-radius (999px) detected — verify this is not a SaaS button/badge cliché.',
  },
  {
    id: 'no-heavy-neon-glow',
    severity: 'WARN',
    regex: /(?:box-shadow|text-shadow)\s*:[^;]*0\s+0\s+(?:1[2-9]|[2-9]\d)px\s+rgba?\(/gi,
    message: 'Large glowing halo shadow detected. Avoid neon bloom on UI elements.',
  },
  {
    id: 'no-mushy-web-shadow',
    severity: 'WARN',
    regex: /box-shadow\s*:\s*[^;]*0\s+(?:1[6-9]|[2-9]\d)px\s+(?:2[8-9]|[3-9]\d)px\s+rgba?\(/gi,
    message: 'Large diffuse web-app drop shadow detected. Use world-native framing instead of soft modal shadows.',
  },
  {
    id: 'no-sluggish-spring-bounce',
    severity: 'WARN',
    regex: /cubic-bezier\([^)]*,\s*1\.[3-9]\d*,/gi,
    message: 'Exaggerated spring overshoot curve detected; default game feel prefers crisp mechanical ease-out.',
  },
  {
    id: 'no-ecommerce-promo-pill',
    severity: 'ERROR',
    regex: /(?:>|['"`])\s*(?:(?:\d{1,2}|\$\{[^}]+\})\s*%\s*OFF|SALE|HOT\s+DEAL|BESTSELLER)\s*(?:<|['"`])|discount-(?:chip|pill|badge)/gi,
    message: 'E-commerce promo badge ("20% OFF" / discount-chip / "SALE") detected in game UI. Express merchant discounts via struck-through base price -> reduced price.',
  },
  {
    id: 'no-rubber-stamp-badge',
    severity: 'WARN',
    regex: /(?:claimed-(?:stamp|seal|badge)|stamp-?badge|wax-?stamp|recipe-?stamp|@keyframes\s+\w*stamp\w*)/gi,
    message: 'Rubber-stamp badge or stamp-slam animation detected. Express claimed/recipe states organically through surface craft instead of sticker stamps.',
  },
];

function getLineNumber(content, index) {
  return content.slice(0, index).split('\n').length;
}

async function main() {
  const files = await collectFiles(path.resolve(TARGET));
  if (!files.length) {
    console.log('No supported web UI files found.');
    process.exit(0);
  }

  let errorCount = 0;
  let warnCount = 0;

  for (const file of files) {
    const content = await fs.readFile(file, 'utf-8');
    const rel = path.relative(process.cwd(), file);
    const findings = [];

    for (const rule of RULES) {
      rule.regex.lastIndex = 0;
      let m;
      while ((m = rule.regex.exec(content)) !== null) {
        findings.push({
          line: getLineNumber(content, m.index),
          severity: rule.severity,
          id: rule.id,
          message: rule.message,
          snippet: m[0].replace(/\s+/g, ' ').slice(0, 72),
        });
      }
    }

    const ext = path.extname(file).toLowerCase();
    if (ext === '.html' || ext === '.css') {
      if (/<button|cursor\s*:\s*pointer/i.test(content)) {
        if (!/:focus(?:-visible)?\b/i.test(content)) {
          findings.push({
            line: 1,
            severity: 'WARN',
            id: 'missing-focus-style',
            message: 'Interactive elements detected without explicit :focus / :focus-visible rules (keyboard/gamepad parity).',
            snippet: 'missing :focus-visible',
          });
        }
        if (!/:active\b/i.test(content)) {
          findings.push({
            line: 1,
            severity: 'WARN',
            id: 'missing-active-tactility',
            message: 'Interactive controls detected without :active press feedback (tactile detent required).',
            snippet: 'missing :active',
          });
        }
      }

      // Static accent stripe spam
      const stripeMatches = [
        ...content.matchAll(/(?:border-(?:left|top)\s*:\s*[2-6]px\s+solid\s+(?!transparent)[^;]+;|inset\s+[2-6]px\s+0\s+0\s+[^,;]+)/gi),
      ];
      if (stripeMatches.length > 3) {
        findings.push({
          line: getLineNumber(content, stripeMatches[0].index),
          severity: 'WARN',
          id: 'excessive-accent-stripes',
          message: `${stripeMatches.length} accent stripe borders/shadows detected. Avoid dark-box-with-stripe AI clichés on panels/tooltips/idle rows.`,
          snippet: stripeMatches[0][0].slice(0, 64),
        });
      }

      // Monoculture 4 detector: Beige-Terracotta Neobrutalist Gumroad box spam
      const hasBeige = /#f[2-7]e[5-f][c-e][0-9a-f]/i.test(content);
      const hasTerracotta = /#[cd][0-9a-f][3-5][0-9a-f][1-3][0-9a-f]/i.test(content);
      const hardBoxShadows = [...content.matchAll(/(?:box-shadow|--shadow[^:]*)\s*:[^;]*\b[3-8]px\s+[3-8]px\s+0(?:px)?\b/gi)];
      if (hasBeige && hasTerracotta) {
        findings.push({
          line: 1,
          severity: 'WARN',
          id: 'beige-terracotta-monoculture',
          message: 'Beige (#F4ECE0-family) + Terracotta (#D63614-family) AI monoculture palette detected. Invent a fresh world-specific palette.',
          snippet: 'beige + terracotta monoculture',
        });
      }
      if (hardBoxShadows.length > 6) {
        findings.push({
          line: getLineNumber(content, hardBoxShadows[0].index),
          severity: 'WARN',
          id: 'neobrutalist-box-spam',
          message: `${hardBoxShadows.length} hard offset 0-blur box-shadows detected. Avoid stamping identical neobrutalist comic boxes onto every element.`,
          snippet: hardBoxShadows[0][0].slice(0, 64),
        });
      }

      // Monoculture 5 detector: Light-mode SaaS / Wellness-app pure white rounded cards
      const pureWhiteCardBg = [...content.matchAll(/background(?:-color)?\s*:\s*(?:#fff(?:fff)?\b|linear-gradient\([^)]*#fff(?:fff)?)/gi)];
      const softRoundedCards = [...content.matchAll(/border-radius\s*:\s*(?:[6-9]|1[0-4])px/gi)];
      if (pureWhiteCardBg.length >= 4 && softRoundedCards.length >= 6) {
        findings.push({
          line: getLineNumber(content, pureWhiteCardBg[0].index),
          severity: 'WARN',
          id: 'light-mode-saas-cards',
          message: `${pureWhiteCardBg.length} pure-white surfaces + ${softRoundedCards.length} rounded (6-14px) web cards detected. Avoid Notion/wellness-app SaaS card styling in light-mode games.`,
          snippet: pureWhiteCardBg[0][0].slice(0, 64),
        });
      }

      // Monoculture 6 detector: Generic "Stylized Indie" diagonal-slash / skewed-panel cliché
      const skewTransforms = [...content.matchAll(/\bskew[XY]?\s*\([^)]+\)/gi)];
      const polygonClips = [...content.matchAll(/clip-path\s*:\s*polygon\s*\([^)]+\)/gi)];
      if (skewTransforms.length >= 3 && polygonClips.length >= 3) {
        findings.push({
          line: getLineNumber(content, skewTransforms[0].index),
          severity: 'WARN',
          id: 'diagonal-slash-indie-cliche',
          message: `${skewTransforms.length} skew transforms + ${polygonClips.length} polygon clip-paths detected. Avoid reflexively defaulting to generic diagonal-slash "Indie" clichés unless explicitly approved for this game.`,
          snippet: skewTransforms[0][0].slice(0, 64),
        });
      }

      // Font-family fragmentation (> 2 distinct loaded webfont families)
      const gfFamilies = [...content.matchAll(/family=([A-Za-z0-9+]+)/g)].map((m) => m[1]);
      const uniqueGf = new Set(gfFamilies);
      if (uniqueGf.size > 2) {
        findings.push({
          line: 1,
          severity: 'WARN',
          id: 'font-family-fragmentation',
          message: `${uniqueGf.size} distinct webfont families loaded (${[...uniqueGf].join(', ')}). Enforce strict typographic unity (max 2 closely related faces).`,
          snippet: [...uniqueGf].join(', '),
        });
      }
    }

    for (const f of findings) {
      if (f.severity === 'ERROR') errorCount++;
      else warnCount++;
      console.log(`[${f.severity}] ${rel}:${f.line} (${f.id}) ${f.message}\n    -> ${f.snippet}`);
    }
  }

  console.log(`\nAudit complete: ${files.length} file(s), ${errorCount} error(s), ${warnCount} warning(s).`);
  if (errorCount > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
