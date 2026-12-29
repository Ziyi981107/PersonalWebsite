export const LOCALES = ['en', 'zh'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export const HTML_LANG: Record<Locale, string> = { en: 'en', zh: 'zh-CN' };

const enNames = {
  narrative: 'Architectural Narrative',
  computational: 'Computational Design',
  hardware: 'Hardware & Fabrication',
  software: 'Software & AI',
};
const zhNames: typeof enNames = {
  narrative: '建筑叙事',
  computational: '计算设计',
  hardware: '硬件与实体',
  software: '软件与AI',
};

export const ui = {
  en: {
    meta: {
      homeTitle: `Albert — ${Object.values(enNames).join(' · ')}`,
      homeDescription:
        'Six works by Albert, from architectural narrative and computational design to hardware, fabrication, software and AI.',
      worksTitle: 'Works — Albert',
      worksDescription: 'Six works, from two architectural allegories to a megastructure on the Thames.',
      aboutTitle: 'About — Albert',
      aboutDescription: 'From drawing board to running system.',
      notFoundTitle: '404 — Page not found',
      notFoundDescription: 'This page could not be found.',
    },
    nav: {
      works: 'Works',
      about: 'About',
      langGroup: 'Language',
      skip: 'Skip to content',
    },
    disciplines: {
      narrative: { code: 'NAR', name: enNames.narrative, short: 'Narrative', blurb: 'Space first. Drawings re-grown as volume, light and sequence.' },
      computational: { code: 'CMP', name: enNames.computational, short: 'Computational', blurb: 'Rules before shapes. Solvers, generators and simulation you can audit.' },
      hardware: { code: 'HWR', name: enNames.hardware, short: 'Hardware', blurb: 'When the drawing has to survive tolerances, cables and gravity.' },
      software: { code: 'SWE', name: enNames.software, short: 'Software', blurb: 'Systems that stay legible after the demo: interfaces, pipelines, agents.' },
    },
    works: {
      eyebrow: 'INDEX',
      title: 'Works',
      lead: 'Two architectural fables, a 3D print, a timber structure, a walking robot and a city by the Thames.',
      synthetic: 'SYNTHETIC SAMPLE',
      open: 'Open project',
    },
    work: {
      back: '← Works',
      year: 'Year',
      role: 'Role',
      discipline: 'Discipline',
      stage: 'Stage',
      tags: 'Tags',
      plate: 'Plate',
      stepsTitle: 'Steps',
      stepHint: 'Select a step to highlight it on the drawing.',
      timecode: 'Demo timeline',
      timecodeReserved: 'Video slot reserved — timecodes are wired, footage is not.',
      seg2d: '2D',
      segSplit: 'Split',
      seg3d: '3D',
      slot3dTitle: 'MODEL SLOT — RESERVED',
      slot3dBody: 'A .glb viewport mounts here. The stage already switches to this pane; the geometry is not loaded in the prototype.',
      slotVideoTitle: 'VIDEO SLOT — RESERVED',
      slotVideoBody: 'Footage mounts here. Step timecodes below are already bound to the timeline.',
      aiTitle: 'CONTEXTUAL AI SLOT',
      aiBadge: 'OFFLINE',
      aiBody: 'Questions about this project will appear here. This placeholder sends no data.',
      next: 'Next',
      prev: 'Previous',
    },
    about: {
      eyebrow: 'ABOUT',
      title: 'From drawing board to running system',
      lead: 'Four disciplines, taken in order, each one because the previous one ran out of answers.',
      chapters: [
        {
          no: '01',
          title: enNames.narrative,
          body: 'It started with drawings: plan, section, axonometric. Architecture teaches you that a decision is a line, and that a line has consequences you can walk through. It also teaches you that a beautiful drawing can hide a bad building — the discipline is in the section, not the render.',
        },
        {
          no: '02',
          title: enNames.computational,
          body: 'Parametric modelling turned the drawing into a rule set. Once a plan is a function, you can search it: daylight, structure, circulation, cost. The interesting part was never the shape, it was being able to say why the shape was that shape.',
        },
        {
          no: '03',
          title: enNames.hardware,
          body: 'Physical builds are where the tolerances argue back. Sensors drift, motors stall, a bracket needs two more millimetres. Hardware taught me to design for the failure mode, and to keep a change log that a stranger could follow.',
        },
        {
          no: '04',
          title: enNames.software,
          body: 'Software is the discipline where the loop closes fastest: write, run, observe, change. The current work is in systems that stay legible — interfaces for people who have to trust them, pipelines that can be audited, and AI components that know the size of their own uncertainty.',
        },
      ],
      contactTitle: 'Contact',
      contactBody:
        'Contact details are intentionally absent from this prototype. In the published version this line carries a single email address and an optional CV link — no phone number, no social feed, no tracking.',
      contactPlaceholder: 'EMAIL — RESERVED',
      cvPlaceholder: 'CV — OPTIONAL, RESERVED',
      privacyTitle: 'Notes on this prototype',
      privacyItems: [
        'Venus, HEX-I-LIENCE and Shot grew out of AA DRL workshops. THE EMERGENCE was our four-person graduation project.',
        'No analytics, cookies or third-party requests.',
        'The knowledge base behind this site stays private; only explicitly public material is ever published.',
      ],
    },
    notFound: {
      code: '404',
      title: 'Page not found',
      body: 'This path doesn’t match a page in the portfolio.',
      home: 'Back home',
      works: 'Open the works index',
    },
    palette: {
      placeholder: 'Type a command or search…',
      groups: { navigate: 'NAVIGATE', works: 'WORKS', actions: 'ACTIONS' },
      home: 'Home',
      portal: 'Portal Room',
      worksIndex: 'Works index',
      about: 'About',
      toggleLang: 'Switch to 中文',
      empty: 'No matching command.',
      foot: '↑↓ NAVIGATE · ↵ OPEN · ESC CLOSE',
      esc: 'ESC',
      open: 'Open command palette',
    },
  },
  zh: {
    meta: {
      homeTitle: `Albert — ${Object.values(zhNames).join(' · ')}`,
      homeDescription: `Albert 的个人作品集，涵盖${Object.values(zhNames).join('、')}。`,
      worksTitle: '作品 — Albert',
      worksDescription: '从两则建筑寓言到泰晤士河畔的巨构，沿四个谱系读六件作品。',
      aboutTitle: '关于 — Albert',
      aboutDescription: '从绘图桌到可运行的系统。',
      notFoundTitle: '404 — 找不到页面',
      notFoundDescription: '这个地址没有对应的页面。',
    },
    nav: {
      works: '作品',
      about: '关于',
      langGroup: '语言',
      skip: '跳到正文',
    },
    disciplines: {
      narrative: { code: 'NAR', name: zhNames.narrative, short: zhNames.narrative, blurb: '空间优先。把图纸重新长成体量、光线与序列。' },
      computational: { code: 'CMP', name: zhNames.computational, short: zhNames.computational, blurb: '规则先于形状。可核查的求解器、生成器与仿真。' },
      hardware: { code: 'HWR', name: zhNames.hardware, short: zhNames.hardware, blurb: '当图纸必须扛住公差、线缆与重力。' },
      software: { code: 'SWE', name: zhNames.software, short: zhNames.software, blurb: '演示结束之后依然可读的系统：界面、流水线、智能体。' },
    },
    works: {
      eyebrow: 'INDEX',
      title: '作品',
      lead: '两则建筑寓言、一件 3D 打印雕塑、一座木构、一个行走机器人，最后是泰晤士河畔的空中城市。',
      synthetic: '合成样板',
      open: '查看作品',
    },
    work: {
      back: '← 作品',
      year: '年份',
      role: '角色',
      discipline: '谱系',
      stage: '舞台',
      tags: '标签',
      plate: '图版',
      stepsTitle: '步骤',
      stepHint: '选择步骤，在图上高亮对应位置。',
      timecode: '演示时间码',
      timecodeReserved: '视频槽位预留 — 时间码已接线，素材尚未接入。',
      seg2d: '2D',
      segSplit: '对比',
      seg3d: '3D',
      slot3dTitle: 'MODEL SLOT — RESERVED',
      slot3dBody: '此处将挂载 .glb 视口。舞台已能切换到这一屏，但原型未加载几何体。',
      slotVideoTitle: 'VIDEO SLOT — RESERVED',
      slotVideoBody: '此处将挂载演示素材。下方步骤时间码已与时间轴绑定。',
      aiTitle: 'CONTEXTUAL AI SLOT',
      aiBadge: '未启用',
      aiBody: '此处预留作品问答功能。当前不连接模型，也不发送数据。',
      next: '下一件',
      prev: '上一件',
    },
    about: {
      eyebrow: 'ABOUT',
      title: '从绘图桌到可运行的系统',
      lead: '四个谱系，按顺序走完每一个 —— 因为上一个已经答不上来了。',
      chapters: [
        {
          no: '01',
          title: zhNames.narrative,
          body: '一切从图纸开始：平面、剖面、轴测。建筑训练告诉你，一个决定就是一条线，而一条线有它自己的后果，你可以走进去看个究竟。它同样告诉你，漂亮的图可以掩盖糟糕的房子 —— 真功夫在剖面里，不在效果图里。',
        },
        {
          no: '02',
          title: zhNames.computational,
          body: '参数化建模把图纸变成了规则集合。一旦平面成为函数，你就可以搜索它：采光、结构、流线、造价。有意思的从来不是形状本身，而是你能说清楚这个形状为什么是这个形状。',
        },
        {
          no: '03',
          title: zhNames.hardware,
          body: '实体建造是公差开始反驳你的地方。传感器会漂，电机会堵，支架需要再留两毫米。硬件教会我为失效模式做设计，也教会我写一份陌生人能照着做的变更记录。',
        },
        {
          no: '04',
          title: zhNames.software,
          body: '软件是闭环最快的一门：写、跑、观察、改。现在的精力放在「依然可读」的系统上 —— 让人愿意信任的界面，可审计的流水线，以及清楚自己不确定性有多大的 AI 组件。',
        },
      ],
      contactTitle: '联系',
      contactBody:
        '本原型刻意不放联系方式。正式发布时，这一行只保留一个邮箱地址与一个可选的简历入口 —— 不留手机号，不接社交信息流，不做追踪。',
      contactPlaceholder: 'EMAIL — RESERVED',
      cvPlaceholder: 'CV — OPTIONAL, RESERVED',
      privacyTitle: '关于本原型的说明',
      privacyItems: [
        '《维纳斯》、HEX-I-LIENCE 和 Shot 来自 AA DRL 工作坊。THE EMERGENCE 是我们四人合作的毕设概念研究。',
        '无统计、无 Cookie、无第三方请求。',
        '本站背后的知识库保持私有，只有显式标记为公开的内容才会进入发布产物。',
      ],
    },
    notFound: {
      code: '404',
      title: '找不到页面',
      body: '这个地址没有对应的页面。',
      home: '返回首页',
      works: '打开作品索引',
    },
    palette: {
      placeholder: '输入命令或搜索…',
      groups: { navigate: '导航', works: '作品', actions: '操作' },
      home: '首页',
      portal: '彩蛋展厅',
      worksIndex: '作品索引',
      about: '关于',
      toggleLang: 'Switch to English',
      empty: '没有匹配的命令。',
      foot: '↑↓ 选择 · ↵ 打开 · ESC 关闭',
      esc: 'ESC',
      open: '打开命令面板',
    },
  },
};

/** Compile-time guarantee that both locales carry the same key structure. */
const _enShape: typeof ui.zh = ui.en;
const _zhShape: typeof ui.en = ui.zh;
void _enShape;
void _zhShape;

export type UIDict = typeof ui.en;
export function t(locale: Locale): UIDict {
  return ui[locale] as UIDict;
}
