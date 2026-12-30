import { clamp, fit, onModalChange, reduceMotion, scene } from './motion';
import { closest, contoursText, limit, VenusStack, type Layer, type Study } from '../lib/venus';
import { drawField, drawStack, fieldView } from './venusDraw';
import { tracePanel } from './venusTrace';
import { syncRange } from './instruments';

function mount(root: HTMLElement, trace: HTMLElement) {
  const canvas = root.querySelector('canvas')!;
  const plot = trace.querySelector('canvas')!;
  const mainContext = canvas.getContext('2d'), traceContext = plot.getContext('2d');
  if (!mainContext || !traceContext || typeof Path2D === 'undefined' || typeof DOMMatrix === 'undefined') return;

  // Both instruments share one cursor, selected segment and set of edits.
  const controls = <T extends HTMLElement>(selector: string) =>
    [root, trace].flatMap(el => Array.from(el.querySelectorAll<T>(selector)));
  const views = root.querySelectorAll<HTMLButtonElement>('button[data-view]');
  const studyInputs = controls<HTMLSelectElement>('[data-study]');
  const layerInputs = controls<HTMLInputElement>('[data-layer]');
  const thresholds = controls<HTMLInputElement>('[data-level]');
  const fields = controls<HTMLInputElement>('[data-edit]');
  const restores = controls<HTMLButtonElement>('[data-restore]');
  const adds = controls<HTMLButtonElement>('[data-add]');
  const grow = root.querySelector<HTMLButtonElement>('[data-grow]')!;
  const playLabel = grow.textContent!;
  const label = canvas.getAttribute('aria-label')!;
  const panel = tracePanel(trace, confirmEdits);
  const stack = new VenusStack();
  const precision = controls('[data-precision]');
  const outputs = trace.querySelectorAll<HTMLElement>('[data-copy],[data-export]');
  const readouts = ['count','segments','index','z'].map(key => controls(`[data-${key}]`));
  let depth = layerInputs[0].valueAsNumber;
  let study: Study = 'twin', operation = 1;
  let yaw = -.56, pitch = .39;
  let playing = false, elapsed = 0;
  let drag: { id: number; x: number; y: number } | undefined;
  let target = { x: 25, y: 14 }, index = 0;
  let layers: Layer[], current: Layer, before: number;
  let topPlane: DOMMatrix | undefined;

  function play(on: boolean) {
    playing = on && !reduceMotion() && depth < limit;
    grow.textContent = playing ? grow.dataset.pause! : playLabel;
    grow.dataset.running = String(playing);
    if (!playing) elapsed = 0;
  }

  function editorValue(input: HTMLInputElement) {
    return input.dataset.edit === 'layer' ? String(depth) : current.level.toFixed(2);
  }

  function reflect() {
    const values = [String(depth).padStart(2, '0'), current.segments.length, index + 1, current.z];
    readouts.forEach((nodes, i) => nodes.forEach(el => {
      const value = String(values[i]);
      if (el.textContent !== value) el.textContent = value;
    }));
    const level = current.level.toFixed(2), manual = stack.hasEdit(depth);
    studyInputs.forEach(input => { if (input.value !== study) input.value = study; });
    layerInputs.forEach(input => { if (input.valueAsNumber !== depth) input.valueAsNumber = depth; syncRange(input); });
    thresholds.forEach(input => { if (input.valueAsNumber !== Number(level)) input.value = level; syncRange(input); });
    fields.forEach(input => {
      const value = editorValue(input);
      if (!input.hasAttribute('data-draft') && input.value !== value) input.value = value;
    });
    precision.forEach(el => {
      const value = manual ? el.dataset.manual! : el.dataset.auto!;
      if (el.textContent !== value) el.textContent = value;
    });
    restores.forEach(button => { button.disabled = !manual; });
    adds.forEach(button => { button.disabled = depth >= limit; });
    grow.disabled = depth >= limit;
    panel.update(current, index, before, operation);
  }

  function seek(n: number) {
    depth = clamp(n, 1, limit);
    layers = stack.through(depth);
    current = layers[depth - 1];
    before = layers.reduce((sum, l) => sum + l.segments.length, 0) - current.segments.length;
    index = closest(current.segments, target.x, target.y);
    if (depth === limit) play(false);
    reflect();
  }

  function clear(view: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
    const { w, h } = fit(view, ctx);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round';
    return { w, h };
  }

  let dirty = true;
  const render = scene(canvas, dt => {
    if (playing) {
      elapsed += dt;
      if (elapsed >= .15) {
        elapsed -= .15;
        seek(depth + 1);
        drawTrace();
      } else if (!dirty) return true;
    }
    dirty = false;
    const { w, h } = clear(canvas, mainContext);
    if (root.dataset.view === '2d') drawField(mainContext, w, h, current, current.segments[index], true, false);
    else drawStack(mainContext, w, h, layers, yaw, pitch);
    return playing;
  });

  const drawTrace = scene(plot, () => {
    const { w, h } = clear(plot, traceContext);
    const segment = current.segments[index];
    if (operation === 2) topPlane = drawStack(traceContext, w, h, layers, -.55, .55, segment);
    else drawField(traceContext, w, h, current, segment, false, operation === 0);
    return false;
  });

  function wake() {
    dirty = true;
    render();
    drawTrace();
  }

  function pauseAt(n: number) {
    play(false);
    seek(n);
    wake();
  }

  function selectSegment(i: number, announce = true) {
    play(false);
    index = clamp(i, 0, current.segments.length - 1);
    const s = current.segments[index];
    target = { x: (s.x0 + s.x1) / 2, y: (s.y0 + s.y1) / 2 };
    if (operation === 0) operation = 1;
    reflect();
    if (announce) panel.announce();
    wake();
  }

  function show(view: string) {
    root.dataset.view = view;
    canvas.setAttribute('aria-label', view === '2d' ? canvas.dataset.planLabel! : label);
    views.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    wake();
  }

  function inspect(step: number) {
    play(false);
    operation = step;
    reflect();
    drawTrace();
  }

  views.forEach(b => b.addEventListener('click', () => show(b.dataset.view!)));
  studyInputs.forEach(input => input.addEventListener('change', () => {
    study = input.value as Study;
    stack.select(study);
    pauseAt(depth);
  }));
  // A drag may deliver many pointer samples per paint. Discrete operations
  // must always see the last sample, including a release before the next frame.
  let frame = 0, pending: (() => void) | undefined;
  function flush() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    const apply = pending;
    pending = undefined;
    apply?.();
  }
  function bindRange(input: HTMLInputElement, apply: (n: number) => void) {
    input.addEventListener('input', () => {
      const n = input.valueAsNumber;
      pending = () => apply(n);
      if (!input.matches(':active')) flush();
      else if (!frame) frame = requestAnimationFrame(flush);
    });
    input.addEventListener('change', flush);
    input.addEventListener('blur', flush);
  }
  for (const area of [root, trace]) {
    area.addEventListener('click', flush, true);
    area.addEventListener('keydown', flush, true);
  }

  // A draft belongs to the parameter, not to one of its two editors.
  // Never let a blur, a selection change or a late clipboard result hide it.
  function clearDraft(kind?: string) {
    for (const field of fields) {
      if (kind && field.dataset.edit !== kind) continue;
      field.removeAttribute('data-draft');
      field.removeAttribute('aria-invalid');
    }
    const invalid = fields.some(field => field.hasAttribute('aria-invalid'));
    outputs.forEach(button => button.setAttribute('aria-disabled', String(invalid)));
  }
  function commit(input: HTMLInputElement) {
    const kind = input.dataset.edit;
    if (!input.validity.valid || !Number.isFinite(input.valueAsNumber) ||
        (kind === 'level' && !/^\d+(?:\.\d{1,2})?$/.test(input.value))) {
      for (const field of fields) {
        if (field.dataset.edit !== kind) continue;
        if (field !== input) field.value = input.value;
        field.setAttribute('data-draft', '');
        field.setAttribute('aria-invalid', 'true');
      }
      outputs.forEach(button => button.setAttribute('aria-disabled', 'true'));
      panel.clearFeedback();
      return false;
    }
    clearDraft(kind);
    if (kind === 'level') stack.edit(depth, input.valueAsNumber);
    pauseAt(kind === 'level' ? depth : input.valueAsNumber);
    return true;
  }
  function confirmEdits() {
    flush();
    for (const field of fields) {
      if (!field.hasAttribute('data-draft') || commit(field)) continue;
      trace.querySelector<HTMLInputElement>(`[data-edit="${field.dataset.edit}"]`)!.focus();
      return false;
    }
    return true;
  }
  layerInputs.forEach(input => bindRange(input, n => { clearDraft('layer'); pauseAt(n); }));
  thresholds.forEach(input => bindRange(input, n => {
    clearDraft('level');
    stack.edit(depth, n);
    pauseAt(depth);
  }));
  fields.forEach(input => {
    input.addEventListener('focus', () => {
      play(false);
      input.select();
      input.addEventListener('mouseup', event => event.preventDefault(), { once:true });
    });
    input.addEventListener('input', () => {
      panel.clearFeedback();
      input.setAttribute('data-draft', '');
      for (const field of fields) {
        if (field !== input && field.dataset.edit === input.dataset.edit) field.removeAttribute('data-draft');
      }
    });
    input.addEventListener('keydown', event => {
      if (event.isComposing) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        clearDraft(input.dataset.edit);
        reflect();
        input.select();
      } else if (event.key === 'Enter') {
        event.preventDefault();
        if (!input.hasAttribute('data-draft') || commit(input)) input.blur();
      }
    });
    // Some native number controls commit on change, others only on blur.
    // Focus alone must leave an automatically calculated threshold intact.
    function settle() {
      if (input.hasAttribute('data-draft') || input.value !== editorValue(input)) commit(input);
    }
    input.addEventListener('change', settle);
    input.addEventListener('blur', () => {
      if (!input.hasAttribute('aria-invalid')) settle();
    });
  });
  restores.forEach(button => button.addEventListener('click', () => {
    clearDraft('level');
    stack.edit(depth);
    pauseAt(depth);
  }));
  adds.forEach(button => button.addEventListener('click', () => pauseAt(depth + 1)));
  grow.addEventListener('click', () => {
    play(!playing);
    wake();
  });
  root.querySelector('[data-reset]')!.addEventListener('click', () => {
    clearDraft();
    stack.reset();
    yaw = -.56;
    pitch = .39;
    target = { x: 25, y: 14 };
    pauseAt(37);
  });

  panel.stages.forEach((button, i) => button.addEventListener('click', () => inspect(i)));
  bindRange(panel.slider, n => selectSegment(n - 1, false));
  panel.slider.addEventListener('change', panel.announce);
  panel.prev.addEventListener('click', () => selectSegment(index - 1));
  panel.next.addEventListener('click', () => selectSegment(index + 1));
  trace.querySelector('[data-export]')!.addEventListener('click', () => {
    if (!confirmEdits()) return;
    inspect(3);
    const file = new Blob([contoursText(layers)], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = `venus-${study}-${depth}-contours.txt`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });

  for (const view of [canvas, plot]) {
    view.addEventListener('click', e => {
      if (view === canvas && root.dataset.view === '3d') return;
      const rect = view.getBoundingClientRect();
      const dx = e.clientX - rect.left, dy = e.clientY - rect.top;
      const { cx, cy, scale } = fieldView(view.clientWidth, view.clientHeight, view === canvas);
      const p = view === plot && operation === 2 && topPlane
        ? topPlane.transformPoint({ x: dx, y: dy })
        : { x: (dx - cx) / scale, y: (cy - dy) / scale };
      selectSegment(closest(current.segments, p.x, p.y));
    });
    view.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return;
      if (view === canvas && root.dataset.view === '3d') {
        if (e.key === 'ArrowLeft') yaw -= .12;
        else if (e.key === 'ArrowRight') yaw += .12;
        else if (e.key === 'ArrowUp') pitch = clamp(pitch + .08, .1, 1.25);
        else if (e.key === 'ArrowDown') pitch = clamp(pitch - .08, .1, 1.25);
        else return;
        dirty = true;
        render();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        selectSegment(index + (e.key === 'ArrowRight' ? 1 : -1));
      } else return;
      e.preventDefault();
    });
  }

  canvas.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.focus({ preventScroll: true });
    if (root.dataset.view !== '3d') return;
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
  });
  canvas.addEventListener('pointermove', e => {
    if (drag?.id !== e.pointerId) return;
    yaw += (e.clientX - drag.x) * .012;
    if (e.pointerType !== 'touch') pitch = clamp(pitch + (e.clientY - drag.y) * .008, .1, 1.25);
    drag.x = e.clientX;
    drag.y = e.clientY;
    dirty = true;
    render();
  });
  canvas.addEventListener('lostpointercapture', () => { drag = undefined; });

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    const source = event.target;
    if (!(source instanceof HTMLElement) || source instanceof HTMLSelectElement ||
        source.matches('input[type=number]') || source.isContentEditable) return;
    if (source !== document.body && !root.contains(source) && !trace.contains(source)) return;
    const view = trace.contains(source) ? plot : canvas;
    const rect = view.getBoundingClientRect();
    if (rect.bottom <= 0 || rect.top >= innerHeight) return;
    if (event.key === '+' || event.code === 'NumpadAdd') {
      event.preventDefault();
      if (!event.repeat) pauseAt(depth + 1);
    } else if (event.key.toLowerCase() === 'w' && source !== document.body && !event.repeat) {
      event.preventDefault();
      root.querySelector<HTMLAnchorElement>('a[href="#step-row"]')!.click();
    }
  });

  function navigate(hash: string) {
    play(false);
    if (hash === '#step-field') {
      show('2d');
      canvas.focus({ preventScroll: true });
    } else if (hash === '#step-row') inspect(3);
    else if (hash === '#source-title') inspect(1);
  }
  window.addEventListener('hashchange', () => navigate(location.hash));
  document.querySelectorAll<HTMLAnchorElement>('a[href="#step-field"],a[href="#step-row"],a[href="#source-title"]')
    .forEach(link => link.addEventListener('click', () => navigate(link.hash)));
  let interrupted = false;
  function stop() {
    interrupted = false;
    play(false);
  }
  onModalChange(covered => {
    if (covered) {
      interrupted = playing;
      const progress = elapsed;
      play(false);
      elapsed = progress;
    } else if (interrupted) {
      interrupted = false;
      play(true);
      wake();
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', stop);
  seek(depth);
  root.dataset.ready = '';
  trace.dataset.ready = '';
  navigate(location.hash);
  wake();
}

const root = document.querySelector<HTMLElement>('[data-venus]');
const trace = document.querySelector<HTMLElement>('[data-trace]');
if (root && trace) mount(root, trace);
