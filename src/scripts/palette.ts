/**
 * palette.ts — global ⌘K / Ctrl+K command palette (§8).
 * Fuzzy-ish search over works, routes and actions; full keyboard flow.
 */

interface Item {
  id: string;
  group: 'navigate' | 'works' | 'actions';
  label: string;
  hint: string;
  href?: string;
  keywords: string[];
  disc?: string;
  disabled?: boolean;
}

interface Payload {
  items: Item[];
  groups: Record<string, string>;
  empty: string;
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]!);

function score(item: Item, query: string): number {
  if (!query) return 1;
  const q = query.toLowerCase();
  const hay = [item.label, item.hint, ...item.keywords].join(' ').toLowerCase();
  if (item.label.toLowerCase().startsWith(q)) return 3;
  if (hay.includes(q)) return 2;
  // subsequence match (fuzzy)
  let qi = 0;
  for (const ch of hay) {
    if (ch === q[qi]) qi++;
    if (qi === q.length) return 1;
  }
  return 0;
}

function highlight(label: string, query: string): string {
  if (!query) return escapeHtml(label);
  const lower = label.toLowerCase();
  const q = query.toLowerCase();
  const idx = lower.indexOf(q);
  if (idx === -1) return escapeHtml(label);
  return (
    escapeHtml(label.slice(0, idx)) +
    `<mark>${escapeHtml(label.slice(idx, idx + q.length))}</mark>` +
    escapeHtml(label.slice(idx + q.length))
  );
}

function toggleTheme() {
  document.dispatchEvent(new Event('pw:toggle-theme'));
}

document.querySelector('[data-theme-toggle]')?.addEventListener('click', toggleTheme);

function init() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-pw-palette]');
  const input = dialog?.querySelector<HTMLInputElement>('[data-pw-palette-input]');
  const list = dialog?.querySelector<HTMLUListElement>('[data-pw-palette-list]');
  const dataEl = dialog?.querySelector<HTMLScriptElement>('[data-pw-palette-data]');
  if (!dialog || !input || !list || !dataEl) return;

  let payload: Payload = { items: [], groups: {}, empty: '' };
  try {
    payload = JSON.parse(dataEl.textContent ?? '{}') as Payload;
  } catch {
    return;
  }

  let visible: Item[] = [];
  let active = 0;
  let opener: HTMLElement | null = null;

  const render = (query: string) => {
    visible = payload.items
      .map((item) => ({ item, s: score(item, query) }))
      .filter((entry) => entry.s > 0)
      .sort((a, b) => b.s - a.s)
      .map((entry) => entry.item);

    if (!visible.length) {
      list.innerHTML = `<li class="pw-palette__empty pw-label">${escapeHtml(payload.empty)}</li>`;
      input.removeAttribute('aria-activedescendant');
      return;
    }

    let html = '';
    let group = '';
    visible.forEach((item, index) => {
      if (item.group !== group) {
        group = item.group;
        html += `<li class="pw-palette__group pw-label" role="presentation">${escapeHtml(payload.groups[group] ?? group)}</li>`;
      }
      const icon = '<span aria-hidden="true">›</span>';
      html += `<li class="pw-palette__item" role="option" id="pw-opt-${item.id}" data-index="${index}" aria-selected="${
        index === active
      }" aria-disabled="${item.disabled ? 'true' : 'false'}">${icon}<span>${highlight(item.label, query)}</span><span class="pw-coord">${escapeHtml(
        item.hint,
      )}</span></li>`;
    });
    list.innerHTML = html;
    syncActive();
  };

  const syncActive = () => {
    const options = Array.from(list.querySelectorAll<HTMLLIElement>('.pw-palette__item'));
    options.forEach((option, index) => option.setAttribute('aria-selected', index === active ? 'true' : 'false'));
    const current = options[active];
    if (current) {
      input.setAttribute('aria-activedescendant', current.id);
      current.scrollIntoView({ block: 'nearest' });
    }
  };

  const run = (item: Item) => {
    if (item.disabled) return;
    close();
    if (item.id === 'act-theme') toggleTheme();
    if (item.href) window.location.assign(item.href);
  };

  const open = (trigger: HTMLElement | null) => {
    opener = trigger;
    if (dialog.open) return;
    dialog.showModal();
    input.value = '';
    active = 0;
    render('');
    input.focus();
  };

  const close = () => {
    if (dialog.open) dialog.close();
  };

  dialog.addEventListener('close', () => {
    opener?.focus();
    opener = null;
  });

  dialog.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target === dialog) {
      close();
      return;
    }
    const option = target.closest<HTMLLIElement>('.pw-palette__item');
    if (option) {
      const item = visible[Number(option.dataset.index)];
      if (item) run(item);
    }
  });

  input.addEventListener('input', () => {
    active = 0;
    render(input.value.trim());
  });

  input.addEventListener('keydown', (event) => {
    const enabled = visible.filter((item) => !item.disabled);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!enabled.length) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      for (let i = 0; i < visible.length; i++) {
        active = (active + step + visible.length) % visible.length;
        if (!visible[active]?.disabled) break;
      }
      syncActive();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const item = visible[active];
      if (item) run(item);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (document.querySelector('#intro[open]')) return;
    const target = event.target as HTMLElement | null;
    const typing =
      target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target?.isContentEditable;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (dialog.open) close();
      else open(document.activeElement as HTMLElement | null);
      return;
    }
    if (event.key === '/' && !typing && !dialog.open) {
      event.preventDefault();
      open(document.activeElement as HTMLElement | null);
    }
  });

  document.querySelectorAll<HTMLElement>('[data-pw-open-palette]').forEach((button) => {
    button.addEventListener('click', () => open(button));
  });
}

init();
