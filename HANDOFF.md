# PersonalWebsite — 动态状态与交接入口（HANDOFF）

> 本文件仅记录动态基线、高频命令、未决快照与活跃报告索引（硬限 ≤ 12,288 B，单行 ≤ 240 字）。
> 治理规则、业主拍板与沟通风格见 [AGENTS.md](AGENTS.md)，此处不重复粘贴。

## 1. 当前基线快照

- **窗口压缩计数**：0/3（供新主控窗接手归零）
- **Git 分支 / 基准提交**：`main` / `e62eabe`（基于公网已上线 `f6fcb9d` 新增已过审木构 HEX-I-LIENCE，并含 Venus 头版，未推送）
- **公网预览地址**：GitHub Pages 免费 HTTPS（公网当前在 `f6fcb9d`；支持 `/PersonalWebsite` 子路径与根路径 `/` 双模式构建）
- **技术栈事实**：Astro 5 SSG + Tailwind CSS v4 + TypeScript（严格模式）+ 零依赖原生 Canvas/TS 交互
- **当前站点规模**：4 组 EN/ZH 对称作品（8 篇 Markdown），Venus 与 HEX-I-LIENCE 为真实作品，01 和 04 暂为样板，共 16 页，纯暗黑基线
- **封版序幕模块**：`src/components/Intro.astro`、`src/scripts/lake.ts`、`src/scripts/intro.ts`（主干封版基线；`minimal-portal-shell` 分支另有业主序幕新拍板，见第 5 节）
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
- **一期四作（一期 4 作）**：Venus → HEX-I-LIENCE → Shot → THE EMERGENCE。以上为展序，非时间线；本轮替换 03 硬件设计，保留四谱系结构，合龙进 main 时先上一期 4 作巨构压轴。
- **公开署名**：Ziyi Jin (Albert)。
- **Venus 个人分工（4 项）**：① Team Lead ② 几乎全部 C++ 算法 ③ Grasshopper / SDF 核心建模 ④ 切片与 G-code 准备（AA DRL Workshop II，2024）。
- **Venus 团队分工**：Zhiyi Li 负责 3D 打印操作与监看，Vaibhavi Patil 负责 KUKA 非平面打印探索。导师 Shajay Bhooshan、Henry Louth。代码建模用「我」，试印选材用「我们」。
- **呈现边界**：叠层实验室为原理重演，另列 2024 年录屏和实拍，KUKA 为并行试验。作品问答为静态精编。DigitalFuture 后续资料未找到，暂不展示。
- **HEX-I-LIENCE（木构）分工**：AA DRL Workshop III，2025。Ziyi Jin (Albert) 担任实体组负责人（Fabrication Lead），统筹方木切割、组装和现场调配，参与部分节点设计。Team 7 研究，与 Team 8 在 Bedford Square 联建。
- **实搭与研究分开**：实搭 IV 为 15 种构件、两组底架和三段顶盖，图示总高 1,586 毫米。六角榫为研究试件，退芯才可换向。V 为后续模拟，岩岸和林地仅为概念延展。
- **木构已交付入主干**：双语 `hex-i-lience` 的 `hardware-showcase` 已接入切口对读、退芯拆装、六步实拍和静态工坊问答（9 张 WebP 共 1,086,524 B；其中 3 张已换原生高清、其余 6 张守原生像素不放大），已过审并本地提交，未推送。加工表中 600A 下缘有额外斜边槽，示意图不作加工依据。
- **Shot（仿生机器人）分工**：队友设计机械主体。Ziyi Jin (Albert) 负责全部硬件与编程工作，涵盖 Arduino、硬件元器件、面包板电路和控制代码。
- **THE EMERGENCE（毕设巨构）分工**：四人分管体块主设计、流通系统、立面系统和结构系统。Ziyi Jin (Albert) 负责流通系统和项目整体编程，是 3D 打印的主要负责人，并参与部分建模。

## 5. 五个工作区与分支状态及断点（绝不删除任何 worktree）

> 位置只用分支名与 worktree 目录 basename 指代，严禁写入本机绝对路径；各未提交断点严禁丢弃、清理或越权代交。

1. **主干**：分支 `main`（目录 basename：`PersonalWebsite`），提交 `e62eabe`，状态 CLEAN。已含 Venus 头版与过审木构；木构已完成原生高清换图并本地提交。
2. **极简门户外壳**：分支 `Ziyi981107/minimal-portal-shell`（worktree basename：`minimal-portal-shell`），提交 `0b81b8d`，状态 CLEAN，已完工待合入：
   首页 0 秒直入极简黑白灰、撤下莫比乌斯环/鼠标拖尾/右侧代码雨但保留 `rain.ts` 源码、角落四门矩阵彩蛋与 AGENTS 序幕新拍板。
3. **Venus 豪华加厚**：分支 `Ziyi981107/venus-rich-edition`（worktree basename：`venus-rich-edition`），基线 `c2ba1a3`（含 4 块豪华加厚，已提交）；
   工作区保留 33 个未提交高清原图换血改动断点，待错峰校验并补 ZHA CODE Alice C++/OpenGL 说明后提交。
4. **Shot 仿生机器人加厚**：分支 `Ziyi981107/shot-bionic-robot`（worktree basename：`shot-bionic-robot`），基线 `8a6d52e`（含初版 Shot，已提交）；
   工作区保留 43 个未提交完整设计过程加厚 + 高清图 + Arduino 代码改动断点，待错峰脚本核图与验证后提交。
5. **压轴巨构**：分支 `Ziyi981107/emergence-megabuilding`（worktree basename：`emergence-megabuilding`），提交 `7cc13d3`（含压轴巨构初版，已提交），状态 CLEAN；
   待错峰用脚本从毕设 PPTX 原包抽原图换高清。

## 6. 新窗接手后的下一步执行清单

1. **错峰并发 <= 2、用脚本核图收尾 4 分支**：
   全队看图限 1 人轮流，先脚本核对分辨率/体积/EXIF（禁批传 MB 级原图，审美抽看至多 2 张长边 <= 1024px 缩略图）。复核已完工的 `minimal-portal-shell`；
   校验 `venus-rich-edition` 断点并补 ZHA CODE Alice C++/OpenGL 说明后提交；核图验证 `shot-bionic-robot` 断点后提交；
   用脚本从毕设 PPTX 原包抽原图给 `emergence-megabuilding` 换高清后提交；`main` 木构原生高清换图已完成。
2. **合龙进 main**：合入上述分支，首页切为极简黑白灰（保留 `rain.ts` 源码、角落四门矩阵彩蛋与新拍板序幕），一期展序切为 4 作巨构压轴（Venus → HEX-I-LIENCE → Shot → THE EMERGENCE），完整 6 作展序留作后续补全目标。
3. **独立跨端总审 GO**：另开独立审方对照桌面 + 手机实图/录帧、帧率与 `prefers-reduced-motion` 做跨端总审，拿到明确 GO 才进入下一步。
4. **业主验收后再议 push**：先交业主验收；未经业主明确指令，严禁 `git push` 或公网发布，且全程不删任何 worktree。

## 7. 其他未决事项与已知边界

- **2D 建筑图纸 → 网页 3D 重生（`.glb` 接入）**：选定建筑叙事代表作，结合 Blender AI 建模产出轻量化 `.glb` 模型，接入作品页预留的 3D 交互舞台槽位。
- **手机真机 HTTPS 陀螺仪手感复测**：合龙后请业主在手机端打开 GitHub Pages 公网 HTTPS 预览，实测开局序幕虚拟陀螺仪授权（`DeviceOrientationEvent.requestPermission`）与触控手感。
- **正式对外亮相前域名与托管演进**：待真实作品齐备准备随简历对外展示前，选购独立域名并按需切换 Cloudflare Pages + R2（承接 `.glb` 大文件、演示视频与未来作品内嵌情境 AI）。
- **推送与外链红线**：未经业主明确指令不执行 `git push` 或线上发布；任何新增页面链接或静态资源必须走 `src/i18n/routes.ts` 的 `localePath()` / `assetPath()`，严禁硬编码裸根路径 `/...`。
- **CI 校验要求**：`.github/workflows/deploy.yml` 已配置 `fetch-depth: 0`（拉取完整历史供门禁校验提交 SHA），并在构建前运行门禁与变异测试。
- **Flash 降级链额度备注**：Pi 周额度已耗尽（约 2 天多后重置），重置前 Flash 级任务暂走 `codebuddy` / `kimi-k3.2-flash` / `high`。
- **主控减负与换窗硬触发**：遇 API 重试即停新增看图；持续 2 分钟无进展且旧请求结束后单图试 1 次，仍失败转文字标未目检。主控本窗/compact 满 3 次、近 3 轮收/看图 >= 6 张或短问答首字等 >= 30 秒，任一触发即写本文件并提醒换新窗。
