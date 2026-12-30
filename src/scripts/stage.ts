/**
 * stage.ts — work detail stage behaviour (§9).
 * Segmented 2D / SPLIT / 3D control, comparison slider, `#step-{key}` linkage, timecode marks.
 */
import { reduceMotion } from './motion';
import { choiceKeys } from './instruments';

document.querySelectorAll<HTMLElement>('.pw-work [data-choices]').forEach(choiceKeys);

function initSeg(root: HTMLElement) {
  const seg = root.querySelector<HTMLElement>('[data-stage-seg]');
  if (!seg) return;
  const buttons = Array.from(seg.querySelectorAll<HTMLButtonElement>('[data-pane-target]'));
  const panes = Array.from(root.querySelectorAll<HTMLElement>('[data-pane]'));

  const show = (name: string) => {
    buttons.forEach((button) => button.setAttribute('aria-checked', button.dataset.paneTarget === name ? 'true' : 'false'));
    panes.forEach((pane) => (pane.dataset.active = pane.dataset.pane === name ? 'true' : 'false'));
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => show(button.dataset.paneTarget ?? 'split'));
  });

  root.addEventListener('keydown', (event) => {
    if (!root.contains(document.activeElement)) return;
    const map: Record<string, string> = { '1': '2d', '2': 'split', '3': '3d' };
    const target = map[event.key];
    if (target) {
      event.preventDefault();
      show(target);
    }
  });
}

function initCompare(root: HTMLElement) {
  const compare = root.querySelector<HTMLElement>('[data-compare]');
  const handle = root.querySelector<HTMLElement>('[data-compare-handle]');
  if (!compare || !handle) return;
  const pcts = Array.from(root.querySelectorAll<HTMLElement>('[data-compare-pct]'));

  const set = (value: number) => {
    const pct = Math.min(100, Math.max(0, value));
    compare.style.setProperty('--split', `${pct}%`);
    handle.setAttribute('aria-valuenow', String(Math.round(pct)));
    pcts.forEach((el) => (el.textContent = `${Math.round(pct)}%`));
  };

  const fromPointer = (clientX: number) => {
    const rect = compare.getBoundingClientRect();
    set(((clientX - rect.left) / rect.width) * 100);
  };

  let dragging = false;
  compare.addEventListener('pointerdown', (event) => {
    dragging = true;
    compare.setPointerCapture(event.pointerId);
    fromPointer(event.clientX);
  });
  compare.addEventListener('pointermove', (event) => {
    if (dragging) fromPointer(event.clientX);
  });
  const end = (event: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    if (compare.hasPointerCapture(event.pointerId)) compare.releasePointerCapture(event.pointerId);
    const now = Number(handle.getAttribute('aria-valuenow') ?? '50');
    for (const stop of [0, 50, 100]) {
      if (Math.abs(now - stop) <= 2) set(stop);
    }
  };
  compare.addEventListener('pointerup', end);
  compare.addEventListener('pointercancel', end);

  handle.addEventListener('keydown', (event) => {
    const now = Number(handle.getAttribute('aria-valuenow') ?? '50');
    const step = event.shiftKey ? 10 : 1;
    if (event.key === 'ArrowLeft') set(now - step);
    else if (event.key === 'ArrowRight') set(now + step);
    else if (event.key === 'Home') set(0);
    else if (event.key === 'End') set(100);
    else return;
    event.preventDefault();
  });
}

function initSteps(root: HTMLElement) {
  const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-step]'));
  const hotspots = Array.from(root.querySelectorAll<HTMLElement>('[data-hotspot]'));
  const marks = Array.from(root.querySelectorAll<HTMLElement>('[data-timecode-mark]'));
  const readout = root.querySelector<HTMLElement>('[data-timecode-readout]');
  if (!steps.length) return;

  let active = '';

  const activate = (key: string, updateHash: boolean) => {
    if (key === active) return;
    active = key;
    steps.forEach((step) => step.setAttribute('aria-current', step.dataset.step === key ? 'true' : 'false'));
    hotspots.forEach((spot) => {
      const on = spot.dataset.hotspot === key;
      spot.setAttribute('aria-current', on ? 'true' : 'false');
    });
    marks.forEach((mark) => mark.setAttribute('aria-current', mark.dataset.timecodeMark === key ? 'true' : 'false'));
    if (readout) {
      const step = steps.find((s) => s.dataset.step === key);
      const at = step?.querySelector<HTMLElement>('.pw-step__at')?.textContent?.trim() ?? 'T+00:00';
      readout.textContent = at;
    }
    if (updateHash) history.replaceState(null, '', `#step-${key}`);
  };

  hotspots.forEach((spot) => {
    spot.addEventListener('click', () => {
      const key = spot.dataset.hotspot;
      if (!key) return;
      const step = root.querySelector<HTMLElement>(`[data-step="${key}"]`);
      activate(key, true);
      step?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
    });
  });

  steps.forEach((step) => {
    step.addEventListener('click', () => {
      const key = step.dataset.step;
      if (key) activate(key, true);
    });
  });

  marks.forEach((mark) => {
    mark.addEventListener('click', () => {
      const key = mark.dataset.timecodeMark;
      if (key) activate(key, true);
    });
  });

  const hash = window.location.hash.replace('#step-', '');
  if (hash && steps.some((step) => step.dataset.step === hash)) {
    activate(hash, false);
    const target = root.querySelector<HTMLElement>(`[data-step="${hash}"]`);
    target?.scrollIntoView({ behavior: 'auto', block: 'center' });
  } else {
    const first = steps[0]?.dataset.step;
    if (first) activate(first, false);
  }
}

document.querySelectorAll<HTMLElement>('[data-pw-stage]').forEach((root) => {
  initSeg(root);
  initCompare(root);
  initSteps(root);
});
