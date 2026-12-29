/** One unscaled canvas crop per open lens. Drawing from the displayed WebP
 * avoids downloading a second copy or encoding hundreds of tiny frames. */
export function bindBoards(boards: NodeListOf<HTMLElement>) {
  if (!boards.length) return;
  let current: HTMLElement | null = null;
  let pinned = false;
  let close = () => {};
  const dismiss = () => {
    if (current) close();
    current = null;
    pinned = false;
  };

  for (const board of boards) {
    const targets = Array.from(board.querySelectorAll<HTMLButtonElement>('.target'));
    const lens = board.querySelector<HTMLElement>('.lens')!;
    const canvas = lens.querySelector('canvas')!;
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;
    const index = board.querySelector<HTMLElement>('[data-index]')!;
    const film = !!board.dataset.reel;
    let active: HTMLButtonElement | null = null;
    let tabStop = targets[0];

    function clear() {
      active?.classList.remove('active');
      active?.setAttribute('aria-pressed', 'false');
      active = null;
      lens.hidden = true;
      index.textContent = '–';
    }

    function show(button: HTMLButtonElement, pin: boolean) {
      const image = button.parentElement!.querySelector('img')!;
      if (current !== board) {
        dismiss();
        current = board;
        close = clear;
      }
      active?.classList.remove('active');
      active?.setAttribute('aria-pressed', 'false');
      active = button;
      pinned = pin;
      button.classList.add('active');
      button.setAttribute('aria-pressed', String(pin));
      index.textContent = String(targets.indexOf(button) + 1).padStart(2, '0');
      if (pin || button === document.activeElement) {
        tabStop.tabIndex = -1;
        button.tabIndex = 0;
        tabStop = button;
      }
      lens.hidden = true;
      if (!image.complete || !image.naturalWidth) {
        // A reader may use the arrows before a lazy-loaded strip arrives.
        image.loading = 'eager';
        return;
      }

      const [x,y,w,h] = button.dataset.crop!.split(' ').map(Number);
      canvas.width = w;
      canvas.height = h;
      ctx!.drawImage(image, x, y, w, h, 0, 0, w, h);
      lens.querySelector('strong')!.textContent = button.getAttribute('aria-label');
      lens.querySelector('span')!.textContent = button.dataset.note ?? '';

      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const box = button.getBoundingClientRect();
      const width = film ? box.width * 2.25 : Math.min(540, Math.max(310, w));
      const caption = film ? 60 : 130;
      const size = Math.min(width, vw - 26, Math.max(48, vh - caption - 28) * w / h);
      canvas.style.width = `${size}px`;
      lens.style.width = `${Math.max(film ? 174 : 290, size) + 2}px`;
      lens.hidden = false;

      // Keep the active mark clickable. Prefer the side with more space and
      // clamp both axes when the board fills the viewport.
      const lw = lens.offsetWidth;
      const lh = lens.offsetHeight;
      let left = box.left + (box.width - lw) / 2;
      let top = box.top + (box.height - lh) / 2;
      if (box.right + lw + 28 <= vw) left = box.right + 16;
      else if (box.left >= lw + 28) left = box.left - lw - 16;
      else top = box.top > vh - box.bottom ? box.top - lh - 16 : box.bottom + 16;
      lens.style.left = `${Math.max(12, Math.min(left, vw - lw - 12))}px`;
      lens.style.top = `${Math.max(12, Math.min(top, vh - lh - 12))}px`;
    }

    const next = (from: HTMLButtonElement | null, delta: number) => {
      const i = from ? targets.indexOf(from) : delta > 0 ? -1 : 0;
      return targets[(i + delta + targets.length) % targets.length];
    };
    for (const image of board.querySelectorAll('img')) {
      image.addEventListener('load', () => {
        if (active && image.parentElement === active.parentElement) show(active, pinned);
      });
    }
    // A board is one Tab stop, including when the lens was closed with Esc.
    const targetOf = (event: Event) => (event.target as Element).closest<HTMLButtonElement>('.target');
    board.addEventListener('pointerover', event => {
      const target = targetOf(event);
      if (target && event.pointerType === 'mouse' && !pinned) show(target, false);
    });
    board.addEventListener('pointerout', event => {
      if (active && active === event.target && !pinned) dismiss();
    });
    board.addEventListener('focusin', event => {
      const target = targetOf(event);
      if (target?.matches(':focus-visible')) show(target, false);
    });
    board.addEventListener('click', event => {
      const target = targetOf(event);
      const move = (event.target as HTMLElement).dataset.move;
      if (move) show(next(active, Number(move)), true);
      else if (target && target === active && pinned) dismiss();
      else if (target) show(target, true);
    });
    board.addEventListener('keydown', event => {
      const target = targetOf(event);
      if (!target || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
      event.preventDefault();
      next(target, event.key === 'ArrowLeft' ? -1 : 1).focus();
    });
    board.addEventListener('focusout', event => {
      if (current === board && !board.contains(event.relatedTarget as Node | null)) dismiss();
    });
    board.querySelector<HTMLElement>('.paging')!.hidden = false;
    board.classList.add('ready');
  }

  document.addEventListener('pointerdown', event => {
    const button = (event.target as Element).closest('.target, [data-move]');
    if (!button || !current?.contains(button)) dismiss();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') dismiss();
  });
  window.addEventListener('resize', dismiss);
  window.addEventListener('scroll', dismiss, { passive: true });
}
