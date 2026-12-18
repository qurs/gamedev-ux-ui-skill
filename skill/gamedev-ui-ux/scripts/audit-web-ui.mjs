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

// Strictly style-agnostic anti-slop & craft hygiene rules.
// ZERO visual styles (blur, neon/cyan/magenta, glow, shadows, diagonal cuts, corners, springs) are banned here.
const RULES = [
  {
    id: 'no-saas-default-fonts',
    severity: 'ERROR',
    regex:
      /(?:font-family|--[a-z0-9_-]*font[a-z0-9_-]*)\s*:[^;]*(?:\bInter\b|\bRoboto\b|\bPoppins\b)|family=(?:Inter|Roboto|Poppins)(?=$|[:&"'|\s])/gi,
    message: 'Default SaaS font family (Inter/Roboto/Poppins) detected. Pick an authored game-native typeface.',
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
    regex:
      />[^<>{}\n]*(?:SECTOR\s*0\d|BUILD\s*0\.\d|SYSTEM\s+(?:ONLINE|READY)|OPERATIONAL\s+STATUS|STATUS\s*:\s*ONLINE|SERVER\s+ONLINE)[^<>{}\n]*</gi,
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
    id: 'no-ecommerce-promo-pill',
    severity: 'ERROR',
    regex:
      /(?:>|['"`])\s*(?:(?:\d{1,2}|\$\{[^}]+\})\s*%\s*OFF|SALE|HOT\s+DEAL|BESTSELLER)\s*(?:<|['"`])|discount-(?:chip|pill|badge)/gi,
    message:
      'E-commerce promo badge ("20% OFF" / discount-chip / "SALE") detected in game UI. Express merchant discounts via struck-through base price -> reduced price.',
  },
  {
    id: 'no-rubber-stamp-badge',
    severity: 'WARN',
    regex: /(?:claimed-(?:stamp|seal|badge)|stamp-?badge|wax-?stamp|recipe-?stamp|@keyframes\s+\w*stamp\w*)/gi,
    message:
      'Rubber-stamp badge or stamp-slam animation detected. Express claimed/recipe states organically through surface craft instead of sticker stamps.',
  },
];

function getLineNumber(content, index) {
  return content.slice(0, index).split('\n').length;
}

function extractGoogleFontFamilies(content) {
  const families = new Set();
  const linkMatches = content.matchAll(/fonts\.googleapis\.com\/css2?\?([^"'<>)\s]+)/gi);
  for (const lm of linkMatches) {
    const query = lm[1].replace(/&amp;/gi, '&');
    for (const fm of query.matchAll(/(?:^|&)family=([^&]+)/gi)) {
      // Support both CSS2 (multiple family= params) and CSS1 (pipe-separated families)
      const parts = fm[1].split('|');
      for (const part of parts) {
        const name = part.split(':')[0].trim();
        if (name) families.add(name);
      }
    }
  }
  return [...families];
}

function extractLocalStylesheetHrefs(htmlContent) {
  const hrefs = [];
  for (const m of htmlContent.matchAll(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi)) {
    const hrefMatch = m[0].match(/href=["']([^"']+)["']/i);
    if (!hrefMatch) continue;
    const href = hrefMatch[1].trim();
    if (!href || /^(?:https?:)?\/\//i.test(href) || href.startsWith('data:')) continue;
    hrefs.push(href.split(/[?#]/)[0]);
  }
  return hrefs;
}

async function resolveLinkedCss(htmlFile, htmlContent, cssCache) {
  const hrefs = extractLocalStylesheetHrefs(htmlContent);
  let combined = '';
  for (const href of hrefs) {
    const resolved = path.resolve(path.dirname(htmlFile), href);
    if (cssCache.has(resolved)) {
      combined += '\n' + cssCache.get(resolved);
      continue;
    }
    try {
      const css = await fs.readFile(resolved, 'utf-8');
      cssCache.set(resolved, css);
      combined += '\n' + css;
    } catch {
      // ignore unresolvable stylesheet paths
    }
  }
  return { hasLocalLinks: hrefs.length > 0, combinedCss: combined };
}

async function main() {
  const resolvedTarget = path.resolve(TARGET);
  const files = await collectFiles(resolvedTarget);
  if (!files.length) {
    console.log('No supported web UI files found.');
    process.exit(0);
  }

  const loaded = await Promise.all(
    files.map(async (file) => ({
      file,
      ext: path.extname(file).toLowerCase(),
      content: await fs.readFile(file, 'utf-8'),
    }))
  );

  const cssCache = new Map();
  let projectCssCombined = '';
  for (const item of loaded) {
    if (item.ext === '.css') {
      cssCache.set(item.file, item.content);
      projectCssCombined += '\n' + item.content;
    }
  }

  let errorCount = 0;
  let warnCount = 0;

  for (const item of loaded) {
    const { file, ext, content } = item;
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

    if (ext === '.html' || ext === '.htm' || ext === '.css' || ext === '.vue' || ext === '.svelte') {
      const isHtml = ext === '.html' || ext === '.htm';
      const hasInteractive = /<button\b|role\s*=\s*["']button["']|cursor\s*:\s*pointer/i.test(content);

      if (hasInteractive) {
        let styleScope = content;
        if (isHtml) {
          const hasInlineStyle = /<style\b/i.test(content);
          const { hasLocalLinks, combinedCss } = await resolveLinkedCss(file, content, cssCache);
          if (hasLocalLinks && combinedCss) {
            styleScope = content + '\n' + combinedCss;
          } else if (!hasInlineStyle && projectCssCombined) {
            styleScope = content + '\n' + projectCssCombined;
          }
        }

        if (!/:focus(?:-visible)?\b/i.test(styleScope)) {
          findings.push({
            line: 1,
            severity: 'WARN',
            id: 'missing-focus-style',
            message: 'Interactive elements detected without explicit :focus / :focus-visible rules (keyboard/gamepad parity).',
            snippet: 'missing :focus-visible',
          });
        }
        if (!/:active\b/i.test(styleScope)) {
          findings.push({
            line: 1,
            severity: 'WARN',
            id: 'missing-active-tactility',
            message: 'Interactive controls detected without :active press feedback (tactile detent required).',
            snippet: 'missing :active',
          });
        }
      }

      // Font-family fragmentation (> 3 distinct loaded webfont families in a single file)
      const uniqueGf = extractGoogleFontFamilies(content);
      if (uniqueGf.length > 3) {
        findings.push({
          line: 1,
          severity: 'WARN',
          id: 'font-family-fragmentation',
          message: `${uniqueGf.length} distinct webfont families loaded (${uniqueGf.join(', ')}). Enforce intentional typographic unity (typically 1–3 families).`,
          snippet: uniqueGf.join(', '),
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
