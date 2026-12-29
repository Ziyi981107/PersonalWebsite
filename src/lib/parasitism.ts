// Rectangles use source pixels. For the timelines and films, trim is the
// window in the 4961 × 3508 print. The studies use local WebP coordinates.
type Copy = [en: string, zh: string];
type Rect = [left: number, top: number, right: number, bottom: number];

export interface Detail {
  hit: Rect;
  crop?: Rect;
  label: Copy;
  note?: Copy;
  shape?: string;
}

export interface Drawing {
  name: string;
  title: Copy;
  alt: Copy;
  trim: Rect;
  details: Detail[];
}

const diamond = '50% 0,100% 50%,50% 100%,0 50%';
// Peaks cross the neighbouring rectangular frames twice. Stop the hit
// polygons at the shared edges, but keep the full silhouettes in the lens.
const peaks = (bottom = '90%') =>
  `0 50%,14% 37%,27% 10%,47% 37%,69% 0,86% 37%,100% 50%,86% 65%,69% 100%,47% 64%,27% ${bottom},14% 65%`;
const waist = '0 50%,26% 37%,53% 0,90% 37%,100% 37%,100% 63%,90% 63%,53% 100%,26% 63%';
const axes: Copy[] = [
  ['Capitalism', '资本主义'], ['Patriarchy', '父权制'], ['Labour', '劳动'],
  ['Sexuality', '性'], ['Reproduction', '再生产'],
];

function motif(row: number, hit: Rect, note: Copy, shape?: string): Detail {
  const [x, y, right, bottom] = hit;
  return {
    hit, shape, label: axes[row], note,
    crop: [Math.max(0, x - 12), y - 12, Math.min(4961, right + 12), bottom + 12],
  };
}

const history: Detail[] = [
  motif(0, [336, 963, 1227, 1347], [
    'The factory splits the working day in two. The work that stays at home slips off the payroll.',
    '工厂把一天的劳动一分为二。留在家里的那一半，从工资单上消失了。',
  ], peaks('81%')),
  motif(0, [1800, 1126, 2300, 1426], [
    'Follow the first wartime break in the line. Women take up tools left behind by men sent to the front.',
    '沿红线读到一战。男人上前线，留下的农具和车床由女人接手。',
  ], '0 50%,16% 0,48% 0,58% 33%,100% 33%,100% 70%,58% 70%,48% 100%,16% 100%'),
  motif(0, [2300, 1116, 2869, 1446], [
    'The second war opens the factory gates again. Who decides when women must go home?',
    '二战让工厂再次向女性敞开大门。战后，谁有权叫她们回家？',
  ], '0 33%,37% 33%,48% 0,88% 0,100% 50%,88% 100%,48% 100%,37% 67%,0 67%'),
  motif(0, [3025, 1001, 3560, 1315], [
    'The diagram follows a woman out of paid work to raise a child, then back to the labour market.',
    '沿菱形读一遍离职、育儿、再就业。照护的那几年，在履历上只剩一段空白。',
  ], diamond),
  motif(1, [437, 1277, 781, 1492], [
    'A wife who can stay home becomes a sign of her husband’s status. Her work is still there.',
    '妻子可以留在家里，成了丈夫身份的象征。她手里的活并没有少。',
  ]),
  motif(1, [896, 1268, 1696, 1517], [
    'The household narrows into a point of control. Who owns the tools, the income and the house?',
    '家庭收束成一个控制点。工具、收入和房子，分别掌握在谁手里？',
  ], waist),
  motif(1, [3321, 1278, 4086, 1507], [
    'Trace the return to paid employment. The expectation that she will keep house survives the change.',
    '顺着红线回到工作岗位。家里的人依然等她下班做饭。',
  ], waist),
  motif(1, [4086, 1184, 4961, 1604], [
    'At the far end of the line, the family still decides whose career can be interrupted.',
    '到这一轴的末端，家庭仍在决定谁的职业可以被打断。',
  ], '0 43%,36% 0,62% 28%,100% 34%,100% 68%,67% 66%,36% 100%,0 57%'),
  motif(2, [779, 1468, 1298, 1782], [
    'A rule written to protect workers can also close the factory door to women.',
    '一条以保护为名的规定，也可能把女性挡在工厂门外。',
  ], diamond),
  motif(2, [1894, 1430, 2785, 1818], [
    'A wage supports a household. The drawing asks whose pay counts as the family income.',
    '一份工资可以养家。谁挣来的钱才被当作家里的主要收入？',
  ], '0 50%,14% 38%,29% 0,53% 40%,74% 14%,86% 37%,100% 50%,86% 63%,74% 88%,53% 60%,29% 100%,14% 63%'),
  motif(2, [2933, 1543, 4067, 1741], [
    'Overtime and travel become tests of commitment. Both assume someone else is doing the care work.',
    '加班和出差被用来衡量投入程度。两者都预设家里另有人接手照护。',
  ]),
  motif(3, [1063, 1662, 1954, 2050], [
    'The same society that buys sexual services places the stigma on the women selling them.',
    '性服务有买方，污名却落在出售服务的女性身上。',
  ], peaks()),
  motif(3, [2925, 1663, 3816, 2051], [
    'In the account of women sent to the countryside, control over a journey home becomes power over a body.',
    '在女知青的经历里，掌握返城许可的人也握住了胁迫身体的权力。',
  ], '0 50%,14% 37%,21% 21%,35% 21%,47% 37%,62% 21%,78% 21%,86% 37%,100% 50%,86% 65%,69% 100%,47% 64%,27% 90%,14% 65%'),
  motif(3, [4043, 1700, 4578, 2014], [
    'Who can look and who is put on display? This imbalance will return as a glass floor.',
    '谁能看，谁被展示？这道不平等的视线，后来成了那块玻璃地板。',
  ], diamond),
  motif(4, [471, 1913, 681, 2270], [
    'An ideal household promises shelter. Who works to keep that promise every day?',
    '理想家庭许诺安稳的生活。是谁每天劳动，让这份安稳得以维持？',
  ], diamond),
  motif(4, [1292, 1985, 1653, 2197], [
    'Raising a child sustains the next generation of workers. The market rarely counts those hours.',
    '孩子长成了下一代劳动者，抚养他们的时间却很少被计入工时。',
  ], diamond),
  motif(4, [2192, 2009, 2580, 2194], [
    'The drawing stops at the housewife’s door. What happens to her work when the children grow up?',
    '红框停在家庭主妇的门口。孩子长大后，她做过的工作去了哪里？',
  ]),
  motif(4, [3583, 1977, 4352, 2207], [
    'The board asks what a surrogacy contract can buy, and who controls the pregnancy.',
    '代孕合同能买到什么？怀孕的过程又由谁支配？',
  ], waist),
  motif(4, [4352, 1883, 4961, 2303], [
    'Marriage, sex and childbirth converge here. In the prison each will be assigned a room.',
    '婚姻、性与生育在这里交汇。到了监狱里，它们各自被分配了房间。',
  ], '0 42%,50% 0,100% 33%,100% 65%,50% 100%,0 58%'),
];

// The collage shares figures between events. A small target can open a wider
// window to keep the relevant date or caption in view.
function milestone(hit: Rect, crop: Rect, label: Copy, note: Copy, shape?: string): Detail {
  return { hit, crop, label, note, shape };
}

const pioneers: Detail[] = [
  milestone([153,2928,409,3328], [65,2890,432,3508],
    ['1791 · Olympe de Gouges', '1791 · 奥兰普·德·古热'],
    ['A declaration asks whose rights the revolution left out.', '一纸宣言追问，革命说的权利，包含女性吗？']),
  milestone([409,2928,708,3328], [390,2890,810,3508],
    ['1792 · Mary Wollstonecraft', '1792 · 玛丽·沃斯通克拉夫特'],
    ['The right to an education enters the argument for equality.', '争取平等，从争取受教育的权利开始。']),
  milestone([934,2988,1167,3280], [820,2940,1370,3508],
    ['1859 · Paid work', '1859 · 争取就业'],
    ['In Britain, women organise to open up paid occupations.', '英国女性组织起来，争取进入更多有报酬的行业。']),
  milestone([748,2540,1095,2988], [710,2510,1170,3280],
    ['1903 · Tokyo', '1903 · 东京'],
    ['Chinese women students organise across national borders.', '在东京求学的中国女性，跨越国界结社。']),
  milestone([1227,2782,1622,3250], [1190,2740,1775,3508],
    ['1907 · Qiu Jin', '1907 · 秋瑾'],
    ['Qiu Jin founds a newspaper where women can address one another in print.', '秋瑾创办《中国女报》，让女性在报纸上彼此发声。']),
  // The 1910 caption sits to the right of Zetkin, above Beauvoir's turban.
  milestone([1622,2540,2280,3250], [1510,2490,2320,3336],
    ['1910 · Clara Zetkin', '1910 · 克拉拉·蔡特金'],
    ['A proposal for an annual women’s day gives collective action a date.', '设立妇女节的提议，让女性每年有一天共同行动。'],
    '0 0,100% 0,100% 27%,69% 27%,69% 100%,0 100%'),
  milestone([2080,2740,2480,3328], [1920,2690,2530,3508],
    ['1949 · Simone de Beauvoir', '1949 · 西蒙娜·德·波伏瓦'],
    ['The Second Sex asks how society makes a woman of a girl.', '《第二性》追问，社会如何把一个女孩塑造成“女人”。']),
  milestone([3270,2540,3625,2850], [3110,2500,3680,3050],
    ['1966 · NOW', '1966 · 美国全国妇女组织'],
    ['Women organise to press for equality in public life.', '女性结成组织，争取平等参与公共生活。']),
  milestone([2790,2700,3258,3300], [2650,2670,3280,3508],
    ['1967 · Betty Friedan', '1967 · 贝蒂·弗里丹'],
    ['The struggle over discrimination moves into the workplace.', '反对性别歧视的斗争走进工作场所。']),
  milestone([3270,2850,3750,3328], [3230,2800,3880,3508],
    ['1985 · Guerrilla Girls', '1985 · 游击队女孩'],
    ['Who gets shown on the museum wall, and who gets to make the art?', '谁被挂在美术馆的墙上，谁又能以艺术家的身份参展？']),
  milestone([3750,2730,4250,3328], [3580,2680,4380,3508],
    ['2007 · Ruth Bader Ginsburg', '2007 · 鲁斯·巴德·金斯伯格'],
    ['The timeline turns to the right to decide whether to carry a pregnancy.', '时间轴转向一个切身的问题，是否继续妊娠该由谁决定？']),
  milestone([4340,2732,4644,3156], [4310,2690,4850,3508],
    ['2014 · HeForShe', '2014 · HeForShe'],
    ['The campaign invites men to take part in the fight for equality.', '倡议把问题抛给男性，争取平等，你愿意做什么？']),
];

export const timelines: Drawing[] = [
  {
    name: 'axes', trim: [0,910,4961,2440], title: ['Five axes', '五轴'],
    alt: ['1760–2000. Five linked histories of capitalism, patriarchy, labour, sexuality and reproduction.',
      '1760–2000 年，资本主义、父权制、劳动、性与再生产五条红线彼此交叠。'],
    details: history,
  },
  {
    name: 'pioneers', trim: [0,2440,4961,3508], title: ['Pioneers', '先驱'],
    alt: ['The Process of Rose and Bread. A collage of feminist organising from 1791 to 2014.',
      '玫瑰与面包。1791 至 2014 年女性主义运动中的人物与事件拼贴。'],
    details: pioneers,
  },
];

const acts: [name: Copy, beats: Copy][] = [
  [['Detention', '监禁'], ['Arrest → Transfer → Investigation → Deterrence → Imprisonment', '逮捕 → 押送 → 审查 → 威慑 → 囚禁']],
  [['Residence', '居住'], ['Transition → Security → Monitoring → Supervision → “Freedom”', '过渡 → 设防 → 监测 → 监管 → “自由”']],
  [['Re-education', '思想改造'], ['Denial → Violence → Humiliation → Betrayal → Acceptance', '否认 → 暴力 → 羞辱 → 背叛 → 接受']],
  [['Reproduction', '生育'], ['Preparation → Ritual → Intercourse → Birth → Child-rearing', '准备 → 仪式 → 性交 → 分娩 → 抚育']],
  [['Men’s quarters', '男性活动'], ['Comfort → Openness → Exploitation → Deterrence → Rule', '舒适 → 开放 → 剥削 → 威慑 → 统治']],
];

// The left margin of the original is an essay. The five columns beyond it
// have different widths, and the headings extend across the column edges.
const headings = [476, 1160, 1814, 2511, 3160, 3800];
const columns = [476, 1234, 1911, 2591, 3238, 3800];
export const functional: Drawing = {
  name: 'functional', trim: [0,0,3840,1200], title: ['A–E / Functional analysis', 'A–E / 功能分析原图'],
  alt: ['Five sequences connect dramatic actions, spatial symbols and architectural elements.',
    '监禁、居住、思想改造、生育和男性活动五区的戏剧动作、空间符号与建筑元素。'],
  details: acts.map(([name, note], i) => {
    const x = headings[i];
    const right = columns[i+1];
    const lowerLeft = 100*(columns[i]-x)/(right-x);
    const upperRight = 100*(headings[i+1]-x)/(right-x);
    const join = 100*(414-130)/(1196-130);
    return {
      hit: [x, 130, right, 1196],
      shape: `0 0,${upperRight}% 0,${upperRight}% ${join}%,100% ${join}%,100% 100%,${lowerLeft}% 100%,${lowerLeft}% ${join}%,0 ${join}%`,
      label: [`${'ABCDE'[i]} · ${name[0]}`, `${'ABCDE'[i]} · ${name[1]}`], note,
    };
  }),
};

const blockEdges = [0, 180, 364, 546, 730, 920];
export const blocks: Drawing = {
  name: 'blocks', trim: [0,0,920,1200], title: ['A1–E5 / Block studies', 'A1–E5 / 体块分析原图'],
  alt: ['Twenty-five studies, from detention at A1 to rule at E5.', '五列五行共 25 个空间体块，从 A1 逮捕到 E5 统治。'],
  details: functional.details.map(({label,note}, i) => ({
    hit: [blockEdges[i], 388, blockEdges[i+1], 1200], label, note,
  })),
};

// Read the section first, then follow the route across the separate studies
// on the same sheet. Keep the original red outlines inside each crop.
export const perspective: Drawing = {
  name: 'perspective', trim: [0,0,4961,3508],
  title: ['Full drawing · 4961 × 3508', '完整图纸 · 4961 × 3508'],
  alt: ['A cutaway through the central stair beside studies of the towers, maze and upper floors.',
    '监狱的剖透视与空间构成分析。中央楼梯贯穿剖面，旁边分列着塔楼、迷宫和各层圆盘。'],
  details: [
    milestone([1570,405,2300,1370], [1080,125,2820,1660],
      ['Section · The central stair', '剖面 · 中央楼梯'],
      ['Follow the red edges up the cut. The stair runs past one floor after another, in full view.',
        '沿剖切处的红边往上看，楼梯逐层穿过敞开的楼板，走在上面的人一览无余。']),
    milestone([510,2060,1230,2730], [308,1880,2150,3420],
      ['Four entrances', '四座入口'],
      ['Each dome marks an entrance. Only the top storey meets the street. The other three take her underground.',
        '一座圆顶对应一道入口。只有最上面一层与街道相接，余下三层把她带到地下。']),
    milestone([2400,2490,3410,3200], [2250,2380,3550,3310],
      ['The maze below', '地下迷宫'],
      ['The red links join eight wedges. Inside each wedge, triangular walls cut the next turn out of sight.',
        '红线把八组楔形体块串成一圈。走进其中一组，三角隔墙就挡住了下一个转弯。']),
    milestone([1280,1750,1980,2260], [992,1610,2158,2440],
      ['Back at ground level', '回到地面'],
      ['On the broad lower disc, curved partitions wrap the examination rooms around the centre.',
        '回到下方的大圆盘，弧形隔墙把检查室一间间围在中央。']),
    milestone([2150,1170,2640,1940], [1930,593,2860,2060],
      ['Stair around the shaft', '沿柱盘旋'],
      ['Trace the pale edge around the dark cylinder. The stair winds along the outside of the tower.',
        '顺着黑色圆柱外那一道亮边看，楼梯贴着塔身外侧盘旋向上。']),
    milestone([2780,1770,3500,2190], [2650,1550,3690,2350],
      ['Rooms seen from above', '俯视居室'],
      ['Look between the parallel rows of rooms. The spaces between them leave the floor open to the gaze from above.',
        '看两排居室之间留下的空隙。视线能从上层一直落到居住区的地面。']),
    milestone([3080,665,3610,1130], [2945,510,3760,1290],
      ['The observation floor', '顶冠下的视线'],
      ['The crown narrows as it rises. Beneath it, a floor of one-way glass doubles as the ceiling of the rooms below.',
        '顶冠从宽阔的底部向上收拢。里面的单向玻璃地板，也是楼下居室的天花板。']),
    milestone([3510,1390,4040,1790], [3320,1280,4190,1940],
      ['A woven shell', '缠绕的外壳'],
      ['Where the strands part, the tower shows through. The four detention blocks stand outside the weave.',
        '藤蔓疏开的地方，塔身从缝里露出来。四座监禁楼则留在缠绕的外壳之外。']),
  ],
};

// Include the component caption above its box. Tight pairs of sliders
// share a boundary but have independent hit areas and reading windows.
function node(hit: Rect, name: string, zh: string): Detail {
  const [x,y,r,b] = hit;
  return { hit, crop: [x-12,y-3,r+12,b+3], label: [name, zh] };
}

export const wrap: Drawing = {
  name: 'gh-wrap', trim: [0,0,2232,1056], title: ['Wrap definition', '缠绕电池图'],
  alt: ['Grasshopper definition for fitting strands to a mesh and varying their thickness.',
    'Grasshopper 电池图，从网格贴附、线间避让到变径管。'],
  details: [
    node([421,118,519,167], 'Mesh', '网格输入'),
    node([586,50,816,202], 'OnMesh', '贴附网格'),
    node([1076,116,1370,169], 'Number Slider · 3000', '数值滑块 · 3000'),
    node([1415,49,1641,208], 'SphereCollide', '球体碰撞'),
    node([294,289,394,338], 'Curve', '曲线输入'),
    node([102,344,395,398], 'Number Slider · 8000', '数值滑块 · 8000'),
    node([418,248,703,406], 'Divide Curve', '等分曲线'),
    node([744,249,1019,369], 'Polyline', '连接折线'),
    node([1060,267,1335,386], 'Explode', '拆分线段'),
    node([315,438,536,526], 'Length', '测量长度'),
    node([615,438,934,520], 'Average', '平均长度'),
    node([639,520,934,569], 'Number Slider · 60', '数值滑块 · 60'),
    node([997,442,1203,569], 'Multiplication', '乘法'),
    node([1272,424,1520,587], 'Length (Line)', '线段长度约束'),
    node([1519,229,1739,282], 'Button', '重置按钮'),
    node([1446,289,1741,337], 'Number Slider · 0.01', '数值滑块 · 0.01'),
    node([1433,337,1741,386], 'Boolean Toggle', '布尔开关'),
    node([1796,158,2057,383], 'Solver', '求解器'),
    node([1797,407,2076,569], 'NURBS Curve', 'NURBS 曲线'),
    node([132,681,427,735], 'Number Slider · 300', '数值滑块 · 300'),
    node([492,613,777,771], 'Divide Curve', '沿路径取样'),
    node([846,677,1057,771], 'List Length', '列表长度'),
    node([365,878,660,926], 'Number Slider · 300', '数值滑块 · 300'),
    node([365,926,660,975], 'Number Slider · 2000', '数值滑块 · 2000'),
    node([736,844,1057,975], 'Construct Domain', '构造区间'),
    node([1144,642,1415,798], 'Random', '随机数'),
    node([1502,618,1788,808], 'Pipe Variable', '变径管'),
    node([1534,915,1776,970], 'Colour Swatch', '颜色样本'),
    node([1925,854,2138,976], 'Custom Preview', '自定义预览'),
  ],
};

export const gyroid: Drawing = {
  name: 'gyroid', trim: [0,0,2232,1042], title: ['Gyroid definition', '极小曲面电池图'],
  alt: ['A gyroid cell beside the Grasshopper components for sampling, extracting and thickening the surface.',
    'Gyroid 周期单元与右侧采样、提取等值面、阵列和加厚的 Grasshopper 电池。'],
  details: [
    node([1111,82,1374,135], 'Number Slider · Domain', '数值滑块 · 区间'),
    node([1111,144,1391,197], 'Number Slider · Steps', '数值滑块 · 步数'),
    node([1469,79,1722,197], 'Range', '等距采样'),
    node([1808,61,2005,216], 'Cross Reference', '交叉组合'),
    node([1206,278,1455,469], 'Evaluate', '表达式求值'),
    node([1596,253,1793,443], 'Center Box', '中心盒体'),
    node([1479,446,1686,566], 'Addition', '加法'),
    node([1111,513,1374,566], 'Number Slider', '数值滑块'),
    node([1479,581,1742,630], 'Number Slider · 0.01', '数值滑块 · 0.01'),
    node([1478,632,1786,682], 'Boolean Toggle', '布尔开关'),
    node([1811,395,2097,682], 'Iso Surface', '提取等值面'),
    node([1111,581,1374,631], 'Number Slider · Y', '数值滑块 · Y'),
    node([1111,632,1374,682], 'Number Slider · Z', '数值滑块 · Z'),
    node([1139,717,1458,940], 'Box Array', '盒体阵列'),
    node([1467,847,1730,901], 'Number Slider · Distance', '数值滑块 · 厚度'),
    node([1754,782,2133,939], 'Weaverbird’s Mesh Thicken', 'Weaverbird 网格加厚'),
  ],
};

// Most frames measure 161 × 89. Where the original montage superimposes
// shots, only the exposed part belongs to the underlying shot. Captions are
// reading cues for a sequence, not a transcript or a film timecode.
type Frame = [x: number, y: number, width?: number, height?: number];
function sequence(label: Copy, ...frames: Frame[]): Detail[] {
  return frames.map(([x, y, w = 161, h = 89]) => ({ hit: [x, y, x + w, y + h], label }));
}

export const orwell: Drawing = {
  name: 'orwell', trim: [280,130,2080,2290], title: ['1984', '《1984》'],
  alt: ['The film 1984. Branching paths through resistance, arrest, re-education and betrayal.',
    '电影《1984》镜头关系图。反抗、逮捕、思想改造与背叛沿连线展开。'],
  details: [
    ...sequence(['Under watch', '被注视'], [1024,387,161,91], [1210,387,161,90], [1396,387,161,90]),
    ...sequence(['Revolt', '反抗'], [1203,477,161,38], [1393,477,161,38], [1582,453,161,90]),
    ...sequence(['Take action', '行动'], [838,515,161,90], [1024,515,161,90], [1210,515,161,90], [1396,515,161,90], [838,605,161,39]),
    ...sequence(['Meet in secret', '私下会面'], [838,644,161,90], [1024,644,161,90], [1210,644,161,90], [1398,644,161,90], [1588,644,161,90]),
    ...sequence(['Evade the gaze', '躲避视线'], [839,734,160,64], [1024,734,161,38], [1210,734,161,38], [1398,734,161,38], [1588,734,161,38], [1779,707,161,91]),
    ...sequence(['Intimacy', '亲密'], [1022,772,163,90], [1210,772,161,90], [1399,772,161,90], [1588,772,161,90]),
    ...sequence(['Resist', '抵抗'], [838,838], [1023,900,161,90], [1210,900,161,90], [1399,900,161,90], [1588,900,161,90], [838,963]),
    ...sequence(['Arrest', '逮捕'], [1024,1029,159,90], [1207,1029,162,90], [1399,1029,162,90], [1588,1029,161,90], [1780,1028,159]),
    ...sequence(['Separate', '隔离'], [838,1100,161,62], [839,1162,160], [1023,1162,159], [1207,1162], [1399,1162], [1589,1163,160,88], [1780,1162,159]),
    ...sequence(['Interrogate', '审讯'], [1207,1251,161,47], [1402,1290,160], [1589,1290,160], [1776,1290,160], [842,1330,160,88], [1025,1329,161]),
    ...sequence(['Force a lesson', '强迫学习'], [461,1418], [653,1418,160], [842,1437,158,90], [1029,1418,160], [1217,1418,160], [1402,1418,160], [1589,1418,160]),
    ...sequence(['Break the will', '摧毁意志'], [653,1545,160], [841,1545,160], [1029,1545,160], [1217,1545,160]),
    ...sequence(['Accept', '接受'], [1588,1672,160], [1776,1672,160]),
    ...sequence(['Submit', '屈服'], [462,1799,160], [839,1799,160], [1026,1799,160], [1216,1799,160], [1588,1799,160], [1776,1799,160]),
    ...sequence(['Betray', '背叛'], [462,1925,160], [839,1925,160], [1026,1925,160], [1217,1925,160]),
    ...sequence(['Yield', '放弃抵抗'], [462,2051,160], [1026,2051,160], [1217,2051,160]),
    ...sequence(['Rule', '统治'], [1026,2177,160], [1217,2177,160], [1408,2177,160], [1599,2177,160]),
  ],
};

export const gilead: Drawing = {
  name: 'gilead', trim: [2080,130,3880,2290], title: ['The Handmaid’s Tale', '《使女的故事》'],
  alt: ['The Handmaid’s Tale. Stills trace detention, domestic surveillance and the rituals of forced reproduction.',
    '剧集《使女的故事》镜头关系图。从监禁、家庭监视到强制生育仪式。'],
  details: [
    ...sequence(['Capture', '抓捕'], [2453,387,161,90], [2639,388,161,90]),
    ...sequence(['Transfer', '押送'], [3011,387,161,90], [3198,387], [3383,387], [3569,387]),
    ...sequence(['Intimidate', '威慑'], [2825,514], [3011,514], [3198,514], [3383,514], [3569,514]),
    ...sequence(['Keep watch', '监视'], [2453,640,162], [2826,640], [2691,704,135,63], [2453,767], [2640,767], [2826,767]),
    ...sequence(['Prepare', '准备'], [3384,767], [3570,767], [2267,894], [2453,894]),
    ...sequence(['The ceremony', '仪式'], [3011,894], [3198,894], [3384,894], [3570,894]),
    ...sequence(['Enforce obedience', '迫使服从'], [2825,1021], [3011,1021], [3197,1021], [3383,1021,161,90]),
    ...sequence(['Stage a family', '扮演家庭'], [2266,1148,162], [2453,1148], [2639,1148,162], [2825,1145,161,92]),
    ...sequence(['Childbirth', '分娩'], [3011,1148], [3197,1148], [3383,1148]),
    ...sequence(['A chance to leave', '离开的机会'], [2267,1274], [2453,1274], [2639,1274]),
    ...sequence(['Privilege', '特权'], [3011,1274], [3197,1274], [3383,1274], [3565,1274]),
    ...sequence(['Constrain', '束缚'], [2639,1400], [2825,1400,162], [3011,1400], [3197,1400], [3383,1400,162], [3565,1400]),
    ...sequence(['Discipline', '规训'], [2453,1527], [2639,1527], [2826,1527], [3197,1526], [3383,1526], [3565,1526]),
    ...sequence(['Witness', '目睹'], [2453,1653], [2639,1653], [2825,1653], [3198,1653], [3384,1653], [3565,1653]),
    ...sequence(['Resist', '抵抗'], [2267,1780], [2454,1780], [2639,1780], [2825,1780], [3011,1780], [3198,1780]),
    ...sequence(['In private', '私会'], [2454,1907], [2639,1907], [3198,1907], [3383,1907]),
    ...sequence(['Intimacy', '亲密'], [2638,2034], [2821,2034], [3198,2034], [3384,2034]),
    ...sequence(['Who has control?', '谁能做主？'], [2267,2161], [2453,2161], [2638,2161], [2821,2161], [3383,2161], [3565,2161]),
  ],
};
