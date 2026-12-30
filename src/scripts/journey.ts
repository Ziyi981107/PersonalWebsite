import { clamp, reduceMotion } from './motion';

const flow = document.querySelector<HTMLElement>('.journey')!;
const disciplines = document.querySelector<HTMLElement>('.discipline-index');
if (disciplines) {
  const overflow = () => disciplines.toggleAttribute('data-more',
    disciplines.scrollWidth > disciplines.scrollLeft + disciplines.clientWidth + 1);
  disciplines.addEventListener('scroll', overflow, { passive:true });
  new ResizeObserver(overflow).observe(disciplines);
  document.fonts.ready.then(overflow);
}
const chapters = Array.from(flow.querySelectorAll<HTMLElement>('.chapter'));
const guide = flow.querySelector<SVGPathElement>('.guide-path')!;
const path = flow.querySelector<SVGPathElement>('.progress-path')!;
let length = 0;
let frame = 0;
let heights: number[] = [];
let nodes: number[] = [];

function layout() {
  // Use the actual ring centres. Text wraps differently across locales and zoom levels.
  const box = flow.getBoundingClientRect();
  const mobile = matchMedia('(max-width: 767px), (orientation: portrait) and (max-width: 960px)').matches;
  let x = mobile ? 10 : box.width * .13, y = 0;
  let d = 'M ' + x + ' 0';
  nodes = chapters.map(chapter => {
    const ring = chapter.querySelector('.waypoint')!.getBoundingClientRect();
    const nx = ring.left + ring.width/2 - box.left;
    const ny = ring.top + ring.height/2 - box.top;
    const bend = (ny-y)*.72;
    d += mobile ? ' L '+nx+' '+ny :
      ' C '+x+' '+(y+bend)+' '+nx+' '+(ny-bend)+' '+nx+' '+ny;
    x = nx;
    y = ny;
    return ny;
  });
  guide.setAttribute('d',d);
  path.setAttribute('d',d);
  length = path.getTotalLength();
  path.style.strokeDasharray = String(length);
  // Arc length and vertical scroll differ on bends. Cache a monotone inverse
  // so the bright tip crosses each ring at the exact reveal height.
  const count = Math.ceil(length / 8);
  heights = Array.from({length:count+1},(_,i)=>path.getPointAtLength(i*length/count).y);
  paint();
}

function paint() {
  frame = 0;
  const reduced = reduceMotion();
  const cursor = reduced ? Infinity : innerHeight*.77 - flow.getBoundingClientRect().top;
  let a = 0, b = heights.length-1;
  while (b-a>1) {
    const mid = (a+b)>>1;
    if (heights[mid]<cursor) a=mid;
    else b=mid;
  }
  const fraction = clamp((cursor-heights[a])/(heights[b]-heights[a]),0,1);
  path.style.strokeDashoffset = String(length*(1-(a+fraction)/(heights.length-1)));
  chapters.forEach((el,i)=>{
    el.classList.toggle('lit',nodes[i]<=cursor);
    if (nodes[i] <= cursor + Math.min(210,innerHeight*.27)) el.classList.add('shown');
  });
  flow.classList.add('ready');
}

new ResizeObserver(layout).observe(flow);
layout();
window.addEventListener('scroll',()=>{
  if (!frame && !reduceMotion()) frame=requestAnimationFrame(paint);
},{passive:true});
window.addEventListener('resize',layout);
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',paint);
