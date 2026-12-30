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

function match(item: Item, query: string) {
  if (!query) return { item, score:1 };
  const q = query.toLowerCase();
  if (item.label.toLowerCase().startsWith(q)) return { item, score:3 };
  const fields = [item.label, item.hint, ...item.keywords];
  const direct = fields.findIndex(field => field.toLowerCase().includes(q));
  if (direct >= 0) return { item, score:2, source:direct >= 2 ? fields[direct] : undefined };
  // A fuzzy match must fit one field. Don't join letters from unrelated tags.
  for (const [i, word] of fields.entries()) {
    let qi = 0;
    for (const ch of word.toLowerCase()) {
      if (ch === q[qi]) qi++;
      if (qi === q.length) return { item, score:1, source:i >= 2 ? word : undefined };
    }
  }
  return { item, score:0 };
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
  let pointer: { x:number; y:number } | undefined;
  let opener: HTMLElement | null = null;
  const count = dialog.querySelector<HTMLElement>('[data-result-count]')!;
  const language = document.querySelector<HTMLAnchorElement>('[data-switch-locale]');
  const updateLanguage = () => {
    if (!language) return;
    // Template anchors are shared. Markdown generates localised slugs from
    // the prose headings, and live search results exist only in this dialog.
    let id = '';
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { /* malformed shared URL */ }
    const target = id && document.getElementById(id);
    language.hash = target && !target.closest('.pw-prose, [data-pw-palette-list]') ? location.hash : '';
  };
  updateLanguage();
  window.addEventListener('hashchange', updateLanguage);
  language?.addEventListener('click', updateLanguage);

  const render = (query: string) => {
    const results = payload.items
      .map(item => match(item, query))
      .filter(entry => entry.score > 0)
      .sort((a, b) => b.score - a.score);
    visible = results.map(entry => entry.item);

    list.scrollTop = 0;
    count.textContent = `${visible.length} / ${payload.items.length}`;
    if (!visible.length) {
      list.innerHTML = `<li class="pw-palette__empty pw-label" role="presentation">${escapeHtml(payload.empty)}</li>`;
      input.removeAttribute('aria-activedescendant');
      return;
    }

    let html = '';
    const grouped = !query;
    let group = '';
    results.forEach(({item, source}, index) => {
      if (grouped && item.group !== group) {
        group = item.group;
        html += `<li class="pw-palette__group pw-label" role="presentation">${escapeHtml(payload.groups[group] ?? group)}</li>`;
      }
      const icon = '<span aria-hidden="true">›</span>';
      const detail = source ? `<small>${highlight(source, query)}</small>` : '';
      html += `<li class="pw-palette__item" role="option" id="pw-opt-${item.id}" data-index="${index}" aria-selected="${
        index === active
      }" aria-disabled="${item.disabled ? 'true' : 'false'}">${icon}<span>${highlight(item.label, query)}${detail}</span><span class="pw-coord">${highlight(item.hint, query)}</span></li>`;
    });
    list.innerHTML = html;
    syncActive();
  };

  const syncActive = (reveal = true) => {
    const options = Array.from(list.querySelectorAll<HTMLLIElement>('.pw-palette__item'));
    options.forEach((option, index) => option.setAttribute('aria-selected', index === active ? 'true' : 'false'));
    const current = options[active];
    if (current) {
      input.setAttribute('aria-activedescendant', current.id);
      if (!reveal) return;
      const row = current.getBoundingClientRect(), box = list.getBoundingClientRect();
      if (!active) list.scrollTop = 0;
      else if (row.top < box.top) list.scrollTop += row.top - box.top;
      else if (row.bottom > box.bottom) list.scrollTop += row.bottom - box.bottom;
    }
  };

  const run = (item: Item) => {
    if (item.disabled) return;
    close();
    if (item.id === 'nav-portal') document.querySelector<HTMLButtonElement>('[data-portal]')?.click();
    if (item.id === 'act-lang' && language) {
      updateLanguage();
      window.location.assign(language.href);
    } else if (item.href) window.location.assign(item.href);
  };

  const fit = () => {
    const viewport = window.visualViewport;
    if (!viewport || !dialog.open) return;
    dialog.style.setProperty('--available', `${viewport.height}px`);
    dialog.style.setProperty('--offset', `${viewport.offsetTop}px`);
    syncActive();
  };
  const open = (trigger: HTMLElement | null) => {
    if (document.querySelector('dialog[open]')) return;
    opener = trigger;
    pointer = undefined;
    input.value = '';
    active = 0;
    render('');
    dialog.showModal();
    fit();
    window.visualViewport?.addEventListener('resize', fit);
    window.visualViewport?.addEventListener('scroll', fit);
    input.focus({ preventScroll: true });
  };

  const close = () => {
    if (dialog.open) dialog.close();
  };

  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    window.visualViewport?.removeEventListener('resize', fit);
    window.visualViewport?.removeEventListener('scroll', fit);
    if (!document.querySelector('dialog[open]')) opener?.focus({ preventScroll: true });
    opener = null;
  });

  dialog.querySelector('[data-close]')?.addEventListener('click', close);
  list.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
    if (pointer?.x === event.clientX && pointer.y === event.clientY) return;
    pointer = { x:event.clientX, y:event.clientY };
    const row = event.target.closest<HTMLElement>('[data-index]');
    if (!row || Number(row.dataset.index) === active) return;
    active = Number(row.dataset.index);
    syncActive(false);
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

  dialog.addEventListener('keydown', (event) => {
    if (event.isComposing || event.key === 'Process' || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const enabled = visible.filter((item) => !item.disabled);
    if (['Home','End','ArrowDown','ArrowUp'].includes(event.key)) {
      event.preventDefault();
      if (!enabled.length) return;
      input.focus({ preventScroll:true });
      if (event.key === 'Home') active = -1;
      if (event.key === 'End') active = 0;
      const step = event.key === 'ArrowDown' || event.key === 'Home' ? 1 : -1;
      for (let i = 0; i < visible.length; i++) {
        active = (active + step + visible.length) % visible.length;
        if (!visible[active]?.disabled) break;
      }
      syncActive();
    } else if (event.key === 'Enter' && event.target === input) {
      event.preventDefault();
      const item = visible[active];
      if (item) run(item);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.isComposing || event.key === 'Process' ||
        document.querySelector('dialog[open]:not([data-pw-palette])')) return;
    const target = event.target as HTMLElement | null;
    const typing =
      target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target?.isContentEditable;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (event.repeat) return;
      if (dialog.open) close();
      else open(document.activeElement as HTMLElement | null);
      return;
    }
    if (event.key === '/' && !typing && !dialog.open && !event.altKey && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      open(document.activeElement as HTMLElement | null);
    }
  });

  document.querySelectorAll<HTMLElement>('[data-pw-open-palette]').forEach((button) => {
    if (!/Macintosh|iPhone|iPad/.test(navigator.userAgent)) {
      const key = button.querySelector('kbd');
      if (key) key.textContent = 'Ctrl K';
    }
    button.addEventListener('click', () => open(button));
  });
}

init();
