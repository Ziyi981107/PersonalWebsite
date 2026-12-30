import { clamp } from './motion';

const pad = 12;

// A page scroll, browser chrome change and visual viewport resize can all
// describe the same gesture. Measure at most once per paint.
export function watchAnnotation(update: () => void) {
  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      update();
    });
  }
  for (const viewport of [window, window.visualViewport]) {
    viewport?.addEventListener('resize', schedule);
    viewport?.addEventListener('scroll', schedule, { passive:true });
  }
  document.fonts.ready.then(schedule);
}

// One natural size per card and viewport. Pagination changes the crop, not
// the frame. Scroll the content inside the frame on very short screens.
export function annotation(card: HTMLElement) {
  const content = card.querySelector<HTMLElement>('.pw-annotation-body')!;
  const media = content.querySelector<HTMLElement>('img,canvas')!;
  let size: { width:number; height:number; caption:number; key:string } | undefined;
  document.fonts.ready.then(() => { size = undefined; });

  const syncScroll = () => {
    content.tabIndex = card.hasAttribute('data-pinned') && content.scrollHeight > content.clientHeight ? 0 : -1;
  };

  return (target: Element, drawing: Element, tools?: Element, reuse = false) => {
    if (reuse && size) {
      // The sheet can auto-pan beneath a pinned card during pagination.
      // Keep the screen rectangle. Only the new caption may need scrolling.
      syncScroll();
      return true;
    }
    const view = window.visualViewport;
    const left = (view?.offsetLeft ?? 0) + pad;
    const top = (view?.offsetTop ?? 0) + pad;
    const available = Math.min(document.documentElement.clientWidth, view?.width ?? innerWidth) - pad * 2;
    const right = left + available;
    const bottom = top + (view?.height ?? innerHeight) - pad * 2;
    const board = drawing.getBoundingClientRect();
    const hit = target.getBoundingClientRect();
    const bar = tools?.getBoundingClientRect();
    const key = `${available}/${innerHeight}/${innerWidth}`;
    if (!size || size.key !== key) {
      card.style.maxWidth = `${available}px`;
      card.style.removeProperty('height');
      card.style.removeProperty('--media-room');
      const height = card.offsetHeight;
      const note = content.querySelector<HTMLElement>('[aria-live]');
      const caption = note ? note.offsetHeight + 2 : height - media.offsetHeight;
      size = { width:card.offsetWidth, height, caption, key };
    }
    const {width, height, caption} = size;
    // The arrows, close and select form one protected strip, including when
    // the initial activation was on the drawing rather than the strip.
    const strip = bar && new DOMRect(board.left, bar.top, board.width, board.bottom - bar.top);
    const anchor = strip && tools === target ? strip : hit;
    const cx = (anchor.left + anchor.right) / 2;
    const cy = (anchor.top + anchor.bottom) / 2;
    function dock(box: DOMRect) {
      if (box.right + pad + width <= right) return { x:box.right + pad, edge:cy, side:'beside', room:bottom - top };
      if (box.left - pad - width >= left) return { x:box.left - width - pad, edge:cy, side:'beside', room:bottom - top };
      const above = box.top - pad - top, below = bottom - box.bottom - pad;
      const down = below >= above;
      return { x:cx - width / 2, edge:down ? box.bottom + pad : box.top - pad,
        side:down ? 'below' : 'above', room:Math.max(above,below) };
    }
    const visibleStrip = strip && strip.bottom > top && strip.top < bottom;
    const protectedBox = (box: DOMRect) => {
      if (!visibleStrip) return box;
      const x = Math.min(box.left, strip.left), y = Math.min(box.top, strip.top);
      return new DOMRect(x, y, Math.max(box.right, strip.right) - x, Math.max(box.bottom, strip.bottom) - y);
    };
    let spot = dock(board);
    if (spot.room < Math.min(height, caption + 120) || !drawing.contains(target)) {
      spot = dock(protectedBox(anchor));
      if (visibleStrip && anchor.bottom < strip.top) {
        const gap = strip.top - anchor.bottom - 2 * pad;
        if (gap > spot.room) spot = { x:cx - width / 2, edge:anchor.bottom + pad, side:'below', room:gap };
      }
      // A full-height cutout can exceed the visual viewport after pinch
      // zoom. In that case preserve the touch centre and the entire toolbar.
      if (spot.room < 72 && anchor !== strip) {
        spot = dock(protectedBox(new DOMRect(cx - 20, cy - 20, 40, 40)));
      }
    }
    const room = Math.min(spot.room, bottom - top, height);
    if (room < 48) return false;
    card.style.setProperty('--media-room', `${Math.max(80, Math.floor(room - caption))}px`);
    card.style.height = `${Math.floor(room)}px`;
    // Resolve the final box *after* constraining the media. In particular,
    // an upward dock must meet its anchor rather than using the old height.
    const finalHeight = card.offsetHeight;
    const y = spot.edge - (spot.side === 'above' ? finalHeight : spot.side === 'beside' ? finalHeight / 2 : 0);
    card.style.left = `${clamp(spot.x, left, Math.max(left, right - width))}px`;
    card.style.top = `${clamp(y, top, Math.max(top, bottom - finalHeight))}px`;
    syncScroll();
    return true;
  };
}
