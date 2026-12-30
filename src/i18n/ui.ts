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
      homeDescription: `我是 Ziyi Jin (Albert)，学建筑出身，现在做 AI 产品。六件作品，记录我从画剖面图到写程序、做原型的经历。`,
      worksTitle: '作品 — Albert',
      worksDescription: '从一张监狱剖面图到泰晤士河畔的巨构设想，六件作品串起建筑叙事、计算设计、硬件与实体、软件与AI。',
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
      narrative: { code: 'NAR', name: zhNames.narrative, short: zhNames.narrative, blurb: '一块单向玻璃隔开上下两层，一排喇叭把紧箍咒送进街巷。' },
      computational: { code: 'CMP', name: zhNames.computational, short: zhNames.computational, blurb: '控制点沿轨道旋转，我从不断变化的距离场里逐层提取雕塑的轮廓。' },
      hardware: { code: 'HWR', name: zhNames.hardware, short: zhNames.hardware, blurb: '木榫要试拼才知道哪里卡，机器人偏不偏，得对着尺子看轨迹。' },
      software: { code: 'SWE', name: zhNames.software, short: zhNames.software, blurb: '我用程序查楼里的路网，找出公共通道和住宅支路容易交错的地方。' },
    },
    works: {
      eyebrow: '索引',
      title: '作品索引',
      lead: '前两件作品用建筑图纸讲故事。走进工坊，我们打印雕塑、搭建木亭、调试机器人。最后一站在泰晤士河畔，我们试着把一整个街区装进一栋楼里。',
      synthetic: '示例',
      open: '查看作品',
    },
    work: {
      back: '← 作品',
      year: '年份',
      role: '署名与分工',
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
      title: '从图纸到产品',
      lead: '我是 Ziyi Jin (Albert)，学建筑出身。每画完一张图，我总想再试一版，看看只改一条规则，结果会差多远。后来写程序、进工坊，直到今天做 AI 产品，我都在追问最初的问题。',
      chapters: [
        {
          no: '01',
          title: zhNames.narrative,
          body: '《寄生》的剖面图里，我在上下两层之间画了一条细线。那是块单向玻璃，楼上的男人看得见楼下的女人，她却连楼上有没有人都不知道。',
        },
        {
          no: '02',
          title: zhNames.computational,
          body: '做 Venus 时，我让两圈控制点反向旋转，想把轮廓变化的过程也留在雕塑里。每按一次加号键，程序就存下眼前的轮廓，把下一层往上抬一点。几十层叠起来，柱身便有了扭转的纹路。',
        },
        {
          no: '03',
          title: zhNames.hardware,
          body: '照着同一块样板锯出的方木，拼到一半还是会卡住。我们蹲在工坊地上，试着拼一次，再把榫头锉薄一点。调试 Shot 时，我能写指令让摆锤转动，可要知道这样能否让机身走回直线，还得再跑一次，把摆锤和轨迹拍在一起。',
        },
        {
          no: '04',
          title: zhNames.software,
          body: '做毕业设计时，我写程序找出巨构里绕远的路。每次想添一条近路，我都会翻回平面图，看看它会不会把人流引进住宅区。现在做 AI 产品，我也希望用它的人能这样核对每一条建议，知道它从何而来，再自己决定是否采纳。',
        },
      ],
      contactTitle: '联系方式',
      contactBody:
        '我的邮箱和简历暂未公开。',
      contactPlaceholder: '邮箱 · 未公开',
      cvPlaceholder: '简历 · 未公开',
      privacyTitle: '关于本站',
      privacyItems: [
        'Venus、HEX-I-LIENCE 和 Shot 都是 AA DRL 工作坊的作品。THE EMERGENCE 是我们四个人合作的毕业设计，停留在概念阶段。',
        '本站不做访问统计，不使用 Cookie，也不向第三方发送请求。',
        '这里的内容由我逐一挑选，日常笔记留在私人资料库里，不对外开放。',
      ],
    },
    notFound: {
      code: '404',
      title: '找不到页面',
      body: '可以返回首页，或浏览作品索引。',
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
      empty: '没有匹配的结果，试试作品名或更短的关键词。',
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
