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
  let current = 0;
  let showWhenReady = false;

  zoom.hidden = false;
  zoom.addEventListener('click', () => {
    const enlarged = viewport.classList.toggle('enlarged');
    zoom.setAttribute('aria-pressed', String(enlarged));
    // Pan the same drawing to the start of the key without moving the page.
    const first = sheet.dataset.sheet === 'analysis';
    viewport.scrollLeft = enlarged && !first ? image.width * .54 : 0;
    viewport.scrollTop = enlarged && first ? image.height * .605 : 0;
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
    current = (index + links.length) % links.length;
    const link = links[current];
    title.textContent = link.getAttribute('aria-label');
    drawSource();
    reveal(false);
    showWhenReady = true;
    // Keep keyboard focus in the dialog when an arrow is pressed from
    // this button. Native disabled would drop it while the next file loads.
    art.setAttribute('aria-disabled', 'true');
    art.textContent = artLabel;

    // A late load (or failure) must never replace a newer selection.
    const detail = new Image();
    detail.alt = '';
    engraving.replaceChildren(detail);
    detail.onload = () => {
      if (!detail.isConnected) return;
      art.removeAttribute('aria-disabled');
      requestAnimationFrame(() => {
        if (showWhenReady && dialog.open && detail.isConnected) reveal(true);
      });
    };
    detail.onerror = () => {
      if (detail.isConnected) art.textContent = art.dataset.error!;
    };
    detail.src = link.href.baseVal;
    if (!dialog.open) dialog.showModal();
  }

  image.addEventListener('load', () => {
    if (dialog.open) drawSource();
  });
  links.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      inspect(index);
    });
  });
  source.addEventListener('click', () => {
    if (source.hasAttribute('aria-disabled')) return;
    showWhenReady = false;
    reveal(false);
  });
  art.addEventListener('click', () => {
    if (!art.hasAttribute('aria-disabled')) reveal(true);
  });
  dialog.querySelectorAll<HTMLButtonElement>('[data-turn]').forEach(button => {
    button.addEventListener('click', () => inspect(current + Number(button.dataset.turn)));
  });
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    inspect(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  dialog.querySelector('[data-close]')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (!dialog.open) engraving.replaceChildren();
  });
}
