import { annotation, watchAnnotation } from './annotation';

/** One unscaled canvas crop per open lens. Drawing from the displayed WebP
 * avoids downloading a second copy or encoding hundreds of tiny frames. */
export function bindBoards(boards: NodeListOf<HTMLElement>) {
  if (!boards.length) return;
  let current: HTMLElement | null = null;
  let pinned = false;
  let openScrollY = 0;
  let close = () => {};
  let position = () => {};
  const dismiss = () => {
    if (current) close();
    current = null;
    pinned = false;
  };

  for (const board of boards) {
    const targets = Array.from(board.querySelectorAll<HTMLButtonElement>('.target'));
    const lens = board.querySelector<HTMLElement>('.lens')!;
    const dock = annotation(lens);
    const content = lens.querySelector<HTMLElement>('.pw-annotation-body')!;
    const canvas = lens.querySelector('canvas')!;
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;
    const index = board.querySelector<HTMLElement>('[data-index]')!;
    const exit = board.querySelector<HTMLButtonElement>('[data-dismiss]')!;
    const print = board.querySelector<HTMLElement>('.print')!;
    const tools = board.querySelector('figcaption')!;
    const picker = board.querySelector('select');
    const acts = board.dataset.study === 'functional'
      ? Array.from(board.closest('section')!.querySelectorAll<HTMLButtonElement>('[data-act]')) : [];
    let active: HTMLButtonElement | null = null;
    let openScrollX = 0;
    let tabStop = targets[0];
    let origin: HTMLElement | null = null;
    let dockAt: HTMLElement | null = null;

    function place(reuse = false) {
      if (dockAt && !lens.hidden && !dock(dockAt, board, tools, reuse)) dismiss();
    }

    function clear() {
      active?.classList.remove('active');
      active?.setAttribute('aria-pressed', 'false');
      origin?.removeAttribute('data-reading');
      origin = null;
      dockAt = null;
      active = null;
      lens.hidden = true;
      lens.removeAttribute('data-pinned');
      exit.disabled = true;
      index.textContent = '–';
      if (picker) picker.value = '';
    }

    function show(button: HTMLButtonElement, pin: boolean, anchor: HTMLElement = button) {
      const image = button.parentElement!.querySelector('img')!;
      if (current !== board) {
        dismiss();
        current = board;
        close = clear;
        position = place;
      }
      active?.classList.remove('active');
      active?.setAttribute('aria-pressed', 'false');
      origin?.removeAttribute('data-reading');
      origin = anchor;
      origin.setAttribute('data-reading', '');
      // Paging changes the focus return point, but keeps the original
      // dock. Only picking a new hotspot should move a pinned card.
      const paging = anchor === picker || anchor.hasAttribute('data-move');
      const reuse = pinned && pin && paging && !lens.hidden;
      if (!reuse) dockAt = paging ? tools : anchor;
      active = button;
      pinned = pin;
      exit.disabled = !pin;
      openScrollY = window.scrollY;
      button.classList.add('active');
      button.setAttribute('aria-pressed', String(pin));
      index.textContent = String(targets.indexOf(button) + 1).padStart(2, '0');
      if (picker) picker.value = String(targets.indexOf(button));
      // The arrows and picker also move along the enlarged portrait print.
      if (pin && print.scrollWidth > print.clientWidth) {
        const frame = print.getBoundingClientRect();
        const target = button.getBoundingClientRect();
        if (target.left < frame.left || target.right > frame.right) {
          print.scrollLeft += target.left + target.width / 2 - frame.left - frame.width / 2;
        }
      }
      openScrollX = print.scrollLeft;
      if (pin || button === document.activeElement) {
        tabStop.tabIndex = -1;
        button.tabIndex = 0;
        tabStop = button;
      }
      if (!image.complete || !image.naturalWidth) {
        // A reader may use the arrows before a lazy-loaded strip arrives.
        lens.hidden = true;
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

      lens.toggleAttribute('data-pinned', pin);
      lens.hidden = false;
      content.scrollTop = 0;
      place(reuse);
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
    print.addEventListener('scroll', () => {
      if (current !== board || print.scrollLeft === openScrollX) return;
      if (!pinned || Math.abs(print.scrollLeft - openScrollX) > 36) dismiss();
      else place();
    });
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
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      const target = targetOf(event);
      const to = event.key === 'Home' ? targets[0] : event.key === 'End' ? targets[targets.length - 1]
        : next(target ?? active,event.key === 'ArrowLeft' ? -1 : 1);
      if (event.target instanceof HTMLElement && event.target.hasAttribute('data-move')) {
        event.preventDefault();
        show(to, true, event.target);
        return;
      }
      if (!target) return;
      event.preventDefault();
      to.focus();
    });
    const closeAndReturn = () => {
      origin?.focus({preventScroll:true});
      dismiss();
    };
    exit.addEventListener('click', closeAndReturn);
    lens.querySelector('[data-card-close]')!.addEventListener('click', closeAndReturn);
    lens.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      closeAndReturn();
    });
    board.addEventListener('focusout', event => {
      if (current === board && (!pinned || event.relatedTarget) && !board.contains(event.relatedTarget as Node | null)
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
      act.addEventListener('blur', event => {
        if (origin === act && (!pinned || (event.relatedTarget && !board.contains(event.relatedTarget as Node)))) dismiss();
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
    if ((event.target as Element).closest('.lens[data-pinned]')) return;
    const button = (event.target as Element).closest('.target, [data-move], [data-act], [data-dismiss], [data-parasitism-board] select');
    if (!button || (!current?.contains(button) && !button.hasAttribute('data-act'))) dismiss();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && current && !document.querySelector('dialog[open]')) {
      event.preventDefault();
      dismiss();
    }
  });
  watchAnnotation(() => {
    if (!current) return;
    const anchor = document.querySelector<HTMLElement>('[data-reading]');
    const box = anchor?.getBoundingClientRect();
    if (!box || box.bottom <= 0 || box.top >= innerHeight ||
        (!anchor?.matches(':focus-visible') && Math.abs(scrollY - openScrollY) > 36)) return dismiss();
    position();
  });
}

/** Only explicit activation opens a volume. A pointer passing over the
 * drawing, or Tab moving across its hotspots, leaves the overview intact. */
export function bindAnatomy(root: HTMLElement) {
  const frame = root.querySelector<HTMLElement>('.explore')!;
  const paper = frame.querySelector<HTMLElement>('.drawing')!;
  const card = frame.querySelector<HTMLElement>('.stories')!;
  const stories = Array.from(card.querySelectorAll('article'));
  const layers = Array.from(paper.querySelectorAll<HTMLImageElement>('.cutout'));
  const hits = Array.from(paper.querySelectorAll<HTMLButtonElement>('.hit'));
  const controls = Array.from(frame.querySelectorAll<HTMLButtonElement>('.route button'));
  const overview = paper.querySelector<HTMLButtonElement>('.overview')!;
  const path = frame.querySelector<SVGPathElement>('.leader path')!;
  const dot = frame.querySelector<SVGCircleElement>('.leader circle')!;
  let active = -1;

  function connect() {
    if (active < 0) return;
    const layer = layers[active];
    const bounds = frame.getBoundingClientRect();
    const sheet = paper.getBoundingClientRect();
    const below = card.getBoundingClientRect().top >= sheet.bottom;
    const end = (below ? controls[active] : card).getBoundingClientRect();
    // offset sizes exclude the entrance animation. On narrow screens the
    // destination is the selected item in the strip immediately below.
    const x = sheet.left - bounds.left + layer.offsetLeft + layer.offsetWidth * (below ? .5 : 1);
    const y = sheet.top - bounds.top + layer.offsetTop + layer.offsetHeight * (below ? 1 : .5);
    const tx = end.left - bounds.left + (below ? end.width / 2 : 0);
    const ty = end.top - bounds.top + (below ? 0 : end.height / 2);
    const bend = below ? (y + ty) / 2 : (x + tx) / 2;
    path.setAttribute('d', below
      ? `M${x} ${y} C${x} ${bend} ${tx} ${bend} ${tx} ${ty}`
      : `M${x} ${y} C${bend} ${y} ${bend} ${ty} ${tx} ${ty}`);
    dot.setAttribute('cx', String(x));
    dot.setAttribute('cy', String(y));
  }

  function display(i: number) {
    active = i;
    root.classList.toggle('inspecting', active >= 0);
    if (i >= 0) overview.setAttribute('aria-describedby', stories[i].id);
    else overview.removeAttribute('aria-describedby');
    stories.forEach((story, n) => {
      story.classList.toggle('selected', n === i);
      layers[n].classList.toggle('selected', n === i);
      controls[n].setAttribute('aria-pressed', String(n === i));
    });
    connect();
  }

  function reset(restoreFocus: boolean) {
    const hit = hits[active];
    display(-1);
    if (restoreFocus) hit.focus({ preventScroll: true });
  }

  frame.addEventListener('click', event => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const hit = target.closest<HTMLElement>('[data-part]');
    if (overview.contains(target) || (hit && Number(hit.dataset.part) === active)) {
      reset(true);
      return;
    }
    if (!hit) return;
    const opening = active < 0;
    display(Number(hit.dataset.part));
    if (!opening) return;
    overview.focus({ preventScroll: true });

    // Keep the isolated study and the start of its text in the same view.
    const art = paper.getBoundingClientRect();
    const text = card.getBoundingClientRect();
    const top = Math.min(art.top, text.top);
    const bottom = Math.max(art.bottom, Math.min(text.bottom, text.top + 90));
    const delta = Math.min(top - 12, Math.max(0, bottom - innerHeight + 12));
    if (delta) window.scrollBy({ top:delta, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });
  frame.addEventListener('keydown', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    const cursor = active < 0 ? hits.indexOf(event.target as HTMLButtonElement) : active;
    if (cursor < 0) return;
    event.preventDefault();
    const step = event.key === 'ArrowLeft' ? -1 : 1;
    const to = event.key === 'Home' ? 0 : event.key === 'End' ? layers.length - 1 : (cursor + step + layers.length) % layers.length;
    if (active < 0) return hits[to].focus();
    display(to);
    if (event.target !== overview) controls[active].focus({ preventScroll: true });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && active >= 0 && !event.defaultPrevented && !document.querySelector('dialog[open]')) {
      reset(frame.contains(document.activeElement));
    }
  });
  const observer = new ResizeObserver(connect);
  [frame, paper, card, ...layers].forEach(element => observer.observe(element));
  root.classList.add('ready');
}
