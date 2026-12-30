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
    'The factory gate divides a day’s work in two. The hours at home never appear on the payslip.',
    '厂门把一天的活分成两份。回家做的那份，工资单上找不到。',
  ], peaks('81%')),
  motif(0, [1800, 1126, 2300, 1426], [
    'Follow the red line to the First World War. Women pick up the tools of men sent to the front.',
    '沿红线看到一战。男人上了前线，女人接过他们留下的工具。',
  ], '0 50%,16% 0,48% 0,58% 33%,100% 33%,100% 70%,58% 70%,48% 100%,16% 100%'),
  motif(0, [2300, 1116, 2869, 1446], [
    'During the Second World War the factories need women again. Who gets to send them home when it ends?',
    '二战期间，工厂又需要女工了。仗打完了，谁有权让她们回家？',
  ], '0 33%,37% 33%,48% 0,88% 0,100% 50%,88% 100%,48% 100%,37% 67%,0 67%'),
  motif(0, [3025, 1001, 3560, 1315], [
    'Follow the diamond. She leaves her job to raise a child. When she applies for work again, those years appear as a gap on her CV.',
    '沿菱形走一圈。她辞职带孩子，再找工作时，履历上却空了好几年。',
  ], diamond),
  motif(1, [437, 1277, 781, 1492], [
    'A wife who can stay home is taken as a sign of her husband’s status. She has just as much work to do.',
    '妻子能留在家里，被看作丈夫有地位的标志。她手上的活并没有少。',
  ]),
  motif(1, [896, 1268, 1696, 1517], [
    'As the diagram narrows, ask who owns the tools, controls the income and holds the title to the house.',
    '看图形收窄的地方。家里的工具归谁，收入由谁支配，房子又是谁的？',
  ], waist),
  motif(1, [3321, 1278, 4086, 1507], [
    'The red line takes her back to work. At dinner time the family still waits for her to come home and cook.',
    '沿红线看她重新上班。到了饭点，一家人还在等她回来做饭。',
  ], waist),
  motif(1, [4086, 1184, 4961, 1604], [
    'At the end of the line, someone in the family needs care. Whose work can wait?',
    '红线走到头，家里有人需要照料，谁得先放下手头的工作？',
  ], '0 43%,36% 0,62% 28%,100% 34%,100% 68%,67% 66%,36% 100%,0 57%'),
  motif(2, [779, 1468, 1298, 1782], [
    'A rule written to protect workers can also close the factory door to women.',
    '一条保护工人的规定，也可能把女工挡在厂门外。',
  ], diamond),
  motif(2, [1894, 1430, 2785, 1818], [
    'Whose pay counts as the family income, and whose is treated as a little extra?',
    '谈起养家，谁的工资算家里的主要收入，谁的只算补贴？',
  ], '0 50%,14% 38%,29% 0,53% 40%,74% 14%,86% 37%,100% 50%,86% 63%,74% 88%,53% 60%,29% 100%,14% 63%'),
  motif(2, [2933, 1543, 4067, 1741], [
    'Overtime and travel become tests of commitment. Who looks after the family while you’re away?',
    '能不能加班、出差，成了公司衡量一个人是否敬业的标准。可他能随时抽身，家里又是谁在照料？',
  ]),
  motif(3, [1063, 1662, 1954, 2050], [
    'The same society that buys sexual services places the stigma on the women selling them.',
    '有人花钱购买性服务，背负污名的却是提供服务的女性。',
  ], peaks()),
  motif(3, [2925, 1663, 3816, 2051], [
    'In this account, a young woman sent to the countryside needs permission to return to the city. That power is used to coerce her sexually.',
    '在这段女知青的经历里，返城要经人批准。这道审批权成了性胁迫的手段。',
  ], '0 50%,14% 37%,21% 21%,35% 21%,47% 37%,62% 21%,78% 21%,86% 37%,100% 50%,86% 65%,69% 100%,47% 64%,27% 90%,14% 65%'),
  motif(3, [4043, 1700, 4578, 2014], [
    'Who gets to look? I drew that imbalance into the section as a floor of one-way glass.',
    '谁有权看，谁只能被看？后来画剖面时，我把这层关系画成了一块单向玻璃。',
  ], diamond),
  motif(4, [471, 1913, 681, 2270], [
    'The picture shows a comfortable home. Who does the daily work of keeping it that way?',
    '图里画的是一个安稳的家。要维持这样的日子，每天的家务由谁做？',
  ], diamond),
  motif(4, [1292, 1985, 1653, 2197], [
    'Children grow up to be the next generation of workers. Who counts the hours spent raising them?',
    '孩子长大了，成了下一代工人。把他们带大的那些年，很少有人算过工时。',
  ], diamond),
  motif(4, [2192, 2009, 2580, 2194], [
    'The red outline stops at the housewife’s door. How do we value those years of work once the children have grown up?',
    '红框停在家庭主妇的门口。孩子长大后，她这些年的劳动该怎么算？',
  ]),
  motif(4, [3583, 1977, 4352, 2207], [
    'The board asks what a surrogacy contract can buy, and who controls the pregnancy.',
    '代孕合同能买到什么？怀孕期间，决定权在谁手里？',
  ], waist),
  motif(4, [4352, 1883, 4961, 2303], [
    'Marriage, sex and childbirth meet on the diagram. In the prison I gave each a room of its own.',
    '婚姻、性和生育在图上汇到了一处。画监狱时，我给它们各留了一间房。',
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
    ['In her declaration, she asks whether the revolution’s promise of rights extends to women.', '她在宣言里追问，革命许诺的权利是否也属于女人？']),
  milestone([409,2928,708,3328], [390,2890,810,3508],
    ['1792 · Mary Wollstonecraft', '1792 · 玛丽·沃斯通克拉夫特'],
    ['Wollstonecraft argues that women have an equal right to an education.', '她主张男女平等，女子也有受教育的权利。']),
  milestone([934,2988,1167,3280], [820,2940,1370,3508],
    ['1859 · Paid work', '1859 · 争取就业'],
    ['In Britain, women organise to gain access to a wider range of paid jobs.', '英国女性结社，争取更多有报酬的工作机会。']),
  milestone([748,2540,1095,2988], [710,2510,1170,3280],
    ['1903 · Tokyo', '1903 · 东京'],
    ['Chinese students in Tokyo form a women’s association.', '一群留学日本的中国女学生在东京结社。']),
  milestone([1227,2782,1622,3250], [1190,2740,1775,3508],
    ['1907 · Qiu Jin', '1907 · 秋瑾'],
    ['Qiu Jin founds a newspaper where women can write for one another.', '秋瑾创办《中国女报》，让女性写文章给女性读。']),
  // The 1910 caption sits to the right of Zetkin, above Beauvoir's turban.
  milestone([1622,2540,2280,3250], [1510,2490,2320,3336],
    ['1910 · Clara Zetkin', '1910 · 克拉拉·蔡特金'],
    ['Zetkin proposes an annual women’s day to bring women together.', '蔡特金提议每年定一天为妇女节，号召女性一起行动。'],
    '0 0,100% 0,100% 27%,69% 27%,69% 100%,0 100%'),
  milestone([2080,2740,2480,3328], [1920,2690,2530,3508],
    ['1949 · Simone de Beauvoir', '1949 · 西蒙娜·德·波伏瓦'],
    ['In The Second Sex, Beauvoir asks how society shapes a girl into a woman.', '波伏瓦在《第二性》里追问，社会是怎样把女孩塑造成「女人」的？']),
  milestone([3270,2540,3625,2850], [3110,2500,3680,3050],
    ['1966 · NOW', '1966 · 美国全国妇女组织'],
    ['Women organise to press for equality in public life.', '女性组织起来，争取平等参与公共生活的权利。']),
  milestone([2790,2700,3258,3300], [2650,2670,3280,3508],
    ['1967 · Betty Friedan', '1967 · 贝蒂·弗里丹'],
    ['Friedan challenges sex discrimination at work.', '弗里丹反对职场中的性别歧视。']),
  milestone([3270,2850,3750,3328], [3230,2800,3880,3508],
    ['1985 · Guerrilla Girls', '1985 · 游击队女孩'],
    ['How often do women appear in the paintings on museum walls? How often do they sign them?', '美术馆里，女人有多少次出现在画里，又有多少次在画上署名？']),
  milestone([3750,2730,4250,3328], [3580,2680,4380,3508],
    ['2007 · Ruth Bader Ginsburg', '2007 · 鲁斯·巴德·金斯伯格'],
    ['Who decides whether to continue a pregnancy?', '要不要继续妊娠，决定权在谁手里？']),
  milestone([4340,2732,4644,3156], [4310,2690,4850,3508],
    ['2014 · HeForShe', '2014 · HeForShe'],
    ['The campaign invites men to take part in the fight for equality.', '这项倡议邀请男性一同争取性别平等。']),
];

export const timelines: Drawing[] = [
  {
    name: 'axes', trim: [0,910,4961,2440], title: ['Five axes', '五条时间轴'],
    alt: ['1760–2000. Five linked histories of capitalism, patriarchy, labour, sexuality and reproduction.',
      '1760 至 2000 年，五条红线分别标出资本主义、父权制、劳动、性与再生产的历史。'],
    details: history,
  },
  {
    name: 'pioneers', trim: [0,2440,4961,3508], title: ['Pioneers', '女性主义先驱'],
    alt: ['The Process of Rose and Bread. A collage of feminist organising from 1791 to 2014.',
      '《玫瑰与面包》，按年代拼贴了 1791 至 2014 年女性主义运动中的人物和事件。'],
    details: pioneers,
  },
];

const acts: [name: Copy, beats: Copy][] = [
  [['Detention', '监禁'], ['Arrest → Transfer → Investigation → Deterrence → Imprisonment', '逮捕 → 押送 → 审查 → 威慑 → 囚禁']],
  [['Residence', '居住'], ['Transition → Security → Monitoring → Supervision → “Freedom”', '过渡 → 设防 → 监测 → 监管 → 「自由」']],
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
    '五列分别是监禁、居住、思想改造、生育和男性活动。每列把人物的动作与空间符号、建筑构件一一对照。'],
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
  alt: ['Twenty-five studies, from “Arrest” at A1 to “Rule” at E5.', '从左上角 A1 的「逮捕」到右下角 E5 的「统治」，五行五列共 25 个体块。'],
  details: functional.details.map(({label,note}, i) => ({
    hit: [blockEdges[i], 388, blockEdges[i+1], 1200], label, note,
  })),
};

// Read the section first, then follow the route across the separate studies
// on the same sheet. Keep the original red outlines inside each crop.
export const perspective: Drawing = {
  name: 'perspective', trim: [0,0,4961,3508],
  title: ['Full drawing · 4961 × 3508', '全图 · 4961 × 3508'],
  alt: ['A cutaway through the central stair beside studies of the towers, maze and upper floors.',
    '监狱剖透视图。中央楼梯贯穿各层，周围分开画出监禁楼、地下迷宫和上下两块圆盘。'],
  details: [
    milestone([1570,405,2300,1370], [1080,125,2820,1660],
      ['Section · The central stair', '剖面 · 中央楼梯'],
      ['Follow the red edge of the section. Anyone on the stairs stays in full view all the way up.',
        '沿着剖口的红边往上看。楼梯一层层穿过楼板，走到哪一层都有人能看见她。']),
    milestone([510,2060,1230,2730], [308,1880,2150,3420],
      ['Four entrances', '四处入口'],
      ['Each dome marks an entrance. Only the top storey meets the street. The other three take her underground.',
        '每座圆顶下都有一处入口。最上一层与街道齐平，往下数，还有三层埋在地下。']),
    milestone([2400,2490,3410,3200], [2250,2380,3550,3310],
      ['The maze below', '地下迷宫'],
      ['The red links join eight wedges. Inside each wedge, triangular walls cut the next turn out of sight.',
        '红线串起八组楔形体块。走进其中任何一组，三角形的隔墙都会挡住下一个转角。']),
    milestone([1280,1750,1980,2260], [992,1610,2158,2440],
      ['Back at ground level', '回到地面'],
      ['On the broad lower disc, curved partitions wrap the examination rooms around the centre.',
        '看下层的大圆盘。一间间检查室沿弧形隔墙排开，绕着圆心围成一圈。']),
    milestone([2150,1170,2640,1940], [1930,593,2860,2060],
      ['Stair around the shaft', '绕柱而上的楼梯'],
      ['Trace the pale edge around the dark cylinder. The stair winds along the outside of the tower.',
        '黑色圆柱外那道亮边就是楼梯。顺着它走，得贴着塔身一圈圈往上绕。']),
    milestone([2780,1770,3500,2190], [2650,1550,3690,2350],
      ['Rooms seen from above', '俯视居室'],
      ['The gaps between rows of rooms leave a clear view all the way down to the floor.',
        '从两排居室之间的空隙往下看，视线一直落到居住区的地面。']),
    milestone([3080,665,3610,1130], [2945,510,3760,1290],
      ['The observation floor', '顶冠下的观察层'],
      ['The crown narrows as it rises. Beneath it, a floor of one-way glass doubles as the ceiling of the rooms below.',
        '顶冠下宽上窄。在剖面上，同一块单向玻璃既是男人脚下的地板，也是楼下居室的天花板。']),
    milestone([3510,1390,4040,1790], [3320,1280,4190,1940],
      ['A woven shell', '缠绕的外壳'],
      ['Where the strands part, the tower shows through. The four detention blocks stand outside the weave.',
        '藤蔓之间露出一截塔身。四座圆顶监禁楼都在这层外壳之外。']),
  ],
};

// Include the component caption above its box. Tight pairs of sliders
// share a boundary but have independent hit areas and reading windows.
function node(hit: Rect, name: string, zh: string): Detail {
  const [x,y,r,b] = hit;
  return { hit, crop: [x-12,y-3,r+12,b+3], label: [name, zh] };
}

export const wrap: Drawing = {
  name: 'gh-wrap', trim: [0,0,2232,1056], title: ['Wrap definition', '曲线缠绕组件图'],
  alt: ['Grasshopper definition for fitting strands to a mesh and varying their thickness.',
    'Grasshopper 组件图，从点贴合网格、彼此避让，到沿曲线生成变径管。'],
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
  name: 'gyroid', trim: [0,0,2232,1042], title: ['Gyroid definition', 'Gyroid 组件图'],
  alt: ['A gyroid cell beside the Grasshopper components for sampling, extracting and thickening the surface.',
    '左侧是 Gyroid 周期单元，右侧依次排着采样、提取等值面、阵列和加厚的 Grasshopper 组件。'],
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
    '电影《1984》的分镜拼贴，连线从反抗、逮捕延伸到思想改造和背叛。'],
  details: [
    ...sequence(['Under watch', '遭到监视'], [1024,387,161,91], [1210,387,161,90], [1396,387,161,90]),
    ...sequence(['Revolt', '反抗'], [1203,477,161,38], [1393,477,161,38], [1582,453,161,90]),
    ...sequence(['Act', '行动'], [838,515,161,90], [1024,515,161,90], [1210,515,161,90], [1396,515,161,90], [838,605,161,39]),
    ...sequence(['Meet in secret', '秘密会面'], [838,644,161,90], [1024,644,161,90], [1210,644,161,90], [1398,644,161,90], [1588,644,161,90]),
    ...sequence(['Evade the gaze', '避开监视'], [839,734,160,64], [1024,734,161,38], [1210,734,161,38], [1398,734,161,38], [1588,734,161,38], [1779,707,161,91]),
    ...sequence(['Intimacy', '亲密'], [1022,772,163,90], [1210,772,161,90], [1399,772,161,90], [1588,772,161,90]),
    ...sequence(['Resist', '抵抗'], [838,838], [1023,900,161,90], [1210,900,161,90], [1399,900,161,90], [1588,900,161,90], [838,963]),
    ...sequence(['Arrest', '逮捕'], [1024,1029,159,90], [1207,1029,162,90], [1399,1029,162,90], [1588,1029,161,90], [1780,1028,159]),
    ...sequence(['Separate', '隔离'], [838,1100,161,62], [839,1162,160], [1023,1162,159], [1207,1162], [1399,1162], [1589,1163,160,88], [1780,1162,159]),
    ...sequence(['Interrogate', '审讯'], [1207,1251,161,47], [1402,1290,160], [1589,1290,160], [1776,1290,160], [842,1330,160,88], [1025,1329,161]),
    ...sequence(['Forced instruction', '强制学习'], [461,1418], [653,1418,160], [842,1437,158,90], [1029,1418,160], [1217,1418,160], [1402,1418,160], [1589,1418,160]),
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
    '剧集《使女的故事》的分镜拼贴，从监禁、家中的监视到强制生育仪式。'],
  details: [
    ...sequence(['Capture', '抓捕'], [2453,387,161,90], [2639,388,161,90]),
    ...sequence(['Transfer', '押送'], [3011,387,161,90], [3198,387], [3383,387], [3569,387]),
    ...sequence(['Intimidate', '威慑'], [2825,514], [3011,514], [3198,514], [3383,514], [3569,514]),
    ...sequence(['Keep watch', '监视'], [2453,640,162], [2826,640], [2691,704,135,63], [2453,767], [2640,767], [2826,767]),
    ...sequence(['Prepare', '准备'], [3384,767], [3570,767], [2267,894], [2453,894]),
    ...sequence(['The ceremony', '仪式'], [3011,894], [3198,894], [3384,894], [3570,894]),
    ...sequence(['Enforce obedience', '迫使服从'], [2825,1021], [3011,1021], [3197,1021], [3383,1021,161,90]),
    ...sequence(['Stage a family', '扮成一家人'], [2266,1148,162], [2453,1148], [2639,1148,162], [2825,1145,161,92]),
    ...sequence(['Childbirth', '分娩'], [3011,1148], [3197,1148], [3383,1148]),
    ...sequence(['A chance to leave', '有机会离开'], [2267,1274], [2453,1274], [2639,1274]),
    ...sequence(['Privilege', '特权'], [3011,1274], [3197,1274], [3383,1274], [3565,1274]),
    ...sequence(['Constrain', '束缚'], [2639,1400], [2825,1400,162], [3011,1400], [3197,1400], [3383,1400,162], [3565,1400]),
    ...sequence(['Discipline', '规训'], [2453,1527], [2639,1527], [2826,1527], [3197,1526], [3383,1526], [3565,1526]),
    ...sequence(['Witness', '目睹'], [2453,1653], [2639,1653], [2825,1653], [3198,1653], [3384,1653], [3565,1653]),
    ...sequence(['Resist', '抵抗'], [2267,1780], [2454,1780], [2639,1780], [2825,1780], [3011,1780], [3198,1780]),
    ...sequence(['In private', '私下会面'], [2454,1907], [2639,1907], [3198,1907], [3383,1907]),
    ...sequence(['Intimacy', '亲密'], [2638,2034], [2821,2034], [3198,2034], [3384,2034]),
    ...sequence(['Who has control?', '谁能做主？'], [2267,2161], [2453,2161], [2638,2161], [2821,2161], [3383,2161], [3565,2161]),
  ],
};
