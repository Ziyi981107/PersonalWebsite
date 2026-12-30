/** Mirror programmatic changes as well as native slider input. */
export function syncRange(input: HTMLInputElement) {
  const min = Number(input.min), span = Number(input.max) - min;
  const fraction = span > 0 ? (input.valueAsNumber - min) / span : 0;
  const fill = `${fraction * 100}%`;
  if (input.style.getPropertyValue('--fill') === fill) return;
  input.classList.add('pw-range');
  input.style.setProperty('--fill', fill);
}

// Only opt in mutually exclusive, reversible choices. Never trigger a command,
// a download or a player action just because the user moved focus.
export function choiceKeys(group: HTMLElement) {
  const choices = () => Array.from(group.querySelectorAll<HTMLButtonElement>(':scope > button:enabled:not([hidden])'));
  // Some plates also change their peers' selection (e.g. pilgrim → machine).
  function sync() {
    const buttons = choices();
    const entry = buttons.find(button => button.getAttribute('aria-pressed') === 'true')
      ?? buttons.find(button => button === document.activeElement) ?? buttons[0];
    for (const button of buttons) button.tabIndex = button === entry ? 0 : -1;
  }
  sync();
  new MutationObserver(sync).observe(group, {
    attributes: true, subtree: true, attributeFilter: ['aria-pressed', 'disabled', 'hidden'],
  });
  group.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) return;
    const buttons = choices();
    const index = buttons.indexOf(target);
    if (index < 0) return;
    let next: number;
    switch (event.key) {
      case 'Home': next = 0; break;
      case 'End': next = buttons.length - 1; break;
      case 'ArrowRight': next = (index + 1) % buttons.length; break;
      case 'ArrowLeft': next = (index + buttons.length - 1) % buttons.length; break;
      default: return;
    }
    event.preventDefault();
    const button = buttons[next];
    button.focus({ preventScroll: true });
    button.click();
    // Only reveal a clipped destination. Keep on-screen rows perfectly still.
    const bar = group.closest('.emergence-stage')?.querySelector('nav');
    const inset = bar && getComputedStyle(bar).position === 'sticky' ? bar.clientHeight : 0;
    const rect = button.getBoundingClientRect();
    if (rect.top < inset || rect.bottom > innerHeight || rect.left < 0 || rect.right > document.documentElement.clientWidth) {
      button.style.scrollMarginTop = `${inset + 8}px`;
      button.scrollIntoView({ block:'nearest', inline:'nearest', behavior:'instant' });
    }
  });
}
