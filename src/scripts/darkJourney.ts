import { clamp } from './motion';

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
  const hide = () => {
    current?.removeAttribute('data-open');
    current?.setAttribute('aria-expanded', 'false');
    current = null;
  };
  function position() {
    if (!current) return;
    const card = current.querySelector<HTMLElement>('.bubble')!;
    const box = current.getBoundingClientRect();
    const w = card.offsetWidth, h = card.offsetHeight, gap = 12;
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    if (box.bottom <= 0 || box.top >= vh) return hide();

    // Prefer a free side, then the larger vertical opening on narrow screens.
    const right = box.right + gap, left = box.left - gap - w;
    let x = (box.left + box.right - w) / 2;
    let y = (box.top + box.bottom - h) / 2;
    if (right + w <= vw - gap) x = right;
    else if (left >= gap) x = left;
    else y = box.top > vh - box.bottom ? box.top - h - gap : box.bottom + gap;
    card.style.left = clamp(x, gap, vw - w - gap) + 'px';
    card.style.top = clamp(y, gap, vh - h - gap) + 'px';
  }
  function show(target: HTMLElement) {
    if (current !== target) hide();
    current = target;
    position();
    current?.setAttribute('data-open', '');
    current?.setAttribute('aria-expanded', 'true');
  }

  document.querySelectorAll<HTMLElement>('[data-lens]').forEach(target => {
    target.hidden = false;
    target.setAttribute('aria-expanded', 'false');
    target.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse') show(target);
    });
    target.addEventListener('pointerleave', e => {
      if (e.pointerType === 'mouse' && current === target) hide();
    });
    target.addEventListener('focus', () => {
      if (target.matches(':focus-visible')) {
        target.scrollIntoView({ block:'nearest', behavior:'instant' });
        show(target);
      }
    });
    target.addEventListener('blur', () => {
      if (current === target) hide();
    });
    target.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      if (current === target) hide();
      else show(target);
    });
  });
  document.addEventListener('pointerdown', e => {
    if (current && !current.contains(e.target as Node)) hide();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') hide();
  });
  window.addEventListener('resize', position);
  window.addEventListener('scroll', position, { passive:true });
}

const cast = document.querySelector<HTMLElement>('[data-cast]');
const translation = document.getElementById('step-translation');
if (cast && translation) {
  initPlates(cast, translation);
  initLenses();
}
