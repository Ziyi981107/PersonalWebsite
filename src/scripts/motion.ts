const media = matchMedia('(prefers-reduced-motion: reduce)');
export const reduceMotion = () => media.matches;
export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

// Native dialogs have a close event, but older engines have no opening event.
// Watch only their open attributes, including transitions between two dialogs.
export function onModalChange(change: (covered: boolean) => void) {
  let covered = false;
  const sync = () => {
    const open = !!document.querySelector('dialog[open]');
    if (open !== covered) change(covered = open);
  };
  const observer = new MutationObserver(sync);
  document.querySelectorAll('dialog').forEach(dialog => observer.observe(dialog, { attributeFilter:['open'] }));
  document.addEventListener('close', sync, true);
  document.addEventListener('introchange', sync);
  sync();
}

export function fit(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const ratio = Math.min(2, devicePixelRatio);
  if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { w, h };
}

// Rendering is demand driven. A scene can sleep until its next input or resize.
export function scene(canvas: HTMLCanvasElement, draw: (dt:number, time:number) => boolean) {
  let id = 0, last = 0, visible = false;
  function frame(time:number) {
    id = 0;
    if (!visible || document.hidden || document.querySelector('dialog[open]')) {
      last = 0;
      return;
    }
    const again = draw(last ? Math.min(.05, (time - last) / 1000) : 0, time);
    last = time;
    if (again) wake();
  }
  function wake() {
    if (!id && visible) id = requestAnimationFrame(frame);
  }
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) last = 0;
    wake();
  });
  const resize = new ResizeObserver(wake);
  view.observe(canvas);
  resize.observe(canvas);
  document.fonts.ready.then(wake);
  const events = new AbortController();
  for (const name of ['visibilitychange','introchange']) {
    document.addEventListener(name,wake,{ signal: events.signal });
  }
  document.addEventListener('close', wake, { capture:true, signal:events.signal });
  media.addEventListener('change',wake,{ signal: events.signal });
  window.addEventListener('pagehide', e => {
    cancelAnimationFrame(id);
    id = 0;
    if (!e.persisted) {
      view.disconnect();
      resize.disconnect();
      events.abort();
    }
  });
  window.addEventListener('pageshow',wake);
  return wake;
}
