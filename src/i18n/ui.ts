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
        'I’m Ziyi Jin (Albert). I studied architecture and now build AI products. These six projects trace how I came to work with code, timber and electronics.',
      worksTitle: 'Works — Albert',
      worksDescription: 'Six projects, from a prison drawn in section to a proposed district under one roof on the Thames.',
      aboutTitle: 'About — Albert',
      aboutDescription: 'I’m Ziyi Jin (Albert). I studied architecture. Here’s how I came to write code and build AI products.',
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
      narrative: { code: 'NAR', name: enNames.narrative, short: 'Narrative', blurb: 'A glass floor changes who can see whom in a prison. A loudspeaker carries a spell across a city.' },
      computational: { code: 'CMP', name: enNames.computational, short: 'Computational', blurb: 'I used the distance to a handful of moving points to draw the contours of a sculpture.' },
      hardware: { code: 'HWR', name: enNames.hardware, short: 'Hardware', blurb: 'We fitted timber joints by hand and tracked a robot’s drift against a ruler.' },
      software: { code: 'SWE', name: enNames.software, short: 'Software', blurb: 'I wrote code to see which routes through a building might send a crowd past someone’s front door.' },
    },
    works: {
      eyebrow: 'INDEX',
      title: 'Works',
      lead: 'The first two projects are stories told in drawings. In the workshop we printed a sculpture, built a timber pavilion and got a robot moving. For the last project we imagined a whole neighbourhood under one roof by the Thames.',
      synthetic: 'Sample',
      open: 'View project',
    },
    work: {
      back: '← Works',
      year: 'Year',
      role: 'My role',
      discipline: 'Discipline',
      stage: 'Format',
      tags: 'Tags',
      plate: 'Plate',
      stepsTitle: 'Steps',
      stepHint: 'Choose a step to see it on the drawing.',
      timecode: 'Demo timeline',
      timecodeReserved: 'The timeline shows each step. Video is unavailable.',
      seg2d: '2D',
      segSplit: 'Split',
      seg3d: '3D',
      slot3dTitle: '3D model unavailable',
      slot3dBody: 'You can still explore the drawing in 2D.',
      slotVideoTitle: 'Video unavailable',
      slotVideoBody: 'Use the timeline below to follow the steps.',
      aiTitle: 'Project Q&A',
      aiBadge: 'Unavailable',
      aiBody: 'Live questions are off. This section sends no data.',
      next: 'Next',
      prev: 'Previous',
    },
    about: {
      eyebrow: 'ABOUT',
      title: 'Why I write code',
      lead: 'I’m Ziyi Jin (Albert). I studied architecture. Whenever I finished a drawing I wanted to try one more version. How much would change if I changed a single rule? Writing code let me find out.',
      chapters: [
        {
          no: '01',
          title: enNames.narrative,
          body: 'In the section drawing for PATRIASITISM, a thin line separates two floors. It’s a sheet of one-way glass. The man upstairs can watch the woman below. She can’t even tell he’s there.',
        },
        {
          no: '02',
          title: enNames.computational,
          body: 'For Venus I set two rings of points spinning in opposite directions. I wanted to keep a trace of the changing outline. Each time I pressed the plus key, my program saved the outline and drew the next one a little higher. A few dozen keystrokes later I had a column.',
        },
        {
          no: '03',
          title: enNames.hardware,
          body: 'Two pieces of timber marked with the same template could still jam. We’d crouch on the workshop floor and file the joint until it fitted. With Shot, I could write a command to turn a pendulum. To see what that did to the robot’s course, I’d need another set of test runs.',
        },
        {
          no: '04',
          title: enNames.software,
          body: 'For our thesis I wrote code to find detours in a building. Before drawing a shortcut, I had to check whose front door it would pass. Now that I build AI products, I want people to be able to trace a suggestion back to its source and decide for themselves whether to take it.',
        },
      ],
      contactTitle: 'Contact',
      contactBody:
        'For now, I’m keeping my contact details and CV private.',
      contactPlaceholder: 'Email · private',
      cvPlaceholder: 'CV · private',
      privacyTitle: 'About this site',
      privacyItems: [
        'Venus, HEX-I-LIENCE and Shot came out of AA DRL workshops. THE EMERGENCE is a concept we developed as a team of four for our thesis.',
        'This site uses no analytics or cookies and makes no third-party requests.',
        'I choose what to share here. My working notes stay private.',
      ],
    },
    notFound: {
      code: '404',
      title: 'Page not found',
      body: 'Try the project index or head back to the home page.',
      home: 'Home',
      works: 'Works index',
    },
    palette: {
      placeholder: 'Search or jump to…',
      groups: { navigate: 'PAGES', works: 'WORKS', actions: 'ACTIONS' },
      home: 'Home',
      portal: 'Portal Room',
      portalHint: 'Four gates, four projects',
      worksIndex: 'Works index',
      about: 'About',
      toggleLang: '切换到中文',
      empty: 'No matches. Try a project title or a shorter search.',
      foot: '↑↓ SELECT · ↵ OPEN · ESC CLOSE',
      esc: 'ESC',
      open: 'Open command palette',
    },
  },
  zh: {
    meta: {
      homeTitle: `Albert — ${Object.values(zhNames).join(' · ')}`,
      homeDescription: `我是 Ziyi Jin (Albert)。我学的是建筑，现在做 AI 产品。这六件作品里，有我画的图、写的程序，也有和同伴一起动手搭的东西。`,
      worksTitle: '作品 — Albert',
      worksDescription: '六件作品，从一张监狱剖面图开始，最后回到泰晤士河边，看我们怎样把一座城区放进一栋楼里。',
      aboutTitle: '关于 — Albert',
      aboutDescription: '我是 Ziyi Jin (Albert)。从画建筑图到写程序、做 AI 产品，我想讲讲这一路上遇到的几个问题。',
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
      narrative: { code: 'NAR', name: zhNames.narrative, short: zhNames.narrative, blurb: '一块玻璃让楼上的人看见楼下，一排喇叭把紧箍咒送进街巷。' },
      computational: { code: 'CMP', name: zhNames.computational, short: zhNames.computational, blurb: '我让几个点动起来，按距离画出一层层雕塑的轮廓。' },
      hardware: { code: 'HWR', name: zhNames.hardware, short: zhNames.hardware, blurb: '木榫合不合，得上手拼。机器人走不走直，得摆把尺子在旁边看。' },
      software: { code: 'SWE', name: zhNames.software, short: zhNames.software, blurb: '我写程序查楼里的路，看看散场的人会不会抄近道经过谁家门口。' },
    },
    works: {
      eyebrow: '索引',
      title: '作品索引',
      lead: '先读两则画在纸上的故事，再到工坊里看我们怎么打印雕塑、搭木亭、让机器人走起来。最后回到泰晤士河边，我们想把一整个街区装进一栋楼里。',
      synthetic: '示例',
      open: '看作品',
    },
    work: {
      back: '← 作品',
      year: '年份',
      role: '我的分工',
      discipline: '类别',
      stage: '形式',
      tags: '标签',
      plate: '图版',
      stepsTitle: '步骤',
      stepHint: '选一步，图上会标出对应的位置。',
      timecode: '演示进度',
      timecodeReserved: '可以按时间查看各步，暂无视频。',
      seg2d: '2D',
      segSplit: '对比',
      seg3d: '3D',
      slot3dTitle: '暂无三维模型',
      slot3dBody: '切换到 2D 可继续看图。',
      slotVideoTitle: '暂无视频',
      slotVideoBody: '可沿下方时间轴查看各步。',
      aiTitle: '作品问答',
      aiBadge: '暂未开放',
      aiBody: '这里暂时不能在线提问，也不会发送数据。',
      next: '下一件',
      prev: '上一件',
    },
    about: {
      eyebrow: '关于我',
      title: '我为什么写程序',
      lead: '我是 Ziyi Jin (Albert)，学建筑出身。每画完一张图，我总想再试一版。只改一条规则，整张图会变多少？有了程序，我就能一遍遍试下去。',
      chapters: [
        {
          no: '01',
          title: zhNames.narrative,
          body: '画《寄生》的剖面图时，我用一条细线隔开了上下两层。那是一块单向玻璃。楼上的男人看得见楼下的女人，她却连楼上有没有人都不知道。',
        },
        {
          no: '02',
          title: zhNames.computational,
          body: '做 Venus 时，我让两圈点朝相反的方向转，轮廓也跟着变。我给加号键写了个小功能。每按一下，就把这一刻的轮廓留在原地，下一圈往上画一点。按了几十下，一根柱子就立起来了。',
        },
        {
          no: '03',
          title: zhNames.hardware,
          body: '照着同一块样板锯出来的两根方木，拼到一半也会卡住。我们得蹲在工坊地上，一点点把榫头锉到合适。做 Shot 时，我写了条指令让摆锤转向。它能把走偏的机器人带回来吗？手头的试跑记录还答不上来。',
        },
        {
          no: '04',
          title: zhNames.software,
          body: '做毕设时，我写程序找出楼里哪些路绕得远。真要添一条近路，还得看看它会从谁家门口经过。现在做 AI 产品，我也希望用它的人能看清一条建议是怎么来的，自己决定采不采纳。',
        },
      ],
      contactTitle: '联系',
      contactBody:
        '目前我还没在这里公开联系方式和简历。',
      contactPlaceholder: '邮箱 · 未公开',
      cvPlaceholder: '简历 · 未公开',
      privacyTitle: '关于本站',
      privacyItems: [
        'Venus、HEX-I-LIENCE 和 Shot 都是 AA DRL 工作坊的作品。THE EMERGENCE 是我们四个人合作的毕业设计，停留在概念阶段。',
        '本站不做访问统计，不使用 Cookie，也不向第三方发送请求。',
        '我自己挑选在这里公开的内容。平时做的笔记仍然留在私人资料库里。',
      ],
    },
    notFound: {
      code: '404',
      title: '找不到页面',
      body: '可以回到首页，或从作品索引里找一找。',
      home: '返回首页',
      works: '作品索引',
    },
    palette: {
      placeholder: '搜作品、页面或命令…',
      groups: { navigate: '页面', works: '作品', actions: '操作' },
      home: '首页',
      portal: '彩蛋展厅',
      portalHint: '四扇门通往四件作品',
      worksIndex: '作品索引',
      about: '关于',
      toggleLang: 'Switch to English',
      empty: '没找到。试试作品名，或少输几个字。',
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
