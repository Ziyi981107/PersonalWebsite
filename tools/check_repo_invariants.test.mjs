import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { runInvariantsCheck } from './check_repo_invariants.mjs';

function makeFixtureRepo({ prefix = 'pw-invariants-' } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  const write = (rel, content) => {
    const abs = path.join(dir, rel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content, 'utf8');
  };

  write('README.md', '# PersonalWebsite\n');
  write('src/components/Intro.astro', '<div>intro</div>\n');
  write('src/scripts/lake.ts', 'export const lake = () => {};\n');
  write('src/scripts/intro.ts', 'export const intro = () => {};\n');
  write('src/layouts/BaseLayout.astro', '<html data-theme="dark"><head></head><body></body></html>\n');
  const makeWork = (locale) =>
    [
      '---',
      'id: w-test-01',
      'slug: sample',
      `locale: ${locale}`,
      'number: "01"',
      'discipline: narrative',
      'title: Sample',
      'summary: Summary',
      'year: "2025"',
      'role: Builder',
      '---',
      'Body',
    ].join('\n');
  write('src/content/works/en/sample.md', makeWork('en'));
  write('src/content/works/zh/sample.md', makeWork('zh'));
  write(
    '.github/workflows/deploy.yml',
    [
      'jobs:',
      '  build:',
      '    steps:',
      '      - uses: actions/checkout@v4',
      '        with:',
      '          fetch-depth: 0',
      '      - run: |',
      '          npm run check:invariants',
      '          npm run test:invariants',
    ].join('\n') + '\n'
  );

  execFileSync('git', ['init'], { cwd: dir, stdio: 'ignore' });
  execFileSync('git', ['config', 'user.email', 'test@example.com'], { cwd: dir, stdio: 'ignore' });
  execFileSync('git', ['config', 'user.name', 'Test'], { cwd: dir, stdio: 'ignore' });
  execFileSync('git', ['add', '-A'], { cwd: dir, stdio: 'ignore' });
  execFileSync('git', ['commit', '-m', 'init'], { cwd: dir, stdio: 'ignore' });
  const sha = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: dir, encoding: 'utf8' }).trim();

  write(
    'AGENTS.md',
    [
      '# AGENTS',
      '- 贾维斯大白话沟通风格。',
      '- 默认禁止读取 `docs/archive/`。',
      '- 提交前执行 `npm run check:invariants`。',
    ].join('\n') + '\n'
  );
  write(
    'HANDOFF.md',
    [
      '# HANDOFF',
      `- 基线：\`${sha}\``,
      '- 规模：1 组 EN/ZH 作品（2 篇合成样板 Markdown）',
      '- 规则见 [AGENTS.md](AGENTS.md)',
      '```bash',
      '# Fenced fake sha should be ignored: `deadbeef1234`',
      '```',
    ].join('\n') + '\n'
  );

  return {
    dir,
    sha,
    write,
    cleanup: () => fs.rmSync(dir, { recursive: true, force: true }),
  };
}

function withFixture(fn, opts) {
  const fx = makeFixtureRepo(opts);
  try {
    fn(fx);
  } finally {
    fx.cleanup();
  }
}

test('01. Clean baseline passes --strict', () => withFixture(({ dir }) => {
  const res = runInvariantsCheck({ root: dir, strict: true });
  assert.equal(res.ok, true, JSON.stringify(res.errors));
}));

test('02. Rejects AGENTS.md exceeding 8,192 B', () => withFixture(({ dir, write }) => {
  write('AGENTS.md', '# AGENTS\n贾维斯大白话\n禁止读取 `docs/archive/`\n`npm run check:invariants`\n' + ('a'.repeat(100) + '\n').repeat(90));
  const res = runInvariantsCheck({ root: dir, strict: true });
  assert.ok(res.errors.some((e) => e.code === 'ENTRY_BYTES_EXCEEDED'));
}));

test('03. Rejects HANDOFF.md exceeding 12,288 B', () => withFixture(({ dir, write }) => {
  write('HANDOFF.md', '# HANDOFF\n' + ('b'.repeat(120) + '\n').repeat(110));
  const res = runInvariantsCheck({ root: dir, strict: true });
  assert.ok(res.errors.some((e) => e.code === 'ENTRY_BYTES_EXCEEDED'));
}));

test('04. Rejects single line exceeding 240 chars', () => withFixture(({ dir, write }) => {
  write('HANDOFF.md', `# HANDOFF\n${'汉'.repeat(245)}\n`);
  const res = runInvariantsCheck({ root: dir, strict: true });
  assert.ok(res.errors.some((e) => e.code === 'ENTRY_LINE_TOO_LONG'));
}));

test('05. Rejects disallowed CLAUDE.md per owner directive', () => withFixture(({ dir, write }) => {
  write('CLAUDE.md', '# Pointer\n');
  const res = runInvariantsCheck({ root: dir, strict: true });
  assert.ok(res.errors.some((e) => e.code === 'DISALLOWED_CLAUDE_MD'));
}));

test('06. Rejects AGENTS.md missing archive ban, gate cmd, or Jarvis style', () => withFixture(({ dir, write }) => {
  write('AGENTS.md', '# AGENTS\nOnly minimal text.\n');
  const res = runInvariantsCheck({ root: dir, strict: true });
  const codes = new Set(res.errors.map((e) => e.code));
  assert.ok(codes.has('AGENTS_MISSING_ARCHIVE_BAN'));
  assert.ok(codes.has('AGENTS_MISSING_GATE_CMD'));
  assert.ok(codes.has('AGENTS_MISSING_OWNER_STYLE'));
}));

test('07. Rejects inline, angle-space, reference-style, and HTML links into docs/archive/', () => withFixture(({ dir, write }) => {
  write('docs/archive/old file.md', '# old\n');
  write(
    'HANDOFF.md',
    [
      '# HANDOFF',
      'Inline [a](docs/archive/old.md)',
      'Angle [b](<docs/archive/old file.md>)',
      '[ref]: <docs/archive/old file.md>',
      '<a href="docs/archive/old.md">html</a>',
    ].join('\n') + '\n'
  );
  const res = runInvariantsCheck({ root: dir, strict: true });
  const archiveErrs = res.errors.filter((e) => e.code === 'ARCHIVE_LINK_FORBIDDEN');
  assert.equal(archiveErrs.length, 4);
}));

test('08. Rejects Markdown and HTML links escaping repo root', () => withFixture(({ dir, write }) => {
  write('HANDOFF.md', '# HANDOFF\n[out](../../outside.md)\n<a href="../../secret.txt">x</a>\n');
  const res = runInvariantsCheck({ root: dir, strict: true });
  const escapeErrs = res.errors.filter((e) => e.code === 'REPO_ROOT_ESCAPE_LINK');
  assert.equal(escapeErrs.length, 2);
}));

test('09. Rejects broken relative link', () => withFixture(({ dir, write }) => {
  write('HANDOFF.md', '# HANDOFF\nSee [missing](docs/reports/missing.md)\n');
  const res = runInvariantsCheck({ root: dir, strict: true });
  assert.ok(res.errors.some((e) => e.code === 'BROKEN_LINK'));
}));

test('10. Rejects ghost SHA (uppercase, pure-hex deadbeef, bare, and after 4-space pseudo-fence)', () => withFixture(({ dir, write }) => {
  write(
    'HANDOFF.md',
    [
      '# HANDOFF',
      '    ```',
      'Not a real fence! `DEADBEEF1`, bare commit deadbeef, and commit badc0de9.',
    ].join('\n') + '\n'
  );
  const res = runInvariantsCheck({ root: dir, strict: true });
  const ghosts = res.errors.filter((e) => e.code === 'GHOST_SHA');
  assert.equal(ghosts.length, 3);
}));

test('11. Rejects missing .git under --strict when AI docs cite SHAs', () => withFixture(({ dir }) => {
  fs.rmSync(path.join(dir, '.git'), { recursive: true, force: true });
  const res = runInvariantsCheck({ root: dir, strict: true });
  assert.ok(res.errors.some((e) => e.code === 'GIT_DIR_MISSING'));
}));

test('12. Rejects unwhitelisted active markdown in docs/ and under src/content/works/', () => withFixture(({ dir, write }) => {
  write('docs/random-note.md', '# Straggler\n');
  write('src/content/works/AGENTS.md', '# Sneaky bypass\n');
  const res = runInvariantsCheck({ root: dir, strict: true });
  const codes = new Set(res.errors.map((e) => e.code));
  assert.ok(codes.has('UNWHITELISTED_ACTIVE_MD'));
  assert.ok(codes.has('UNWHITELISTED_WORK_FILE'));
}));

test('13. Rejects quoted YAML slug drift, locale mismatch, and metric drift', () => withFixture(({ dir, write }) => {
  const extraEn = '---\nid: w-2\n"slug": extra\nlocale: en\nnumber: "02"\ndiscipline: software\ntitle: X\nsummary: Y\nyear: "2025"\nrole: R\n---\n';
  const extraZhBad = '---\nid: w-2\n"slug": different-project\n"locale": en\nnumber: "02"\ndiscipline: software\ntitle: X\nsummary: Y\nyear: "2025"\nrole: R\n---\n';
  write('src/content/works/en/extra.md', extraEn);
  write('src/content/works/zh/extra.md', extraZhBad);
  const res = runInvariantsCheck({ root: dir, strict: true });
  const codes = new Set(res.errors.map((e) => e.code));
  assert.ok(codes.has('WORK_SLUG_MISMATCH'));
  assert.ok(codes.has('WORK_LOCALE_MISMATCH'));
  assert.ok(codes.has('METRIC_DRIFT_WORKS'));
}));

test('14. Rejects JSX-wrapped Light theme, parenthesized bare root href, and eval()', () => withFixture(({ dir, write }) => {
  write('src/components/BadLight.astro', '<div data-theme={"light"}><a href={("/works/")}>bad</a></div>\n');
  write('src/styles/bad.css', '[data-theme=light] { color: red; }\n');
  write('src/scripts/bad.ts', 'export const f = (x: string) => eval(x);\n');
  const res = runInvariantsCheck({ root: dir, strict: true });
  const codes = new Set(res.errors.map((e) => e.code));
  assert.ok(codes.has('FORBIDDEN_LIGHT_THEME'));
  assert.ok(codes.has('BARE_ROOT_PATH'));
  assert.ok(codes.has('JS_EVAL'));
}));

test('15. Redacts synthetic tokens & local paths across ALL diagnostics & metrics (text & JSON)', () => withFixture(({ dir, write }) => {
  const fakeTok = 'gho_' + 'X'.repeat(30);
  write(
    'HANDOFF.md',
    [
      '# HANDOFF',
      `Broken [x](missing.md?token=${fakeTok})`,
      `BrokenPath [doc](missing/${fakeTok}/file.md)`,
      'Docs D:\\Documents\\private.md',
      'Unix [u](/home/example_user/secret.md)',
    ].join('\n') + '\n'
  );
  write(
    'src/content/works/en/sample.md',
    `---\nid: w-test-01\nslug: ${fakeTok}\nlocale: ${fakeTok}\nnumber: "01"\ndiscipline: narrative\ntitle: S\nsummary: S\nyear: "2025"\nrole: R\n---\nBody\n`
  );
  write(`docs/reports/${fakeTok}.md`, '# Report\nBad commit deadbeef.\n');

  const res = runInvariantsCheck({ root: dir, strict: true });
  const codes = new Set(res.errors.map((e) => e.code));
  assert.ok(codes.has('SECRET_TOKEN'));
  assert.ok(codes.has('LOCAL_WIN_PATH'));
  assert.ok(codes.has('LOCAL_UNIX_PATH'));
  assert.ok(codes.has('BROKEN_LINK'));
  assert.ok(codes.has('WORK_SLUG_MISMATCH'));
  assert.ok(codes.has('WORK_LOCALE_MISMATCH'));
  assert.ok(codes.has('GHOST_SHA'));

  const jsonPayload = JSON.stringify(res);
  assert.equal(jsonPayload.includes(fakeTok), false, 'Full JSON (including metrics.checkedShas) must never echo raw token');
  assert.equal(jsonPayload.includes('example_user'), false, 'JSON output must never echo /home user path');
  assert.equal(jsonPayload.includes('Documents'), false, 'JSON output must never echo D:\\Documents path');

  let cliExit = 0;
  let cliCombined = '';
  try {
    execFileSync(process.execPath, [path.resolve('tools/check_repo_invariants.mjs'), '--strict', '--root', dir], { stdio: 'pipe' });
  } catch (err) {
    cliExit = err.status;
    cliCombined = String(err.stderr || '') + String(err.stdout || '');
  }
  assert.equal(cliExit, 1);
  assert.equal(cliCombined.includes(fakeTok), false, 'CLI text output must never echo raw token');
  assert.equal(cliCombined.includes('example_user'), false, 'CLI text output must never echo /home user path');

  let jsonExit = 0;
  let jsonCliOut = '';
  try {
    execFileSync(process.execPath, [path.resolve('tools/check_repo_invariants.mjs'), '--strict', '--json', '--root', dir], { stdio: 'pipe' });
  } catch (err) {
    jsonExit = err.status;
    jsonCliOut = String(err.stdout || '') + String(err.stderr || '');
  }
  assert.equal(jsonExit, 1);
  assert.equal(jsonCliOut.includes(fakeTok), false, 'CLI --json output must never echo raw token');
}));

test('16. Rejects commented-out CI fetch-depth: 0 and if: false disabled gate step', () => withFixture(({ dir, write }) => {
  write(
    '.github/workflows/deploy.yml',
    [
      'jobs:',
      '  build:',
      '    steps:',
      '      - uses: actions/checkout@v4',
      '        with:',
      '          fetch-depth: 0',
      '      - if: false',
      '        run: |',
      '          npm run check:invariants',
      '          npm run test:invariants',
    ].join('\n') + '\n'
  );
  const res = runInvariantsCheck({ root: dir, strict: true });
  const codes = new Set(res.errors.map((e) => e.code));
  assert.ok(codes.has('CI_MISSING_INVARIANTS_GATE'));
  assert.ok(codes.has('CI_MISSING_MUTATION_TESTS'));
}));

test('17. CLI entry does not silently skip when script path contains spaces', () => withFixture(({ dir, write }) => {
  const spaceDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pw space gate '));
  try {
    const copiedScript = path.join(spaceDir, 'check_repo_invariants.mjs');
    fs.copyFileSync(path.resolve('tools/check_repo_invariants.mjs'), copiedScript);
    write('CLAUDE.md', '# forbidden\n');
    let failed = false;
    try {
      execFileSync(process.execPath, [copiedScript, '--strict', '--root', dir], { stdio: 'pipe' });
    } catch (err) {
      failed = err.status === 1 && String(err.stderr).includes('DISALLOWED_CLAUDE_MD');
    }
    assert.equal(failed, true, 'CLI must fail with exit 1 even when invoked from a path containing spaces');
  } finally {
    fs.rmSync(spaceDir, { recursive: true, force: true });
  }
}));
