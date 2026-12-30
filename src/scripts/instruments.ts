/** Mirror programmatic changes as well as native slider input. */
export function syncRange(input: HTMLInputElement) {
  const min = Number(input.min), span = Number(input.max) - min;
  const fraction = span > 0 ? (input.valueAsNumber - min) / span : 0;
  input.classList.add('pw-range');
  input.style.setProperty('--fill', `${fraction * 100}%`);
}

// Only opt in mutually exclusive, reversible choices. Never trigger a command,
// a download or a player action just because the user moved focus.
export function choiceKeys(group: HTMLElement) {
  group.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) return;
    const buttons = Array.from(group.querySelectorAll<HTMLButtonElement>(':scope > button:enabled:not([hidden])'));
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
    buttons[next].focus({ preventScroll: true });
    buttons[next].click();
  });
}
