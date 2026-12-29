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
    const picker = board.querySelector('select');
    const acts = board.dataset.study === 'functional'
      ? Array.from(board.closest('section')!.querySelectorAll<HTMLButtonElement>('[data-act]')) : [];
    let active: HTMLButtonElement | null = null;
    let tabStop = targets[0];
    let origin: HTMLElement | null = null;

    function clear() {
      active?.classList.remove('active');
      active?.setAttribute('aria-pressed', 'false');
      origin?.removeAttribute('data-reading');
      origin = null;
      active = null;
      lens.hidden = true;
      index.textContent = '–';
      if (picker) picker.value = '';
    }

    function show(button: HTMLButtonElement, pin: boolean, anchor: HTMLElement = button) {
      const image = button.parentElement!.querySelector('img')!;
      if (current !== board) {
        dismiss();
        current = board;
        close = clear;
      }
      active?.classList.remove('active');
      active?.setAttribute('aria-pressed', 'false');
      origin?.removeAttribute('data-reading');
      origin = anchor;
      origin.setAttribute('data-reading', '');
      active = button;
      pinned = pin;
      button.classList.add('active');
      button.setAttribute('aria-pressed', String(pin));
      index.textContent = String(targets.indexOf(button) + 1).padStart(2, '0');
      if (picker) picker.value = String(targets.indexOf(button));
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
      if (board.dataset.study === 'functional') canvas.style.clipPath = button.style.getPropertyValue('--shape');
      lens.querySelector('strong')!.textContent = button.getAttribute('aria-label');
      lens.querySelector('span')!.textContent = button.dataset.note ?? '';

      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const box = anchor.getBoundingClientRect();
      // Use a common reading width, independent of the thumbnail's grid.
      // Measure translated copy after wrapping so a tall portrait still fits.
      const axisWidth = Math.min(540, vw - 26);
      const width = film ? Math.round(axisWidth * 0.92)
        : picker ? Math.min(380, axisWidth)
        : Math.min(axisWidth, Math.max(320, w));
      lens.style.width = `${width + 2}px`;
      lens.hidden = false;
      const caption = lens.querySelector('div')!.offsetHeight;
      const size = Math.min(width, Math.max(1, vh - caption - 28) * w / h);
      canvas.style.width = `${size}px`;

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
        if (active && image.parentElement === active.parentElement) show(active, pinned, origin ?? active);
      });
    }
    // A board is one Tab stop, including when the lens was closed with Esc.
    const targetOf = (event: Event) => (event.target as Element).closest<HTMLButtonElement>('.target');
    // Scrolling a focused detail into view fires pointerover under a
    // stationary mouse. Only actual pointer motion should take over.
    board.addEventListener('pointermove', event => {
      const target = targetOf(event);
      if (target && target !== active && event.pointerType === 'mouse' && !pinned) show(target, false);
    });
    board.addEventListener('pointerout', event => {
      if (active && active === event.target && !pinned && !active.matches(':focus-visible')) dismiss();
    });
    board.addEventListener('focusin', event => {
      const target = targetOf(event);
      if (target?.matches(':focus-visible') && (active !== target || !pinned)) show(target, false);
    });
    board.addEventListener('click', event => {
      const target = targetOf(event);
      const move = (event.target as HTMLElement).dataset.move;
      if (move) show(next(active, Number(move)), true, event.target as HTMLElement);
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
      if (current === board && !board.contains(event.relatedTarget as Node | null)
        && !acts.includes(event.relatedTarget as HTMLButtonElement)) dismiss();
    });
    if (picker) {
      picker.hidden = false;
      picker.addEventListener('change', () => {
        if (picker.value === '') dismiss();
        else show(targets[Number(picker.value)], true, picker);
      });
    }
    acts.forEach((act, i) => {
      act.addEventListener('pointerenter', event => {
        if (!pinned && event.pointerType === 'mouse') show(targets[i], false, act);
      });
      act.addEventListener('pointerleave', () => {
        if (!pinned && origin === act) dismiss();
      });
      act.addEventListener('focus', () => {
        if (act.matches(':focus-visible')) show(targets[i], false, act);
      });
      act.addEventListener('blur', () => {
        if (origin === act) dismiss();
      });
      act.addEventListener('click', () => {
        if (pinned && origin === act) dismiss();
        else show(targets[i], true, act);
      });
    });
    board.querySelector<HTMLElement>('.paging')!.hidden = false;
    board.classList.add('ready');
  }

  document.addEventListener('pointerdown', event => {
    const button = (event.target as Element).closest('.target, [data-move], [data-act], [data-parasitism-board] select');
    if (!button || (!current?.contains(button) && !button.hasAttribute('data-act'))) dismiss();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') dismiss();
  });
  window.addEventListener('resize', dismiss);
  window.addEventListener('scroll', () => {
    const focus = document.activeElement;
    if (focus?.matches('[data-reading]:focus-visible')) {
      const box = focus.getBoundingClientRect();
      if (box.bottom > 0 && box.top < innerHeight) return;
    }
    dismiss();
  }, { passive: true });
}

/** The original drawing stays put. Only a transparent, non-interactive
 * cutout moves to the foreground, so it cannot steal a neighbouring hit. */
export function bindAnatomy(root: HTMLElement) {
  const frame = root.querySelector<HTMLElement>('.explore')!;
  const card = frame.querySelector<HTMLElement>('.stories')!;
  const stories = Array.from(card.querySelectorAll('article'));
  const layers = Array.from(frame.querySelectorAll<HTMLElement>('.cutout'));
  const controls = frame.querySelectorAll<HTMLButtonElement>('button[data-part]');
  const paths = frame.querySelectorAll<SVGPathElement>('.leader path');
  let pinned = -1;
  let active = -1;

  function connect() {
    if (active < 0) return;
    const layer = layers[active];
    const bounds = frame.getBoundingClientRect();
    const end = card.getBoundingClientRect();
    // Layout dimensions ignore the brief lift animation. All coordinates
    // are local to the overlay, including when the card wraps below.
    const paper = layer.parentElement!.getBoundingClientRect();
    const below = end.top >= paper.bottom;
    const x = paper.left - bounds.left + layer.offsetLeft + (below ? 0 : layer.offsetWidth/2);
    const y = paper.top - bounds.top + layer.offsetTop + (below ? layer.offsetHeight/2 : 0);
    const tx = end.left - bounds.left + (below ? end.width/2 : -4);
    const ty = end.top - bounds.top + (below ? -4 : end.height/2);
    const bend = (tx + x) / 2;
    const d = below
      ? `M${x} ${y} L${tx} ${ty} m-6 -9 l6 9 6 -9`
      : `M${x} ${y} C${bend} ${y} ${bend} ${ty} ${tx} ${ty} m-9 -6 l9 6 -9 6`;
    paths.forEach(path => path.setAttribute('d', d));
  }

  function display(i: number) {
    active = i;
    root.classList.toggle('inspecting', i >= 0);
    const selected = Math.max(0, i);
    stories.forEach((story, n) => {
      story.classList.toggle('selected', n === selected);
      layers[n].classList.toggle('selected', n === i);
    });
    controls.forEach(button => {
      const n = Number(button.dataset.part);
      button.classList.toggle('selected', n === selected);
      button.setAttribute('aria-pressed', String(n === pinned));
    });
    connect();
  }

  const target = (node: EventTarget | null) => node instanceof Element
    ? node.closest<HTMLElement>('[data-part]') : null;
  const reset = () => {
    pinned = -1;
    display(-1);
  };
  frame.addEventListener('pointerover', event => {
    const hit = target(event.target);
    if (event.pointerType === 'mouse' && hit) display(Number(hit.dataset.part));
  });
  frame.addEventListener('pointerout', event => {
    if (event.pointerType === 'mouse' && target(event.target) && !target(event.relatedTarget)) display(pinned);
  });
  frame.addEventListener('focusin', event => {
    const hit = target(event.target);
    if (hit?.matches(':focus-visible')) display(Number(hit.dataset.part));
  });
  frame.addEventListener('focusout', event => {
    if (!frame.contains(event.relatedTarget as Node | null)) display(pinned);
  });
  frame.addEventListener('click', event => {
    const hit = target(event.target);
    if (!hit) return;
    const i = Number(hit.dataset.part);
    pinned = pinned === i ? -1 : i;
    display(pinned);
    if (pinned < 0 || event.detail === 0) return;
    // On a phone the list can be a screen below the drawing. Bring the
    // cutout and its caption together without moving any content in flow.
    const art = layers[i].parentElement!.getBoundingClientRect();
    const text = card.getBoundingClientRect();
    if (text.top < art.bottom) return;
    const top = art.top + layers[i].offsetTop - layers[i].offsetHeight/2;
    const bottom = text.top + 84;
    const delta = Math.min(top - 12, Math.max(0, bottom - innerHeight + 12));
    if (delta) window.scrollBy({ top:delta, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });
  document.addEventListener('pointerdown', event => {
    if (active >= 0 && !frame.contains(event.target as Node)) reset();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && active >= 0) reset();
  });
  const observer = new ResizeObserver(connect);
  [frame, card, ...layers].forEach(element => observer.observe(element));
  root.classList.add('ready');
  display(-1);
}
