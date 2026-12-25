import { fit, onThemeChange, reduceMotion, scene } from './motion';

const canvas = document.querySelector<HTMLCanvasElement>('[data-rain]')!;
const ctx = canvas.getContext('2d')!;
const presets = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-color]'));
const key = 'pw-rain';
const toggle = document.querySelector<HTMLButtonElement>('[data-rain-toggle]')!;
let selected = presets[0];
let color: string;
let ink: string;
let light: boolean;
let position = scrollY;
let elapsed = 0;
const families = '"IBM Plex Mono","Yu Gothic","Malgun Gothic","PingFang TC","Microsoft JhengHei","Microsoft YaHei","Noto Sans CJK KR",monospace';
const sets = [
  '010101ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}#$%*+=',
  'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン',
  '가나다라마바사아자차카타파하한글빛공간모형설계기술',
  '虛實構築界域光影演算法則矩陣流轉無極玄機空象樞紐時空維度編碼線網'
];
// Skip scripts rendered as identical missing-glyph boxes on minimal systems.
function available(chars:string) {
  const probe = document.createElement('canvas');
  probe.width=probe.height=28;
  const pen = probe.getContext('2d')!;
  pen.font='22px '+families;
  pen.fillText(chars[0],1,22);
  const first=probe.toDataURL();
  pen.clearRect(0,0,28,28);
  pen.fillText(chars[1],1,22);
  return first!==probe.toDataURL();
}
const alphabet = sets.filter(available).join('') || sets[0];
const wake = scene(canvas, (dt) => {
  if (canvas.hidden) return false;
  const {w,h} = fit(canvas,ctx);
  if (!w || !h) return false;
  const reduced = reduceMotion();
  if (!reduced) {
    position += (scrollY-position)*(1-Math.exp(-10*dt));
    elapsed += dt;
  }
  ctx.clearRect(0,0,w,h);
  ctx.textAlign = 'center';
  const columns = Math.min(9,Math.max(6,Math.round(w/15)));
  for(let layer=0;layer<3;layer++) {
    const size = (w<68 ? 7 : 10) + layer*2;
    const line = size+3;
    ctx.font = (light ? '500 ' : '')+size+'px '+families;
    for(let i=layer;i<columns;i+=3) {
      const x = size/2 + (w-size)*i/(columns-1);
      const period = Math.max(13*line,h*(.47+.11*(i%4)));
      const length = Math.floor(period*(w<68?.5:.78)/line);
      const travel = position*(.24+layer*.19) + elapsed*(12+layer*7+i);
      const start = ((i*.618+.34)*period+travel)%period;
      for(let head=start;head<h+period;head+=period) {
        for(let j=0;j<length;j++) {
          const y = head-j*line;
          if(y<0 || y>h+line) continue;
          const seed = i*113 + j*47 + Math.floor((head-travel)/period+1000)*17 + Math.floor(elapsed*(j? .65:9)+i*.33+j*.27);
          if (light) {
            if (j === 0) {
              ctx.globalAlpha = [.60,.82,.98][layer];
              ctx.fillStyle = color;
            } else if (j === 1) {
              ctx.globalAlpha = [.32,.54,.76][layer];
              ctx.fillStyle = ink;
            } else {
              ctx.globalAlpha = (1-j/length)**1.5 * [.20,.39,.62][layer];
              ctx.fillStyle = ink;
            }
          } else {
            ctx.globalAlpha = (1-j/length)**1.45 * [.22,.43,.68][layer];
            ctx.fillStyle = color;
          }
          ctx.fillText(alphabet[seed%alphabet.length],x,y);
        }
      }
    }
  }
  ctx.globalAlpha=1;
  return !reduced;
});

function recolor() {
  light = document.documentElement.dataset.theme === 'light';
  const style = getComputedStyle(selected);
  color = style.getPropertyValue('--swatch').trim();
  ink = style.getPropertyValue('--rain-ink').trim();
  for (const item of presets) {
    item.title = item.ariaLabel = (light ? item.dataset.dayLabel : item.dataset.nightLabel)!;
  }
  wake();
}

function select(button: HTMLButtonElement) {
  selected = button;
  for (const item of presets) item.ariaPressed = String(item === selected);
  recolor();
}

function show(enabled: boolean) {
  canvas.hidden = !enabled;
  toggle.ariaPressed = String(enabled);
  toggle.title = enabled ? toggle.dataset.hide! : toggle.dataset.show!;
  if (enabled) wake();
}

let enabled = true;
try {
  const saved = localStorage.getItem(key);
  selected = presets.find(b => b.dataset.color === saved) ?? selected;
  enabled = localStorage.getItem('pw-rain-visible') !== 'false';
} catch {}
select(selected);
show(enabled);
onThemeChange(recolor);
for (const button of presets) button.addEventListener('click', () => {
  select(button);
  try { localStorage.setItem(key, button.dataset.color!); } catch {}
});
toggle.addEventListener('click', () => {
  show(canvas.hidden);
  try { localStorage.setItem('pw-rain-visible', String(!canvas.hidden)); } catch {}
});
