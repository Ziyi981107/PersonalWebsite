# PersonalWebsite — 动态状态与交接入口（HANDOFF）

> 本文件仅记录动态基线、高频命令、未决快照与活跃报告索引（硬限 ≤ 12,288 B，单行 ≤ 240 字）。
> 治理规则、业主拍板与沟通风格见 [AGENTS.md](AGENTS.md)，此处不重复粘贴。

## 1. 当前基线快照

- **窗口压缩计数**：0/3（供新主控窗接手归零）
- **Git 分支 / 合龙基线**：`main` 于 `7e5db72` 完成 6 作双语终版与两部建筑叙事大改版，已获独立 Neon High 双端实图终审与独立 Codex XHigh 里程碑只读终审双 `GO`。最新本地收口提交用 `git log -1 --oneline` 核对。
- **部署与双机同步**：`origin/main` 已于本里程碑推至 `7e5db72`（支持 `/PersonalWebsite` 子路径与根路径 `/` 双模式构建）；`home` 端已完成快进同步、依赖安装与 Orca 专属项目注册。本次 `HANDOFF.md` 收口提交仅留本地未推送。
- **技术栈事实**：Astro 5 SSG + Tailwind CSS v4 + TypeScript（严格模式）+ 零依赖原生 Canvas/TS 交互
- **当前站点规模**：6 组 EN/ZH 真实作品（12 篇 Markdown），共 20 页。首页、作品索引、命令面板和详情前后导航共用六作展序。四门按谱系各取首作，直达 01、03、04、06。
- **封版序幕模块**：`src/components/Intro.astro`、`src/scripts/lake.ts`、`src/scripts/intro.ts`。首页直接显示，矩阵四门从顶栏右角或 Cmd/Ctrl+K 开启。
- **历史文档归档**：原 24 份旧非结构化 AI 文档与 10 张参考截图已 0 物理删除移入 `docs/archive/`（本地保留，已忽略不推公网；默认禁读）

## 2. 高频确定性命令

```bash
# 全量体检（推荐提交前一键执行：门禁 + 变异测试 + 类型检查 + 静态构建）
npm run verify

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
- **《寄生》PATRIASITISM**：2022 年个人独立作品，Ziyi Jin (Albert)。八段空间叙事含双环肃清隔离带、四面门洞与曲面金字塔顶冠。五轴 19 处、女性主义 12 处、影视 161 帧（2.25×），保留功能与体块分析，技术附注默认折叠。
- **v4 封面**：详情桌面 1920×1080、手机 1440×960，首页与作品索引共用 1280×720 卡图。仅详情在浏览器支持且允许动效时用 CSS 轻视差，其余静态。生产包不含离线渲染器。
- **《黑暗西游记》**：符号学转译封面、五张剧照与虚线关系网、两台机器九处定位、第 3 页六框和第 4 页整图（原图均为 4961×3508）、2026 年 AI 对齐重读。创作年份仍标档案，重读年份不作创作年份。
- **全站 WebP**：按展序 17、19、28、9、36、12 张，共 121 张（33,739,618 B，含保留素材），均已校验文件头、尺寸、体积和解码，EXIF 为零。
- **Venus 源码**：页内 `#source-title` 展示双环源码的加层与六列导出，`200linescode` 折叠收录五份独立练习。浏览器演示、源码变体与最终打印选型分开。
- **公开署名**：Ziyi Jin (Albert)。
- **Venus 个人分工（4 项）**：① Team Lead ② 几乎全部 C++ 算法 ③ Grasshopper / SDF 核心建模 ④ 切片与 G-code 准备（AA DRL Workshop II，2024）。
- **Venus 团队分工**：Zhiyi Li 负责 3D 打印操作与监看，Vaibhavi Patil 负责 KUKA 非平面打印探索。导师 Shajay Bhooshan、Henry Louth。代码建模用「我」，试印选材用「我们」。
- **呈现边界**：叠层实验室为原理重演，另列 2024 年录屏和实拍，KUKA 为并行试验。作品问答为静态精编。DigitalFuture 后续资料未找到，暂不展示。
- **HEX-I-LIENCE（木构）分工**：AA DRL Workshop III，2025。Ziyi Jin (Albert) 担任实体组负责人（Fabrication Lead），统筹方木切割、组装和现场调配，参与部分节点设计。Team 7 研究，与 Team 8 在 Bedford Square 联建。
- **实搭与研究分开**：实搭 IV 为 15 种构件、两组底架和三段顶盖，图示总高 1,586 毫米。六角榫为研究试件，退芯才可换向。V 为后续模拟，岩岸和林地仅为概念延展。
- **木构已交付入主干**：双语 `hex-i-lience` 的 `hardware-showcase` 已接入切口对读、退芯拆装、六步实拍和静态工坊问答（9 张 WebP 共 1,086,524 B；其中 3 张已换原生高清、其余 6 张守原生像素不放大），已过审并本地提交，未推送。加工表中 600A 下缘有额外斜边槽，示意图不作加工依据。
- **Shot（仿生机器人）分工**：队友设计机械主体。Ziyi Jin (Albert) 负责全部硬件与编程工作，涵盖 Arduino、硬件元器件、面包板电路和控制代码。
- **THE EMERGENCE（毕设巨构）分工**：四人分管体块主设计、流通系统、立面系统和结构系统。Ziyi Jin (Albert) 负责流通系统和项目整体编程，是 3D 打印的主要负责人，并参与部分建模。

## 5. 九个工作区与分支状态及断点（绝不删除任何 worktree）

> 位置只用分支名与 worktree 目录 basename 指代，严禁写入本机绝对路径；各未提交断点严禁丢弃、清理或越权代交。

1. **主干**：`main`（PersonalWebsite）保留六作展序，更新前两作双语叙事及封面。其余八个工作区本轮核对时均干净，未作改动。
2. **极简门户**：`Ziyi981107/minimal-portal-shell`（`0b81b8d`）已合入。黑白灰首页 0 秒直入，移除莫比乌斯环、拖尾与右侧代码雨，保留 `rain.ts` 源码且不加载。
3. **Venus**：`Ziyi981107/venus-rich-edition`（`05acf27`）已合入。含 28 张 WebP、完整过程与 ZHA CODE Alice（C++ / OpenGL）双语说明。
4. **Shot**：`Ziyi981107/shot-bionic-robot`（`52fc9a4`）已合入。含 36 张 WebP、完整设计过程和三段 Arduino 代码，独立展示机器人实验台。
5. **压轴巨构**：`Ziyi981107/emergence-megabuilding` （`f27a094`）已合入。含 12 张高清 WebP、剖面对读、设计影片取帧与 C# 路径审计。
6. **寄生叙事**：`Ziyi981107/parasitism-narrative` 已合入，主干另补年份、双环与顶冠。
7. **西游改版**：`Ziyi981107/dark-journey-overhaul` 已合入。两作共用 `NarrativeStage.astro`，各自加载对应封面与互动内容。
8. **寄生场景初版**：`Ziyi981107/parasitism-scenes` 仅保留，未合入。
9. **寄生场景新版**：`Ziyi981107/parasitism-scenes-v2` 仅取业主定稿 `v4-cover-final.png` 转 WebP，未合入分支。

## 6. 新窗接手后的下一步执行清单

1. **公网预览与真机复测**：核对公网 GitHub Pages 预览（`7e5db72`）与手机真机 HTTPS 四门陀螺仪手感。
2. **个人叙事按需补充**：按业主节奏补齐《黑暗西游记》创作年份/分工，或按需从 `home` 端早期简历脱敏提炼公开成长脉络进关于页。
3. **3D 重生与托管演进**：推进 2D 建筑图纸 `.glb` 网页 3D 重生及成熟后的独立域名/Cloudflare 演进；全程严守未经业主明示禁 `git push` 且绝不删任何 worktree。

## 7. 其他未决事项与已知边界

- **2D 建筑图纸 → 网页 3D 重生（`.glb` 接入）**：选定建筑叙事代表作，结合 Blender AI 建模产出轻量化 `.glb` 模型，接入作品页预留的 3D 交互舞台槽位。
- **手机真机 HTTPS 陀螺仪手感复测**：合龙后请业主在手机端打开 GitHub Pages 公网 HTTPS 预览，实测四门彩蛋展厅的陀螺仪授权（`DeviceOrientationEvent.requestPermission`）与触控手感。
- **正式对外亮相前域名与托管演进**：待真实作品齐备准备随简历对外展示前，选购独立域名并按需切换 Cloudflare Pages + R2（承接 `.glb` 大文件、演示视频与未来作品内嵌情境 AI）。
- **推送与外链红线**：未经业主明确指令不执行 `git push` 或线上发布；任何新增页面链接或静态资源必须走 `src/i18n/routes.ts` 的 `localePath()` / `assetPath()`，严禁硬编码裸根路径 `/...`。
- **CI 校验要求**：`.github/workflows/deploy.yml` 已配置 `fetch-depth: 0`（拉取完整历史供门禁校验提交 SHA），并在构建前运行门禁与变异测试。
- **Flash 降级链额度备注**：Pi 周额度已耗尽（约 2 天多后重置），重置前 Flash 级任务暂走 `codebuddy` / `kimi-k3.2-flash` / `high`。
- **主控减负与换窗硬触发**：遇 API 重试即停新增看图；持续 2 分钟无进展且旧请求结束后单图试 1 次，仍失败转文字标未目检。主控本窗/compact 满 3 次、近 3 轮收/看图 >= 6 张或短问答首字等 >= 30 秒，任一触发即写本文件并提醒换新窗。
