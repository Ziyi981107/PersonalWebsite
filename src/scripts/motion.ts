const media = matchMedia('(prefers-reduced-motion: reduce)');
export const reduceMotion = () => media.matches;
export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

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

// Repaint sleeping scenes too (paused knot or reduced motion).
export function onThemeChange(update: () => void) {
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  window.addEventListener('pagehide', e => { if (!e.persisted) observer.disconnect(); });
}

// Rendering is demand driven. A scene can sleep until its next input or resize.
export function scene(canvas: HTMLCanvasElement, draw: (dt:number, time:number) => boolean) {
  let id = 0, last = 0, visible = false;
  function frame(time:number) {
    id = 0;
    if (!visible || document.hidden || document.querySelector('#intro[open]')) {
      last = 0;
      return;
    }
    const again = draw(Math.min(.05, (time - last) / 1000), time);
    last = time;
    if (again) wake();
  }
  function wake() {
    if (!id && visible) id = requestAnimationFrame(frame);
  }
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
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
