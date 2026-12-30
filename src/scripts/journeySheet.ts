// Keep the actual sheet as the only image on the page. A link still opens
// the corresponding study when scripting or a native dialog is unavailable.
export function bindSheet(sheet: HTMLElement) {
  const viewport = sheet.querySelector<HTMLElement>('.viewport')!;
  const image = viewport.querySelector('img')!;
  const links = Array.from(viewport.querySelectorAll<SVGAElement>('[data-object]'));
  const zoom = sheet.querySelector<HTMLButtonElement>('[data-zoom]')!;
  const dialog = sheet.querySelector('dialog')!;
  const canvas = dialog.querySelector('canvas')!;
  const ctx = canvas.getContext('2d');
  if (!ctx || !dialog.showModal) return;
  const title = dialog.querySelector('strong')!;
  const engraving = dialog.querySelector<HTMLElement>('[data-engraving]')!;
  const source = dialog.querySelector<HTMLButtonElement>('[data-mode="source"]')!;
  const art = dialog.querySelector<HTMLButtonElement>('[data-mode="art"]')!;
  const artLabel = art.textContent;
  const picker = sheet.querySelector<HTMLSelectElement>('[data-object-picker]')!;
  const view = sheet.querySelector<HTMLButtonElement>('[data-object-view]')!;
  const position = dialog.querySelector<HTMLElement>('[data-position]')!;
  const specimen = dialog.querySelector<HTMLElement>('.specimen')!;
  let current = 0;
  let showWhenReady = true;
  let opener: SVGAElement | HTMLButtonElement | null = null;

  function locate() {
    if (!viewport.classList.contains('enlarged')) return;
    const frame = viewport.getBoundingClientRect();
    const hit = links[current].getBoundingClientRect();
    if (hit.left < frame.left || hit.right > frame.left + viewport.clientWidth)
      viewport.scrollLeft += hit.left + hit.width/2 - frame.left - viewport.clientWidth/2;
    if (hit.top < frame.top || hit.bottom > frame.top + viewport.clientHeight)
      viewport.scrollTop += hit.top + hit.height/2 - frame.top - viewport.clientHeight/2;
  }
  function select(index: number) {
    current = (index + links.length) % links.length;
    picker.value = String(current);
    view.disabled = false;
    links.forEach((link,i) => {
      link.tabIndex = current === i ? 0 : -1;
      link.toggleAttribute('data-selected', current === i);
    });
    locate();
  }

  zoom.hidden = false;
  zoom.addEventListener('click', () => {
    const enlarged = viewport.classList.toggle('enlarged');
    zoom.setAttribute('aria-pressed', String(enlarged));
    // Pan the same drawing to the start of the key without moving the page.
    const first = sheet.dataset.sheet === 'analysis';
    viewport.scrollLeft = enlarged && !first ? image.width * .54 : 0;
    viewport.scrollTop = enlarged && first ? image.height * .605 : 0;
    if (!view.disabled) locate();
  });

  function reveal(show: boolean) {
    dialog.toggleAttribute('data-revealed', show);
    source.setAttribute('aria-pressed', String(!show));
    art.setAttribute('aria-pressed', String(show));
  }

  function drawSource() {
    const path = links[current].querySelector('path')!;
    const { x, y, width, height } = path.getBBox();
    canvas.width = width;
    canvas.height = height;
    if (!image.complete || !image.naturalWidth) {
      image.loading = 'eager';
      source.setAttribute('aria-disabled', 'true');
      return;
    }
    source.removeAttribute('aria-disabled');
    ctx!.translate(-x, -y);
    ctx!.clip(new Path2D(path.getAttribute('d')!));
    ctx!.drawImage(image, 0, 0);
  }

  function inspect(index: number) {
    select(index);
    const link = links[current];
    position.textContent = String(current + 1).padStart(2, '0');
    title.textContent = link.getAttribute('aria-label');
    drawSource();
    reveal(false);
    // Keep keyboard focus in the dialog when an arrow is pressed from
    // this button. Native disabled would drop it while the next file loads.
    art.setAttribute('aria-disabled', 'true');
    art.setAttribute('data-loading', '');
    art.setAttribute('aria-busy', 'true');
    art.textContent = art.dataset.loadingLabel!;

    // A late load (or failure) must never replace a newer selection.
    const detail = new Image();
    detail.alt = '';
    detail.draggable = false;
    engraving.replaceChildren(detail);
    function loaded(ok: boolean) {
      if (!detail.isConnected) return;
      art.removeAttribute('data-loading');
      art.removeAttribute('aria-busy');
      art.textContent = ok ? artLabel : art.dataset.error!;
      if (!ok) return;
      art.removeAttribute('aria-disabled');
      requestAnimationFrame(() => {
        if (showWhenReady && dialog.open && detail.isConnected) reveal(true);
      });
    }
    detail.onload = () => loaded(true);
    detail.onerror = () => loaded(false);
    detail.src = link.href.baseVal;
    if (!dialog.open) dialog.showModal();
  }

  image.addEventListener('load', () => {
    if (dialog.open) drawSource();
  });
  picker.parentElement!.hidden = false;
  picker.addEventListener('change', () => {
    if (picker.value !== '') return select(Number(picker.value));
    view.disabled = true;
    links.forEach((link,i) => {
      link.tabIndex = i === 0 ? 0 : -1;
      link.removeAttribute('data-selected');
    });
  });
  view.addEventListener('click', () => {
    opener = view;
    inspect(current);
  });
  links.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.tabIndex = index === 0 ? 0 : -1;
    link.addEventListener('keydown', event => {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      let i = index;
      if (event.key === 'Home') i = 0;
      else if (event.key === 'End') i = links.length - 1;
      else if (event.key === 'ArrowRight') i = (index + 1) % links.length;
      else if (event.key === 'ArrowLeft') i = (index + links.length - 1) % links.length;
      else return;
      event.preventDefault();
      select(i);
      links[i].focus({ preventScroll:viewport.classList.contains('enlarged') });
    });
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      inspect(index);
    });
  });
  source.addEventListener('click', () => {
    if (source.hasAttribute('aria-disabled')) return;
    showWhenReady = false;
    reveal(false);
  });
  art.addEventListener('click', () => {
    if (art.hasAttribute('aria-disabled')) return;
    showWhenReady = true;
    reveal(true);
  });
  dialog.querySelectorAll<HTMLButtonElement>('[data-turn]').forEach(button => {
    button.addEventListener('click', () => inspect(current + Number(button.dataset.turn)));
  });
  dialog.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Home') inspect(0);
    else if (event.key === 'End') inspect(links.length - 1);
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      inspect(current + (event.key === 'ArrowLeft' ? -1 : 1));
    } else return;
    event.preventDefault();
  });
  let swipe: PointerEvent | undefined;
  specimen.addEventListener('pointerdown', event => {
    swipe = event.isPrimary && event.pointerType !== 'mouse' ? event : undefined;
  });
  specimen.addEventListener('pointercancel', () => { swipe = undefined; });
  specimen.addEventListener('pointerup', event => {
    const start = swipe;
    swipe = undefined;
    if (!start || start.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.clientX, dy = event.clientY - start.clientY;
    if (Math.abs(dx) > Math.max(36, Math.abs(dy) * 1.5)) inspect(current + (dx < 0 ? 1 : -1));
  });
  dialog.querySelector('[data-close]')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    engraving.replaceChildren();
    if (opener) (opener === view ? view : links[current]).focus({ preventScroll:true });
    opener = null;
  });
}
