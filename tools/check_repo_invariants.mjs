#!/usr/bin/env node
/**
 * PersonalWebsite — Repository Invariants & AI-Docs Anti-Poisoning Gate
 * Zero-dependency Node 22 ESM script. Read-only, deterministic, fast.
 *
 * Usage:
 *   node tools/check_repo_invariants.mjs [--strict] [--root <dir>] [--json]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const LIMITS = {
  'AGENTS.md': 8192,
  'HANDOFF.md': 12288,
  maxLineChars: 240,
  maxReportDocs: 2,
};

const ACTIVE_MD_WHITELIST = new Set([
  'AGENTS.md',
  'HANDOFF.md',
  'README.md',
]);

const ALLOWED_DISCIPLINES = new Set(['narrative', 'computational', 'hardware', 'software']);
const FROZEN_INTRO_FILES = [
  'src/components/Intro.astro',
  'src/scripts/lake.ts',
  'src/scripts/intro.ts',
];

const SECRET_OR_LOCAL_PATTERNS = [
  { id: 'LOCAL_WIN_PATH', re: /(?:^|[\s(`'"<\[=])([A-Za-z]:\\[^\s`'")<>]+)/g, desc: 'Windows local absolute path' },
  { id: 'LOCAL_WIN_POSIX_PATH', re: /(?:^|[\s(`'"<\[=])([A-Za-z]:\/[A-Za-z0-9_.-][^\s`'")<>]*)/g, desc: 'Windows slash local absolute path' },
  { id: 'LOCAL_UNIX_PATH', re: /(?:^|[\s(`'"<\[=])(\/(?:Users|home)\/[^\s`'")<>]+)/g, desc: 'Unix local user absolute path' },
  { id: 'ORCA_INTERNAL', re: /\.orca[\\/]+(?:studio|bots)\b/gi, desc: 'Internal studio config path' },
  { id: 'SECRET_TOKEN', re: /\b(?:gho_[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9_-]{20,})\b/g, desc: 'Hardcoded API/OAuth token' },
];

const DANGEROUS_JS_SINKS = [
  { id: 'JS_EVAL', re: /\beval\s*\(/g, desc: 'eval() call' },
  { id: 'JS_NEW_FUNCTION', re: /\bnew\s+Function\s*\(/g, desc: 'new Function() call' },
  { id: 'JS_DOC_WRITE', re: /\bdocument\.write\s*\(/g, desc: 'document.write() call' },
];

function sanitizeDiagnostic(message) {
  let out = String(message);
  // Strip any query string values before pattern redaction
  out = out.replace(/\?[^\s"'`<>)]+/g, '?[redacted]');
  for (const pat of SECRET_OR_LOCAL_PATTERNS) {
    const flags = pat.re.flags.includes('g') ? pat.re.flags : `${pat.re.flags}g`;
    const re = new RegExp(pat.re.source, flags);
    out = out.replace(re, (full, ...args) => {
      // Only treat arg[0] as capture group when it is a string (offset is always a number).
      const captured = typeof args[0] === 'string' ? args[0] : null;
      return captured ? full.replace(captured, '[redacted]') : '[redacted]';
    });
  }
  return out;
}

function parseArgs(argv) {
  let strict = false;
  let json = false;
  let root = process.cwd();
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--strict') strict = true;
    else if (a === '--json') json = true;
    else if (a === '--root' && argv[i + 1]) root = path.resolve(argv[++i]);
  }
  return { strict, json, root };
}

function toPosix(p) {
  return p.split(path.sep).join('/');
}

/**
 * Remove CommonMark fenced code blocks (0-3 leading spaces only; 4+ spaces is NOT a fence).
 */
function stripFencedBlocks(content) {
  const lines = content.split(/\r?\n/);
  let inFence = false;
  let fenceChar = '';
  let fenceLen = 0;
  return lines.map((line) => {
    if (!inFence) {
      const open = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
      if (open) {
        const ch = open[1][0];
        const info = open[2];
        if (ch === '`' && info.includes('`')) return line;
        inFence = true;
        fenceChar = ch;
        fenceLen = open[1].length;
        return '';
      }
      return line;
    }
    const closeRe = new RegExp(`^ {0,3}${fenceChar}{${fenceLen},}[ \\t]*$`);
    if (closeRe.test(line)) {
      inFence = false;
      fenceChar = '';
      fenceLen = 0;
    }
    return '';
  }).join('\n');
}

function walkFiles(dir, root, ignoreDirs = new Set(['.git', 'node_modules', 'dist', '.astro'])) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignoreDirs.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      out.push(...walkFiles(full, root, ignoreDirs));
    } else {
      out.push(toPosix(path.relative(root, full)));
    }
  }
  return out;
}

/** Parse top-level YAML frontmatter keys, supporting unquoted and single/double-quoted keys. */
function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const raw = m[1];
  const map = {};
  for (const line of raw.split(/\r?\n/)) {
    const kv = line.match(/^["']?([a-zA-Z0-9_-]+)["']?\s*:\s*(.*)$/);
    if (kv) map[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, '');
  }
  return { raw, map };
}

function isCommitShaInGit(root, sha) {
  try {
    execFileSync('git', ['cat-file', '-e', `${sha}^{commit}`], {
      cwd: root,
      stdio: 'ignore',
    });
    return true;
  } catch {
    return false;
  }
}

/** Extract relative link targets from inline MD (incl. <angle brackets with spaces>), reference defs, and HTML. */
function extractDocLinks(cleanText) {
  const targets = [];
  const inlineAngleRe = /!?\[[^\]]*\]\(\s*<([^>\r\n]+)>(?:\s+["'][^"']*["'])?\s*\)/g;
  const inlinePlainRe = /!?\[[^\]]*\]\(\s*([^)\s<][^)\s]*)(?:\s+["'][^"']*["'])?\s*\)/g;
  const refAngleRe = /^ {0,3}\[[^\]]+\]:\s*<([^>\r\n]+)>/gm;
  const refPlainRe = /^ {0,3}\[[^\]]+\]:\s*([^\s<][^\s]*)/gm;
  const htmlRe = /<(?:a|img|link|script)\b[^>]*\b(?:href|src)\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>"']+))/gi;

  let m;
  while ((m = inlineAngleRe.exec(cleanText)) !== null) targets.push(m[1].trim());
  while ((m = inlinePlainRe.exec(cleanText)) !== null) targets.push(m[1].trim());
  while ((m = refAngleRe.exec(cleanText)) !== null) targets.push(m[1].trim());
  while ((m = refPlainRe.exec(cleanText)) !== null) targets.push(m[1].trim());
  while ((m = htmlRe.exec(cleanText)) !== null) targets.push((m[1] || m[2] || m[3]).trim());
  return targets;
}

/** Extract candidate commit SHAs (backticked 7-40 hex or bare hex in commit context, including pure a-f like deadbeef). */
function extractCandidateShas(cleanText) {
  const candidates = new Set();
  const isPureDigits = (s) => /^[0-9]+$/.test(s);
  const isHexWordBacktick = (s) => !isPureDigits(s) && (/[0-9]/.test(s) || /^deadbeef/i.test(s) || s.length === 40);

  const backtickRe = /`([0-9a-fA-F]{7,40})`/g;
  let m;
  while ((m = backtickRe.exec(cleanText)) !== null) {
    if (isHexWordBacktick(m[1])) candidates.add(m[1]);
  }

  const bareRe = /(?:commit|sha|基线|提交|回退|revert|HEAD|@)\s*[:：=]?\s*\b([0-9a-fA-F]{7,40})\b/gi;
  while ((m = bareRe.exec(cleanText)) !== null) {
    if (!isPureDigits(m[1])) candidates.add(m[1]);
  }
  return [...candidates];
}

function stripYamlComments(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*#.*$/, '').replace(/\s+#.*$/, ''))
    .join('\n');
}

function isFalseCondition(block) {
  return /\bif\s*:\s*(?:\$\{\{\s*)?false(?:\s*\}\})?(?:\s|$)/i.test(block);
}

function checkCiWorkflow(ciRaw, ciRel, fail) {
  const active = stripYamlComments(ciRaw);
  // Reject job-level if: false on build job
  const buildJobMatch = active.match(/^  build:\s*\n([\s\S]*?)(?=^\S|^  [a-zA-Z0-9_-]+:\s*$|\Z)/m);
  const buildBlock = buildJobMatch ? buildJobMatch[1] : active;
  const beforeSteps = buildBlock.split(/^\s*steps\s*:/m)[0] || '';
  if (isFalseCondition(beforeSteps)) {
    fail('CI_DISABLED_STEP', ciRel, 'CI build job is disabled via if: false.');
  }

  // Split steps under build block
  const stepsPart = buildBlock.includes('steps:') ? buildBlock.split(/^\s*steps\s*:/m).slice(1).join('\n') : active;
  const stepBlocks = stepsPart.split(/^\s*-\s+/m).filter((s) => s.trim().length > 0);

  const hasActiveCheckoutFullHistory = stepBlocks.some(
    (blk) => !isFalseCondition(blk) && /actions\/checkout/.test(blk) && /fetch-depth:\s*0\b/.test(blk)
  );
  if (!hasActiveCheckoutFullHistory) {
    fail('CI_MISSING_FULL_HISTORY', ciRel, 'CI checkout step must be active and set fetch-depth: 0.');
  }

  const hasActiveVerify = stepBlocks.some((blk) => !isFalseCondition(blk) && /\bnpm\s+run\s+verify\b/.test(blk));
  const hasActiveGate =
    hasActiveVerify ||
    stepBlocks.some((blk) => !isFalseCondition(blk) && (/\bnpm\s+run\s+check:invariants\b/.test(blk) || /check_repo_invariants\.mjs/.test(blk)));
  const hasActiveTests =
    hasActiveVerify ||
    stepBlocks.some((blk) => !isFalseCondition(blk) && (/\bnpm\s+run\s+test:invariants\b/.test(blk) || /check_repo_invariants\.test\.mjs/.test(blk)));

  if (!hasActiveGate) {
    fail('CI_MISSING_INVARIANTS_GATE', ciRel, 'CI must contain an enabled step running npm run check:invariants (or npm run verify).');
  }
  if (!hasActiveTests) {
    fail('CI_MISSING_MUTATION_TESTS', ciRel, 'CI must contain an enabled step running npm run test:invariants (or npm run verify).');
  }
}

export function runInvariantsCheck({ root, strict = false }) {
  const errors = [];
  const warnings = [];
  const metrics = {
    entries: {},
    activeMdCount: 0,
    worksEnCount: 0,
    worksZhCount: 0,
    checkedShas: [],
  };

  const fail = (code, file, message) => errors.push({ code, file: sanitizeDiagnostic(file), message: sanitizeDiagnostic(message) });
  const warn = (code, file, message) => {
    const item = { code, file: sanitizeDiagnostic(file), message: sanitizeDiagnostic(message) };
    if (strict) errors.push(item);
    else warnings.push(item);
  };

  const allFiles = walkFiles(root, root);

  // 1. Entry existence, byte caps, max line length, and mandatory declarations
  for (const entry of ['AGENTS.md', 'HANDOFF.md']) {
    const abs = path.join(root, entry);
    if (!fs.existsSync(abs)) {
      fail('MISSING_ENTRY', entry, `Required root entry ${entry} is missing.`);
      continue;
    }
    const buf = fs.readFileSync(abs);
    const bytes = buf.byteLength;
    const text = buf.toString('utf8');
    const lines = text.split(/\r?\n/);
    let maxLineLen = 0;
    let maxLineNo = 0;
    lines.forEach((line, idx) => {
      const len = [...line].length;
      if (len > maxLineLen) {
        maxLineLen = len;
        maxLineNo = idx + 1;
      }
    });
    metrics.entries[entry] = { bytes, limit: LIMITS[entry], lines: lines.length, maxLineLen };

    if (bytes > LIMITS[entry]) {
      fail('ENTRY_BYTES_EXCEEDED', entry, `${entry} is ${bytes} B, exceeding hard cap ${LIMITS[entry]} B.`);
    }
    if (maxLineLen > LIMITS.maxLineChars) {
      fail(
        'ENTRY_LINE_TOO_LONG',
        `${entry}:${maxLineNo}`,
        `Line ${maxLineNo} has ${maxLineLen} chars, exceeding hard cap ${LIMITS.maxLineChars}.`
      );
    }
  }

  if (fs.existsSync(path.join(root, 'CLAUDE.md'))) {
    fail('DISALLOWED_CLAUDE_MD', 'CLAUDE.md', 'CLAUDE.md is disallowed by owner directive (keep only AGENTS.md & HANDOFF.md).');
  }

  const agentsPath = path.join(root, 'AGENTS.md');
  if (fs.existsSync(agentsPath)) {
    const agentsText = fs.readFileSync(agentsPath, 'utf8');
    if (!/docs\/archive\//.test(agentsText) || !/(禁止读取|禁读|do not read)/i.test(agentsText)) {
      fail('AGENTS_MISSING_ARCHIVE_BAN', 'AGENTS.md', 'AGENTS.md must explicitly prohibit reading docs/archive/ by default.');
    }
    if (!/check:invariants|check_repo_invariants\.mjs/.test(agentsText)) {
      fail('AGENTS_MISSING_GATE_CMD', 'AGENTS.md', 'AGENTS.md must declare the mandatory invariants gate command.');
    }
    if (!/贾维斯/.test(agentsText) || !/大白话/.test(agentsText)) {
      fail('AGENTS_MISSING_OWNER_STYLE', 'AGENTS.md', 'AGENTS.md must include the owner Jarvis plain-language communication rule.');
    }
  }

  // 2. Strict work file layout & active .md whitelist
  const validWorkRe = /^src\/content\/works\/(en|zh)\/[a-z0-9]+(?:-[a-z0-9]+)*\.md$/;
  for (const rel of allFiles) {
    if (rel.startsWith('src/content/works/') && !validWorkRe.test(rel)) {
      fail('UNWHITELISTED_WORK_FILE', rel, 'Unexpected file inside src/content/works/: only en/<slug>.md and zh/<slug>.md are allowed.');
    }
  }

  const enWorks = allFiles.filter((f) => /^src\/content\/works\/en\/[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(f)).sort();
  const zhWorks = allFiles.filter((f) => /^src\/content\/works\/zh\/[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(f)).sort();
  metrics.worksEnCount = enWorks.length;
  metrics.worksZhCount = zhWorks.length;

  const activeMdFiles = allFiles.filter((rel) => {
    if (!rel.toLowerCase().endsWith('.md')) return false;
    if (rel.startsWith('docs/archive/')) return false;
    if (validWorkRe.test(rel)) return false;
    return true;
  });
  metrics.activeMdCount = activeMdFiles.length;

  const reportDocs = [];
  for (const rel of activeMdFiles) {
    if (ACTIVE_MD_WHITELIST.has(rel)) continue;
    if (rel.startsWith('docs/reports/') && !rel.slice('docs/reports/'.length).includes('/')) {
      reportDocs.push(rel);
      continue;
    }
    fail('UNWHITELISTED_ACTIVE_MD', rel, 'Active markdown file is outside allowed whitelist (AGENTS.md, HANDOFF.md, README.md, docs/reports/*.md).');
  }
  if (reportDocs.length > LIMITS.maxReportDocs) {
    fail('TOO_MANY_REPORT_DOCS', 'docs/reports/', `Found ${reportDocs.length} report docs (max ${LIMITS.maxReportDocs}).`);
  }

  // 3. Scan active docs + works markdown for privacy/local paths, forbidden links, ghost SHAs, metric drift
  const aiDocTargets = activeMdFiles.filter((rel) => rel !== 'README.md');
  const allScannedMd = [...activeMdFiles, ...enWorks, ...zhWorks];
  const hasGitDir = fs.existsSync(path.join(root, '.git'));

  for (const rel of allScannedMd) {
    const abs = path.join(root, rel);
    const raw = fs.readFileSync(abs, 'utf8');
    const clean = stripFencedBlocks(raw);

    // 3a. Privacy & local absolute path scan (redacted in logs, never echo raw values)
    for (const pat of SECRET_OR_LOCAL_PATTERNS) {
      pat.re.lastIndex = 0;
      const m = pat.re.exec(raw);
      if (m) {
        fail(pat.id, rel, `Detected ${pat.desc} (redacted).`);
      }
    }

    // 3b. Links (inline MD incl. angle-bracket spaces, reference defs, HTML href/src)
    for (const rawTarget of extractDocLinks(clean)) {
      if (!rawTarget || /^(https?:|mailto:|tel:|#)/i.test(rawTarget)) continue;
      if (/^file:\/\//i.test(rawTarget)) {
        fail('FORBIDDEN_FILE_URI', rel, 'Active markdown contains forbidden local file:// URI.');
        continue;
      }
      const [filePart] = rawTarget.split(/[?#]/);
      if (!filePart) continue;
      if (filePart.startsWith('/')) {
        if (rel.startsWith('src/content/works/')) continue;
        fail('REPO_ROOT_ESCAPE_LINK', rel, 'Root-anchored link is not a valid relative repository path.');
        continue;
      }
      const resolved = path.resolve(path.dirname(abs), filePart);
      const relFromRoot = toPosix(path.relative(root, resolved));
      if (relFromRoot.startsWith('..') || path.isAbsolute(relFromRoot)) {
        fail('REPO_ROOT_ESCAPE_LINK', rel, 'Relative link escapes repository root.');
        continue;
      }
      if (relFromRoot === 'docs/archive' || relFromRoot.startsWith('docs/archive/')) {
        fail('ARCHIVE_LINK_FORBIDDEN', rel, `Active markdown must not link into docs/archive/ (target redacted).`);
        continue;
      }
      if (!fs.existsSync(resolved)) {
        fail('BROKEN_LINK', rel, `Broken relative link to "${filePart}" (does not exist).`);
      }
    }

    // 3c. Ghost SHA check in AI docs (outside fenced code blocks)
    if (aiDocTargets.includes(rel)) {
      const shas = extractCandidateShas(clean);
      if (shas.length > 0 && !hasGitDir) {
        warn('GIT_DIR_MISSING', rel, `Cannot verify ${shas.length} commit SHA(s) because .git directory is missing.`);
      } else {
        for (const sha of shas) {
          metrics.checkedShas.push({ file: sanitizeDiagnostic(rel), sha });
          if (!isCommitShaInGit(root, sha)) {
            fail('GHOST_SHA', rel, `Commit SHA "${sha}" does not exist in git history.`);
          }
        }
      }

      // 3d. Declared works metric sync checks
      const pairMatches = [...clean.matchAll(/(\d+)\s*(?:组\s*EN\/ZH|对\s*EN\/ZH|对双语作品|works\s+pairs)/gi)];
      for (const pm of pairMatches) {
        const declared = Number(pm[1]);
        if (declared !== enWorks.length || declared !== zhWorks.length) {
          fail('METRIC_DRIFT_WORKS', rel, `Declared ${declared} bilingual work pairs, but repo has EN=${enWorks.length}, ZH=${zhWorks.length}.`);
        }
      }
      const totalWorksMatches = [...clean.matchAll(/(\d+)\s*篇(?:合成样板|双语)?\s*Markdown/gi)];
      for (const tm of totalWorksMatches) {
        const declaredTotal = Number(tm[1]);
        if (declaredTotal !== enWorks.length + zhWorks.length) {
          fail('METRIC_DRIFT_WORKS', rel, `Declared ${declaredTotal} work markdown files, but repo has ${enWorks.length + zhWorks.length}.`);
        }
      }
    }
  }

  // 4. PersonalWebsite engineering invariants
  const enSlugs = enWorks.map((f) => path.basename(f, '.md'));
  const zhSlugs = zhWorks.map((f) => path.basename(f, '.md'));
  if (enSlugs.length === 0) {
    fail('NO_WORKS', 'src/content/works/en/', 'No EN works found.');
  }
  for (const s of enSlugs) {
    if (!zhSlugs.includes(s)) {
      fail('BILINGUAL_WORK_MISMATCH', `src/content/works/en/${s}.md`, `Missing matching ZH work for slug "${s}".`);
    }
  }
  for (const s of zhSlugs) {
    if (!enSlugs.includes(s)) {
      fail('BILINGUAL_WORK_MISMATCH', `src/content/works/zh/${s}.md`, `Missing matching EN work for slug "${s}".`);
    }
  }

  const seenIds = new Map();
  for (const rel of [...enWorks, ...zhWorks]) {
    const text = fs.readFileSync(path.join(root, rel), 'utf8');
    const fm = parseFrontmatter(text);
    const fileSlug = path.basename(rel, '.md');
    const dirLocale = rel.includes('/zh/') ? 'zh' : 'en';
    if (!fm) {
      fail('INVALID_FRONTMATTER', rel, 'Missing YAML frontmatter block.');
      continue;
    }
    for (const reqKey of ['id', 'number', 'discipline', 'title', 'summary', 'year', 'role']) {
      if (!fm.map[reqKey]) {
        fail('MISSING_WORK_FIELD', rel, `Missing required frontmatter field "${reqKey}".`);
      }
    }
    if (fm.map.discipline && !ALLOWED_DISCIPLINES.has(fm.map.discipline)) {
      fail('INVALID_DISCIPLINE', rel, `Invalid discipline "${fm.map.discipline}".`);
    }
    if (fm.map.locale && fm.map.locale !== dirLocale) {
      fail('WORK_LOCALE_MISMATCH', rel, `Frontmatter locale "${fm.map.locale}" does not match directory locale "${dirLocale}".`);
    }
    if (fm.map.slug && fm.map.slug !== fileSlug) {
      fail('WORK_SLUG_MISMATCH', rel, `Frontmatter slug does not match filename "${fileSlug}".`);
    }

    const key = `${dirLocale}:${fm.map.id}`;
    if (fm.map.id) {
      if (seenIds.has(key)) {
        fail('DUPLICATE_WORK_ID', rel, `Duplicate work id "${fm.map.id}" in locale "${dirLocale}".`);
      }
      seenIds.set(key, rel);
    }
  }

  for (const rel of FROZEN_INTRO_FILES) {
    if (!fs.existsSync(path.join(root, rel))) {
      fail('MISSING_FROZEN_INTRO', rel, `Frozen intro module "${rel}" is missing.`);
    }
  }

  const baseLayoutRel = 'src/layouts/BaseLayout.astro';
  if (fs.existsSync(path.join(root, baseLayoutRel))) {
    const layoutText = fs.readFileSync(path.join(root, baseLayoutRel), 'utf8');
    if (!/data-theme="dark"/.test(layoutText)) {
      fail('DARK_BASELINE_BROKEN', baseLayoutRel, 'BaseLayout.astro must lock data-theme="dark".');
    }
  }
  if (fs.existsSync(path.join(root, 'src/scripts/theme.ts'))) {
    fail('STALE_THEME_SWITCHER', 'src/scripts/theme.ts', 'Deprecated Light/Dark theme.ts must not exist under pure-dark baseline.');
  }

  // 4d. Source code scan
  const srcFiles = allFiles.filter((f) => f.startsWith('src/') && /\.(astro|ts|tsx|js|mjs|css)$/.test(f));
  for (const rel of srcFiles) {
    const text = fs.readFileSync(path.join(root, rel), 'utf8');
    if (/data-theme\s*=\s*[\{\(\s"']*light\b/i.test(text)) {
      fail('FORBIDDEN_LIGHT_THEME', rel, 'Found rejected Light theme attribute/selector in active source.');
    }
    if (/(?:href|src)\s*=\s*[\{\(\s]*["'`]\/(?!\/)[^"'`]*["'`][\s\)\}]*/.test(text)) {
      fail('BARE_ROOT_PATH', rel, 'Hardcoded root-relative href="/..." or src="/..." breaks subpath deploys; use localePath() or assetPath().');
    }
    for (const sink of DANGEROUS_JS_SINKS) {
      sink.re.lastIndex = 0;
      if (sink.re.test(text)) {
        fail(sink.id, rel, `Forbidden dangerous JS sink detected: ${sink.desc}.`);
      }
    }
    if (/https?:\/\/(?:fonts\.googleapis\.com|cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com)/i.test(text)) {
      fail('EXTERNAL_CDN_ASSET', rel, 'External CDN font/script detected; self-host assets for offline/fast delivery.');
    }
    if (/docs\/architecture\/V1_ARCHITECTURE_SPEC\.md/.test(text)) {
      fail('STALE_DOC_COMMENT', rel, 'Source references archived V1_ARCHITECTURE_SPEC.md.');
    }
    for (const pat of SECRET_OR_LOCAL_PATTERNS) {
      pat.re.lastIndex = 0;
      const m = pat.re.exec(text);
      if (m) {
        fail(pat.id, rel, `Detected ${pat.desc} in source (redacted).`);
      }
    }
  }

  // 4e. CI workflow check (strips comments & rejects if: false disabled steps/jobs)
  const ciRel = '.github/workflows/deploy.yml';
  if (fs.existsSync(path.join(root, ciRel))) {
    checkCiWorkflow(fs.readFileSync(path.join(root, ciRel), 'utf8'), ciRel, fail);
  } else {
    warn('CI_WORKFLOW_MISSING', ciRel, 'Expected GitHub Actions deploy workflow.');
  }

  return {
    ok: errors.length === 0,
    strict,
    errors,
    warnings,
    metrics,
  };
}

const isMain =
  Boolean(process.argv[1]) &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  const args = parseArgs(process.argv.slice(2));
  const result = runInvariantsCheck(args);
  if (args.json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    const summary = Object.entries(result.metrics.entries)
      .map(([k, v]) => `${k}=${v.bytes}B/${v.limit}B(maxLine=${v.maxLineLen})`)
      .join(' | ');
    console.log(
      `[invariants] ${result.ok ? 'PASS' : 'FAIL'} | ${summary} | activeMd=${result.metrics.activeMdCount} | works=${result.metrics.worksEnCount}EN/${result.metrics.worksZhCount}ZH | shas=${result.metrics.checkedShas.length}`
    );
    for (const w of result.warnings) console.log(`  WARN [${w.code}] ${w.file}: ${w.message}`);
    for (const e of result.errors) console.error(`  ERR  [${e.code}] ${e.file}: ${e.message}`);
  }
  process.exit(result.ok ? 0 : 1);
}
