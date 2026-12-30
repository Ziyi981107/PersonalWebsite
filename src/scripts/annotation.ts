import { clamp } from './motion';

/** Dock outside the drawing first. If it fills the screen, keep the active
 * detail clear and shrink the illustration before sacrificing any text. */
export function placeAnnotation(card: HTMLElement, target: Element, drawing: Element, tools?: Element) {
  const view = window.visualViewport;
  const pad = 12;
  const left = (view?.offsetLeft ?? 0) + pad;
  const top = (view?.offsetTop ?? 0) + pad;
  const right = left + Math.min(document.documentElement.clientWidth, view?.width ?? innerWidth) - pad * 2;
  const bottom = top + (view?.height ?? innerHeight) - pad * 2;
  const board = drawing.getBoundingClientRect();
  // Page arrows and a component picker act as one control surface. Dock
  // against the whole strip, regardless of which key the reader last used.
  const bar = tools?.getBoundingClientRect();
  const hit = bar ? new DOMRect(board.left, bar.top, board.width, board.bottom - bar.top) : target.getBoundingClientRect();
  card.style.maxWidth = `${right - left}px`;
  card.style.maxHeight = `${bottom - top}px`;
  card.style.removeProperty('--media-room');
  const width = card.offsetWidth;
  const height = card.scrollHeight + 2;
  const media = card.querySelector('img,canvas')!.getBoundingClientRect().height;
  const note = card.querySelector<HTMLElement>('[aria-live]');
  const caption = note ? note.getBoundingClientRect().height + 2 : height - media;
  const x = (hit.left + hit.right - width) / 2;
  const y = (hit.top + hit.bottom - height) / 2;

  function dock(box: DOMRect, compact: boolean) {
    if (box.right + pad + width <= right) return { x:box.right + pad, y, room:bottom - top };
    if (box.left - pad - width >= left) return { x:box.left - pad - width, y, room:bottom - top };
    const above = box.top - pad - top, below = bottom - box.bottom - pad;
    const room = Math.max(above,below);
    const readable = Math.min(height, caption + Math.min(180, media * .65));
    if (!compact && room < height && (!bar || room < readable)) return;
    // Use spare space below the tools before borrowing from the drawing.
    const down = below >= above || (!!bar && below >= readable);
    return { x, y:down ? box.bottom + pad : box.top - pad - Math.min(height,above), room:down ? below : above };
  }
  const spot = dock(board,false) ?? dock(hit,true)!;
  if (spot.room < height) card.style.setProperty('--media-room', `${Math.max(32,spot.room-caption)}px`);
  card.style.left = `${clamp(spot.x,left,Math.max(left,right-width))}px`;
  card.style.top = `${clamp(spot.y,top,Math.max(top,bottom-card.offsetHeight))}px`;
}
