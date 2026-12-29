// Centres and unobstructed travel (in the 1024 × 724 projection). Each
// group shares the slope of its street, with a small lag between neighbours.
const streets: [number, [number, number, number][]][] = [
  [.55, [ // North-west forecourt
    [43.5,27.5,10], [112.5,35,10], [159.5,35.5,7], [71,38.5,10], [87,42,10], [106.5,58.5,10],
    [87,66.5,10], [142.5,65.5,10], [73.5,68.5,8], [179.5,69.5,5], [99,76,8], [165.5,79,8],
    [133,81,9], [151,82.5,10], [144,95,10], [215.5,101.5,3], [187.5,107,10], [201,109,10],
    [233.5,126,6], [258,131.5,10], [245.5,138.5,10], [230.5,142,10], [216,147.5,10],
  ]],
  [-.55, [ // Pagoda approach
    [319.5,146,7], [309,146.5,10], [299,151.5,10], [322,165,5], [245.5,172,4],
  ]],
  [-.55, [ // North-east gates
    [834,29.5,8], [958,42.5,10], [1005,56.5,10], [962.5,62.5,10], [979,69,10], [991.5,85.5,10],
    [965.5,86.5,5], [1003,89.5,10], [872.5,92,8], [913,97,10], [877.5,114.5,9], [856.5,153.5,7],
    [843,167.5,10], [851,173.5,10],
  ]],
  [-.55, [ // Behind the carriages
    [760,223,10], [752,225.5,10], [722,230.5,10], [747,241,10], [672.5,243,6], [731.5,242.5,10],
    [663.5,248.5,10], [714.5,249,10], [707.5,265,8],
  ]],
  [-.55, [ // East crossing
    [1016.5,301.5,4], [993.5,324.5,10], [981.5,329.5,10], [971,336,4], [1000,346,10], [989,350.5,6],
    [954,355,4],
  ]],
  [-.55, [ // West crossing
    [35.5,338,10], [51,342.5,6], [22.5,345,10], [41,353,10], [9,353,6], [29.5,354.5,10],
    [49,367,7],
  ]],
  [.55, [ // East ramp
    [890,377.5,10], [878,382,10], [918,391,4], [905,393,10], [872,411.5,5], [895.5,422.5,6],
    [880.5,426.5,10],
  ]],
  [-.55, [ // Below the dome
    [381.5,436.5,10], [388,440,10], [366,457,10], [351.5,470,8], [325,486.5,6], [218,501.5,3],
  ]],
  [-.55, [ // Wukong’s eastern flank
    [907,495,10], [895,504,10], [923.5,505,10], [856,510,10], [843,514.5,6], [913.5,517,10],
    [901.5,521.5,10], [880,528.5,10], [942,534,10], [960,540.5,10], [892.5,540,9], [935.5,545,10],
    [951.5,554,10], [926,559,9], [993,560.5,8], [1003,568.5,10], [969.5,581,9],
  ]],
  [-.55, [ // Between carriages
    [647.5,511,7], [627,524.5,5], [638.5,528.5,9], [647.5,538.5,6], [597,542.5,10], [577,550,10],
    [587.5,555,7], [618,558,10], [605.5,564,8], [629.5,572,10], [579.5,583.5,6],
  ]],
  [-.55, [ // South-west avenue
    [135.5,534,10], [156.5,542,10], [175,547,10], [125.5,557,10], [140,558,10], [113.5,560.5,10],
    [182.5,563.5,10], [154,569,10], [106.5,571,10], [57.5,572,10], [87,572.5,10], [173.5,572,10],
    [130.5,581.5,10], [140,589,10], [92.5,591.5,8], [80,595,10], [63,604.5,10], [44,609.5,10],
    [25,615,10], [94,615,10], [60.5,624,10], [49,634,10], [35.5,640.5,10], [15,641.5,10],
  ]],
  [.55, [ // South junction
    [498.5,592,10], [493.5,606.5,10], [520.5,611,10], [507.5,616,10], [539,616,10], [555,620.5,5],
    [495.5,634,10], [504.5,648,7],
  ]],
  [.55, [ // South edge
    [161.5,637.5,4], [197.5,654.5,4], [258.5,692,10], [273.5,704.5,10], [288.5,711,10], [260.5,712,9],
    [302,714.5,3],
  ]],
  [-.55, [ // Far east
    [979,658.5,5], [1003,690.5,10], [969.5,692,9], [983.5,699,10], [1000.5,711.5,10],
  ]],
  [-.55, [ // South passage
    [579,670,10], [581.5,694.5,6], [555,697.5,10], [570,705.5,10], [587.5,713,6], [510,713.5,5],
    [548.5,713.5,5],
  ]],
];

const width = 18, height = 36, poses = 8;
const people = streets.flatMap(([slope, group], lane) => group.map(([x,y,room]) => ({
  x, y, slope, room, phase:lane * 1.7 - x * .016, speed:.48 + lane % 4 * .069,
})));

function buffer(w: number, h: number) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas.getContext('2d')!;
}

// Sample the actual figures once, at a fixed scale independent of srcset.
// Row zero masks only the occupied ground. The remaining rows give the two
// legs opposing strides, so neither pavement nor a ghost follows the walkers.
export function prepareCrowd(image: HTMLImageElement) {
  const plate = buffer(2048, 1448);
  plate.drawImage(image, 0, 0, 2048, 1448);
  const strip = buffer(people.length * width, height);
  people.forEach(({x,y}, i) => {
    strip.drawImage(plate.canvas, 2*x - width/2, 2*y - height/2, width, height, i*width, 0, width, height);
  });
  const w = strip.canvas.width;
  const figures = strip.getImageData(0, 0, w, height);
  const ground = strip.createImageData(w, height);
  const pixels = figures.data;
  pixels.fill(0, 0, w*4);
  pixels.fill(0, (height-1)*w*4);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 0; x < w; x++) {
      const p = (y*w + x)*4;
      const value = pixels[p];
      const column = x % width;
      if (value <= 26 || column === 0 || column === width - 1) {
        pixels[p+3] = 0;
        continue;
      }
      pixels[p+3] = (value - 26)*6;
      const shade = Math.min(19, pixels[p - column*4]);
      for (let dy = -1; dy <= 1; dy++) {
        const start = p + dy*w*4;
        for (let q = start-4; q <= start+4; q += 4) {
          ground.data[q] = ground.data[q+1] = ground.data[q+2] = shade;
          ground.data[q+3] = 255;
        }
      }
      pixels[p] = pixels[p+1] = pixels[p+2] = value + 28;
    }
  }
  strip.putImageData(figures, 0, 0);
  const atlas = buffer(w, (poses+1)*height);
  atlas.putImageData(ground, 0, 0);
  for (let k = 0; k < poses; k++) {
    const row = (k+1)*height;
    const phase = k * 2*Math.PI/poses;
    atlas.drawImage(strip.canvas, 0, 0, w, 24, 0, row, w, 24);
    for (let x = 0; x < w; x += width/2) {
      const foot = x % width ? 1 : -1;
      const shift = foot * Math.sin(phase)*1.65;
      const lift = Math.max(0, foot * Math.cos(phase))*1.7;
      atlas.drawImage(strip.canvas, x, 23, width/2, 12, x+shift, row+23, width/2, 12-lift);
    }
  }

  return (ctx: CanvasRenderingContext2D, t: number) => {
    const tile = atlas.canvas;
    for (let i = 0; i < people.length; i++) {
      const { x,y } = people[i];
      ctx.drawImage(tile, i*width, 0, width, height, x-width/4, y-height/4, width/2, height/2);
    }
    for (let i = 0; i < people.length; i++) {
      const { x, y, slope, room, speed, phase } = people[i];
      const wave = t * speed + phase;
      const travel = room * .9 * Math.sin(wave);
      const stride = i * 2.4 + travel * 1.24;
      const step = Math.floor((stride / (2*Math.PI) + 3) * poses) % poses;
      const bob = .52 * Math.abs(Math.sin(stride));
      ctx.drawImage(tile, i*width, (1+step)*height, width, height,
        x + travel - width/4, y + slope*travel + Math.cos(wave) - bob - height/4, width/2, height/2);
    }
  };
}
