import { corners, formatRow, gridX, gridY, studies, type Layer } from '../lib/venus';
import { syncRange } from './instruments';

export function tracePanel(root: HTMLElement, confirmEdits: () => boolean) {
  const stages = root.querySelectorAll<HTMLButtonElement>('[data-operation]');
  const panels = root.querySelectorAll<HTMLElement>('[data-panel]');
  const variants = root.querySelectorAll<HTMLElement>('[data-variant]');
  const cornerLabels = root.querySelectorAll<SVGTextElement>('[data-corner]');
  const chord = root.querySelector<SVGLineElement>('[data-chord]')!;
  const start = root.querySelector<SVGCircleElement>('[data-start]')!;
  const end = root.querySelector<SVGCircleElement>('[data-end]')!;
  const slider = root.querySelector<HTMLInputElement>('[data-segment]')!;
  const prev = root.querySelector<HTMLButtonElement>('[data-prev-segment]')!;
  const next = root.querySelector<HTMLButtonElement>('[data-next-segment]')!;
  const copy = root.querySelector<HTMLButtonElement>('[data-copy]')!;
  const coordinates = root.querySelector<HTMLElement>('[data-coordinates]')!;
  const preview = root.querySelector<HTMLElement>('.preview')!;
  const selection = root.querySelector<HTMLElement>('[data-selection]')!;
  const copyLabel = copy.textContent!;
  let feedback = 0, revision = 0;
  function clearFeedback() {
    revision++;
    clearTimeout(feedback);
    if (copy.textContent !== copyLabel) copy.textContent = copyLabel;
  }
  function announce() {
    selection.textContent = preview.innerText.replace(/\n/g, ' ');
  }
  copy.addEventListener('click', async () => {
    if (!confirmEdits()) return;
    const ticket = ++revision;
    const row = coordinates.textContent!;
    try {
      await navigator.clipboard.writeText(row);
      if (ticket !== revision) return;
      copy.textContent = copy.dataset.copied!;
    } catch {
      if (ticket !== revision) return;
      const range = document.createRange();
      range.selectNodeContents(coordinates);
      const selection = getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      copy.textContent = copy.dataset.manual!;
    }
    clearTimeout(feedback);
    feedback = window.setTimeout(() => { copy.textContent = copyLabel; }, 2000);
  });
  const nodes = new Map<string,HTMLElement>();
  function set(name: string, value: string | number) {
    const el = nodes.get(name) ?? root.querySelector<HTMLElement>(`[data-${name}]`)!;
    if (!nodes.has(name)) nodes.set(name, el);
    if (el.textContent !== String(value)) el.textContent = String(value);
  }

  let lastLayer: Layer | undefined, lastIndex = -1;
  function update(layer: Layer, index: number, before: number, operation: number) {
    const { file, lines } = studies[layer.study];
    stages.forEach((button, i) => {
      const pressed = String(i === operation);
      if (button.getAttribute('aria-pressed') !== pressed) button.setAttribute('aria-pressed', pressed);
    });
    panels.forEach((panel, i) => { if (panel.inert !== (i !== operation)) panel.inert = i !== operation; });
    if (lastLayer?.study !== layer.study) variants.forEach(v => { v.hidden = v.dataset.variant !== layer.study; });
    set('file', file);
    set('lines', operation === 0 ? '100 × 100' : 'L' + lines[operation - 1]);
    if (layer === lastLayer && index === lastIndex) return;
    lastLayer = layer;
    lastIndex = index;
    const second = layer.second ? ` · R₂ = ${layer.second.toFixed(3)}` : '';
    set('radii', `R₁ = ${layer.radius.toFixed(3)}${second}\nC++ T = ${layer.threshold.toFixed(3)} · T = ${layer.level.toFixed(3)}`);
    set('zmove', layer.n - 1);
    set('row', before + index + 1);
    set('total', before + layer.segments.length);
    const segment = layer.segments[index];
    const row = formatRow(segment, layer.z);
    if (row !== coordinates.textContent) clearFeedback();
    const split = row.indexOf(' ') + 1;
    set('xyz0', row.slice(0, split));
    set('xyz1', row.slice(split));
    set('preview-row', `${before + index + 1} / ${before + layer.segments.length}`);
    set('preview-start', '● ' + row.slice(0, split - 2));
    set('preview-end', '○ ' + row.slice(split).replaceAll(' ', ''));
    slider.max = String(layer.segments.length);
    slider.value = String(index + 1);
    syncRange(slider);
    slider.setAttribute('aria-valuetext', `${index + 1} / ${layer.segments.length} · ${row}`);
    prev.disabled = index === 0;
    next.disabled = index === layer.segments.length - 1;

    const x = gridX(segment.cell), y = gridY(segment.cell);
    const values = corners.map(offset => layer.field[segment.cell + offset]);
    cornerLabels.forEach((label, i) => { label.textContent = values[i].toFixed(3); });
    const fraction = (e: number) => ((layer.level - values[e]) / (values[(e + 1) % 4] - values[e])).toFixed(3);
    set('cell', `XY (${x}, ${y})`);
    set('fractions', `● t${segment.a} = ${fraction(segment.a)}\n○ t${segment.b} = ${fraction(segment.b)}`);
    function endpoint(dot: SVGCircleElement, n: number, px: number, py: number) {
      const cx = String(54 + (px - x) * 104), cy = String(123 - (py - y) * 104);
      dot.setAttribute('cx', cx);
      dot.setAttribute('cy', cy);
      chord.setAttribute('x' + n, cx);
      chord.setAttribute('y' + n, cy);
    }
    endpoint(start, 1, segment.x0, segment.y0);
    endpoint(end, 2, segment.x1, segment.y1);
  }

  return { stages, slider, prev, next, update, announce, clearFeedback };
}
