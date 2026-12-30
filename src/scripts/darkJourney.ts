import { annotation, watchAnnotation } from './annotation';

// Inactive cards stay in the grid for sizing. Inert also removes their controls
// from keyboard navigation and their duplicate text from the accessibility tree.
function initPlates(cast: HTMLElement, translation: HTMLElement) {
  const people = cast.querySelectorAll('button');
  const profiles = document.querySelectorAll<HTMLElement>('[data-pilgrim], [data-network]');
  const machines = translation.querySelector<HTMLElement>('[data-machines]')!;
  const parts = translation.querySelector<HTMLElement>('[data-parts]')!;
  const banks = parts.querySelectorAll<HTMLElement>('[data-bank]');
  const readings = translation.querySelectorAll<HTMLElement>('[data-reading]');
  const marker = translation.querySelector<HTMLElement>('[data-locator]')!;
  const viewport = marker.closest<HTMLElement>('.viewport')!;
  const detail = translation.querySelector<HTMLElement>('[data-detail]')!;

  function locate(selected: HTMLButtonElement) {
    const x = selected.dataset.x + '%';
    const y = selected.dataset.y + '%';
    marker.style.left = x;
    marker.style.top = y;
    // A magnified key can otherwise leave the selected assembly off screen.
    if (viewport.scrollWidth > viewport.clientWidth) {
      viewport.scrollLeft = marker.offsetLeft - viewport.clientWidth/2;
      viewport.scrollTop = marker.offsetTop - viewport.clientHeight/2;
    }
    detail.style.setProperty('--x', x);
    detail.style.setProperty('--y', y);
    parts.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button === selected)));
    readings.forEach(card => card.inert = card.dataset.reading !== selected.dataset.part);
  }

  function focusOn(index: number) {
    people.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    profiles.forEach((card, i) => card.inert = i !== index);

    // Only two pilgrims have numbered assemblies. Keep the last inspection
    // intact when tracing a different pilgrim or opening the complete network.
    const bank = Array.from(banks).find(group => Number(group.dataset.bank) === index);
    if (!bank) return;
    machines.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.machine) === index));
    });
    banks.forEach(group => group.inert = group !== bank);
    locate(bank.querySelector('button')!);
  }

  people.forEach((button, i) => button.addEventListener('click', () => focusOn(i)));
  machines.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => focusOn(Number(button.dataset.machine)));
  });
  parts.querySelectorAll('button').forEach(button => button.addEventListener('click', () => locate(button)));
  focusOn(0);
  cast.hidden = machines.hidden = parts.hidden = marker.hidden = detail.hidden = false;
}

function initLenses() {
  let current: HTMLElement | null = null;
  let card: HTMLElement | null = null;
  let pinned = false;
  let openedAt = 0;
  const frames = Array.from(document.querySelectorAll<HTMLElement>('[data-lens]'));
  const cards = frames.map(frame => document.getElementById(frame.getAttribute('aria-controls')!)!);
  const docks = cards.map(annotation);
  const hide = () => {
    current?.removeAttribute('data-open');
    current?.setAttribute('aria-expanded', 'false');
    if (card) {
      card.hidden = true;
      card.removeAttribute('data-pinned');
    }
    card = null;
    current = null;
    pinned = false;
  };
  function position() {
    if (!current) return;
    const box = current.getBoundingClientRect();
    if (box.bottom <= 0 || box.top >= innerHeight ||
        (!current.matches(':focus-visible') && Math.abs(scrollY - openedAt) > 36)) return hide();
    if (!docks[frames.indexOf(current)](current,current.parentElement!)) hide();
  }
  function show(i: number, pin = false) {
    const target = frames[i];
    if (current !== target) hide();
    current = target;
    card = cards[i];
    pinned = pin;
    openedAt = scrollY;
    card.hidden = false;
    card.toggleAttribute('data-pinned', pin);
    card.querySelector('.pw-annotation-body')!.scrollTop = 0;
    current.setAttribute('data-open', '');
    current.setAttribute('aria-expanded', 'true');
    position();
  }

  function closeAndReturn() {
    current?.focus({ preventScroll:true });
    hide();
  }
  frames.forEach((target,i) => {
    target.hidden = false;
    target.setAttribute('aria-expanded', 'false');
    target.addEventListener('pointerenter', e => {
      if (!pinned && e.pointerType === 'mouse') show(i);
    });
    target.addEventListener('pointerleave', e => {
      if (!pinned && e.pointerType === 'mouse' && current === target && !target.matches(':focus-visible')) hide();
    });
    target.addEventListener('focus', () => {
      if (current !== target && target.matches(':focus-visible')) {
        target.scrollIntoView({ block:'nearest', behavior:'instant' });
        show(i);
      }
    });
    cards[i].querySelector('[data-card-close]')!.addEventListener('click', closeAndReturn);
    target.addEventListener('blur', event => {
      if (current === target && !pinned && !cards[i].contains(event.relatedTarget as Node | null)) hide();
    });
    target.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      if (current === target && pinned) hide();
      else show(i, true);
    });
    target.addEventListener('keydown', event => {
      if (event.ctrlKey || event.altKey || event.metaKey) return;
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const index = (i + (event.key === 'ArrowRight' ? 1 : -1) + frames.length) % frames.length;
      frames[index].focus();
    });
  });
  document.addEventListener('pointerdown', e => {
    if (current && !current.contains(e.target as Node) && !card?.contains(e.target as Node)) hide();
  });
  document.addEventListener('focusin', event => {
    if (current && event.target !== current && !card?.contains(event.target as Node)) hide();
  });
  document.addEventListener('keydown', e => {
    if (current && e.key === 'Escape' && !document.querySelector('dialog[open]')) {
      e.preventDefault();
      closeAndReturn();
    }
  });
  watchAnnotation(position);
}

const cast = document.querySelector<HTMLElement>('[data-cast]');
const translation = document.getElementById('step-translation');
if (cast && translation) {
  initPlates(cast, translation);
  initLenses();
}
