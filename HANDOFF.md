# PersonalWebsite — 动态状态与交接入口（HANDOFF）

> 本文件仅记录动态基线、高频命令、未决快照与活跃报告索引（硬限 ≤ 12,288 B，单行 ≤ 240 字）。
> 治理规则、业主拍板与沟通风格见 [AGENTS.md](AGENTS.md)，此处不重复粘贴。

## 1. 当前基线快照

- **窗口压缩计数：0/3**（新主控窗归零）
- **合龙基线**：`main` 从上次公网版 `873f103` 推进至 `dd16bb8`。R4 与 R5 已合并，Neon High 终审结论为 `GO`。
- **R4**：重排手机竖屏图文，恢复 HEX 木构图纸原色，展号 02《黑暗西游记》换用唐僧与八戒的机械雕像封面。
- **R5**：全站中文去掉套话，用第一人称讲创作过程，中英文各自排版。双审提出的 36 项 UI/UX 改进已落实，Venus 编辑器支持逐层调阈值，导出坐标前会校验输入。
- **发布核对**：业主已授权本轮发布。以 `git log -1 --oneline origin/main` 核对含交接快照的提交，以同一提交的 `deploy.yml` 成功记录确认上线。预览 [GitHub Pages](https://ziyi981107.github.io/PersonalWebsite/)。本轮未核对 `home` 端同步。
- **技术栈事实**：Astro 5 SSG + Tailwind CSS v4 + TypeScript（严格模式）+ 零依赖原生 Canvas/TS 交互
- **当前站点规模**：6 组 EN/ZH 真实作品（12 篇 Markdown），共 20 页。首页、作品索引、命令面板和详情前后导航共用六作展序。四门按谱系各取首作，直达 01、03、04、06。
- **封版序幕模块**：`src/components/Intro.astro`、`src/scripts/lake.ts`、`src/scripts/intro.ts`。首页直接显示，矩阵四门从顶栏右角或 Cmd/Ctrl+K 开启。

## 2. 高频确定性命令

```bash
# 全量体检（推荐提交前一键执行：门禁 + 变异测试 + 类型检查 + 静态构建）
npm run verify

# Venus 编辑与导出回归
node --test tools/venus.test.mjs

# 单独运行仓库不变量硬门禁（--strict）
npm run check:invariants

# 单独运行隔离临时仓库变异测试
npm run test:invariants

# Astro 类型校验与默认构建（供本地预览）
npx astro check
npm run build

# GitHub Pages 子路径模式构建
SITE_BASE=/PersonalWebsite npm run build

# 本地预览（根路径 http://127.0.0.1:4321/）
npx astro preview --host 127.0.0.1 --port 4321
```

## 3. 活跃文档与报告索引

- 唯一治理与不可推导规则真源：[AGENTS.md](AGENTS.md)
- 项目对外说明：[README.md](README.md)
- AI 文档盘点、可执行门禁转化与消融实证报告：[docs/reports/AI_DOCS_AUDIT_AND_ABLATION.md](docs/reports/AI_DOCS_AUDIT_AND_ABLATION.md)
- 可执行门禁脚本与变异测试：`tools/check_repo_invariants.mjs`、`tools/check_repo_invariants.test.mjs`

## 4. 业主拍板：巨构压轴展序、署名与真实个人分工

- **完整六作（6 作展序）**：《寄生》→《黑暗西游记》→ Venus → HEX-I-LIENCE → Shot → THE EMERGENCE（巨构压轴）。
- **按展号排列**：01《寄生》、02《黑暗西游记》属建筑叙事，03 Venus 属计算设计，04 HEX-I-LIENCE、05 Shot 属硬件与实体，06 THE EMERGENCE 属软件与AI。原四作 ID 不变。
- **《寄生》PATRIASITISM**：2022 年个人独立作品，Ziyi Jin (Albert)。沿剖面串联八处空间，整版图纸可放大细读，局部与拆分体块联动。保留双环、四面门洞、曲面金字塔顶冠与折叠技术附注。
- **v4 封面**：详情桌面 1920×1080、手机 1440×960，首页与作品索引共用 1280×720 卡图。仅详情在浏览器支持且允许动效时用 CSS 轻视差，其余静态。生产包不含离线渲染器。
- **《黑暗西游记》**：四张展板串联人物关系、26 件器物、38 处细看视图与机械城巡游。创作年份仍标档案，2026 年仅指 AI 对齐重读。
- **六作媒体**：按展序各有 25、45、28、35、36、49 张 WebP，共 218 张（45,653,452 B，含保留素材），未检出 EXIF。压轴另有 9 段 MP4（26,461,447 B）和中英两份 VTT 字幕。
- **Venus 源码**：从网格追踪六组 Alice 等值线练习，串起叠层与切片导出。浏览器演示、源码变体与最终打印选型分开。
- **公开署名**：Ziyi Jin (Albert)。
- **Venus 个人分工（4 项）**：① Team Lead ② 几乎全部 C++ 算法 ③ Grasshopper / SDF 核心建模 ④ 切片与 G-code 准备（AA DRL Workshop II，2024）。
- **Venus 团队分工**：Zhiyi Li 负责 3D 打印操作与监看，Vaibhavi Patil 负责 KUKA 非平面打印探索。导师 Shajay Bhooshan、Henry Louth。代码建模用「我」，试印选材用「我们」。
- **呈现边界**：叠层实验室为原理重演，另列 2024 年录屏和实拍，KUKA 为并行试验。作品问答为静态精编。DigitalFuture 后续资料未找到，暂不展示。
- **HEX-I-LIENCE（木构）分工**：AA DRL Workshop III，2025。Ziyi Jin (Albert) 担任实体组负责人（Fabrication Lead），统筹方木切割、组装和现场调配，参与部分节点设计。Team 7 研究，与 Team 8 在 Bedford Square 联建。
- **实搭与研究分开**：实搭 IV 为 15 种构件、两组底架和三段顶盖，图示总高 1,586 毫米。六角榫为研究试件，退芯才可换向。V 为后续模拟，岩岸和林地仅为概念延展。
- **木构图纸**：新增 26 张原图，串联切口、节点试验、退芯拆装与结构聚合，可对照六步实拍。加工表中 600A 下缘有额外斜边槽，示意图不作加工依据。
- **Shot（仿生机器人）分工**：队友设计机械主体。Ziyi Jin (Albert) 负责全部硬件与编程工作，涵盖 Arduino、硬件元器件、面包板电路和控制代码。试跑与原型图版可对照，控制项关联 Arduino 源码。
- **THE EMERGENCE（毕设巨构）分工**：四人分管体块主设计、流通系统、立面系统和结构系统。Ziyi Jin (Albert) 负责流通系统和项目整体编程，是 3D 打印的主要负责人，并参与部分建模。新增路线研究、实体模型、分段影像和带双语字幕的完整影片。

## 5. 工作区与分支状态（保留全部工作区）

- 本轮合龙时共 29 个工作区。`main` 已包含门户、原六作分支、首轮 w1–w4、R2 至 R5 的提交。可用 `git branch --merged main` 核对。
- `Ziyi981107/parasitism-scenes` 和 `Ziyi981107/parasitism-scenes-v2` 未整体合入。后者仅取业主定稿 `v4-cover-final.png` 转 WebP。不得清理工作区或代交其他分支的未提交内容。

## 6. 新窗接手后的下一步执行清单

1. **公网预览与真机复测**：核对 R4 + R5 版双语六作、压轴正片与字幕在 Pages 子路径的加载，手机竖屏复测图文排版、Venus 编辑与四门陀螺仪。
2. **个人叙事按需补充**：按业主节奏补齐《黑暗西游记》创作年份/分工，或按需从 `home` 端早期简历脱敏提炼公开成长脉络进关于页。
3. **3D 重生与托管演进**：推进 2D 建筑图纸 `.glb` 网页 3D 重生及成熟后的独立域名/Cloudflare 演进；全程严守未经业主明示禁 `git push` 且绝不删任何 worktree。

## 7. 其他未决事项与已知边界

- **2D 建筑图纸 → 网页 3D 重生（`.glb` 接入）**：选定建筑叙事代表作，结合 Blender AI 建模产出轻量化 `.glb` 模型，接入作品页预留的 3D 交互舞台槽位。
- **手机真机 HTTPS 陀螺仪手感复测**：合龙后请业主在手机端打开 GitHub Pages 公网 HTTPS 预览，实测四门彩蛋展厅的陀螺仪授权（`DeviceOrientationEvent.requestPermission`）与触控手感。
- **正式对外亮相前域名与托管演进**：待真实作品齐备准备随简历对外展示前，选购独立域名并按需切换 Cloudflare Pages + R2（承接 `.glb` 大文件、演示视频与未来作品内嵌情境 AI）。
- **推送与外链红线**：未经业主明确指令不执行 `git push` 或线上发布；任何新增页面链接或静态资源必须走 `src/i18n/routes.ts` 的 `localePath()` / `assetPath()`，严禁硬编码裸根路径 `/...`。
- **CI 校验要求**：`.github/workflows/deploy.yml` 已配置 `fetch-depth: 0`（拉取完整历史供门禁校验提交 SHA），并在构建前运行门禁与变异测试。
- **主控减负与换窗硬触发**：遇 API 重试即停新增看图；持续 2 分钟无进展且旧请求结束后单图试 1 次，仍失败转文字标未目检。主控本窗/compact 满 3 次、近 3 轮收/看图 >= 6 张或短问答首字等 >= 30 秒，任一触发即写本文件并提醒换新窗。
