# PersonalWebsite — 动态状态与交接入口（HANDOFF）

> 本文件仅记录动态基线、高频命令、未决快照与活跃报告索引（硬限 ≤ 12,288 B，目标 4–6 KB，单行 ≤ 240 字）。
> 治理规则、业主拍板与沟通风格见 [AGENTS.md](AGENTS.md)，此处不重复粘贴。

## 1. 当前基线快照

- **窗口压缩计数**：0/3
- **Git 分支 / 基准提交**：`main` / `f6fcb9d`（PW-018 Venus 已合入，PW-019 木构作品在本地工作区，未提交、未发布）
- **公网预览地址**：GitHub Pages 免费 HTTPS（支持 `/PersonalWebsite` 子路径与根路径 `/` 双模式构建）
- **技术栈事实**：Astro 5 SSG + Tailwind CSS v4 + TypeScript（严格模式）+ 零依赖原生 Canvas/TS 交互
- **当前站点规模**：4 组 EN/ZH 对称作品（8 篇 Markdown），Venus 与 HEX-I-LIENCE 为真实作品，01 和 04 暂为样板，共 16 页，纯暗黑基线
- **封版序幕模块**：`src/components/Intro.astro`、`src/scripts/lake.ts`、`src/scripts/intro.ts`（已获业主认可，保持不动）
- **历史文档归档**：原 24 份旧非结构化 AI 文档与 10 张参考截图已 0 物理删除移入 `docs/archive/`（本地保留，已忽略不推公网）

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

# 本地预览（根路径 http://127.0.0.1:4321/）
npx astro preview --host 127.0.0.1 --port 4321
```

## 3. 活跃文档与报告索引

- 唯一治理与不可推导规则真源：[AGENTS.md](AGENTS.md)
- 项目对外说明：[README.md](README.md)
- AI 文档盘点、可执行门禁转化与消融实证报告：[docs/reports/AI_DOCS_AUDIT_AND_ABLATION.md](docs/reports/AI_DOCS_AUDIT_AND_ABLATION.md)
- 可执行门禁脚本与变异测试：`tools/check_repo_invariants.mjs`、`tools/check_repo_invariants.test.mjs`

## 4. PW-019 业主拍板与作品进度

- **完整六作**：《寄生》→《黑暗西游记》→ Venus → HEX-I-LIENCE → Shot → THE EMERGENCE（巨构压轴）。
- **一期四作**：Venus → HEX-I-LIENCE → Shot → THE EMERGENCE。以上为展序，非时间线。本轮替换 03 硬件设计，保留四谱系结构。
- **公开署名**：Ziyi Jin (Albert)。Venus（AA DRL Workshop II，2024）个人分工为 ① Team Lead ② 几乎全部 C++ 算法 ③ Grasshopper / SDF 核心建模 ④ 切片与 G-code 准备。
- **团队分工**：Zhiyi Li 负责 3D 打印操作与监看，Vaibhavi Patil 负责 KUKA 非平面打印探索。导师 Shajay Bhooshan、Henry Louth。代码建模用「我」，试印选材用「我们」。
- **呈现边界**：叠层实验室为原理重演，另列 2024 年录屏和实拍，KUKA 为并行试验。作品问答为静态精编。DigitalFuture 后续资料未找到，暂不展示。
- **HEX-I-LIENCE（木构）**：AA DRL Workshop III，2025。Ziyi Jin (Albert) 担任实体组负责人（Fabrication Lead），统筹方木切割、组装和现场调配，参与部分节点设计。Team 7 研究，与 Team 8 在 Bedford Square 联建。
- **实搭与研究分开**：实搭 IV 为 15 种构件、两组底架和三段顶盖，图示总高 1,586 毫米。六角榫为研究试件，退芯才可换向。V 为后续模拟，岩岸和林地仅为概念延展。
- **本轮交付**：双语 `hex-i-lience` 的 `hardware-showcase` 接入切口对读、退芯拆装、六步实拍和静态工坊问答。9 张 WebP 共 777,686 B。加工表中 600A 下缘有额外斜边槽，示意图不作加工依据。
- **Shot（仿生机器人）**：队友设计机械主体。Ziyi Jin (Albert) 负责全部硬件与编程工作，涵盖 Arduino、硬件元器件、面包板电路和控制代码。
- **THE EMERGENCE（毕设巨构）**：四人分管体块主设计、流通系统、立面系统和结构系统。Ziyi Jin (Albert) 负责流通系统和项目整体编程，是 3D 打印的主要负责人，并参与部分建模。

## 5. 本轮 6 项未决快照（压缩前同步，恢复即续接）

1. **PW-019 本地验收**：木构作品待独立验收，提交与对外发布均未执行。实拍与概念渲染分开核对。
2. **真实个人简介与后续作品**：Venus 与 HEX-I-LIENCE 已入双语页面，剩余两组样板待替换，私人素材仅按授权提炼。
3. **2D 建筑图纸 → 网页 3D 重生（`.glb` 接入）**：选定建筑叙事代表作，结合 Blender AI 建模产出轻量化 `.glb` 模型，接入作品页预留的 3D 交互舞台槽位。
4. **纯暗黑下的内容区轻度降噪与护眼精修**：在锁定纯暗黑基线（不重引 Light 模式）前提下，待真实作品上墙后微调阅读区护眼层次与代码雨存在感，防视效喧宾夺主。
5. **手机真机 HTTPS 陀螺仪手感复测**：待业主在手机端打开 GitHub Pages 公网 HTTPS 预览，实测开局序幕虚拟陀螺仪授权（`DeviceOrientationEvent.requestPermission`）与触控手感。
6. **正式对外亮相前域名与托管演进**：待真实作品齐备准备随简历对外展示前，选购独立域名并按需切换 Cloudflare Pages + R2（承接 `.glb` 大文件、演示视频与未来作品内嵌情境 AI）。

## 6. 已知边界与注意事项

- **推送红线**：本地提交完成后，未经业主明确指令不执行 `git push` 或线上发布。
- **子路径兼容**：任何新增页面链接或静态资源必须走 `src/i18n/routes.ts` 的 `localePath()` / `assetPath()`，
  严禁硬编码裸根路径 `/...`，否则 GitHub Pages 子路径部署将 404。
- **CI 校验要求**：`.github/workflows/deploy.yml` 已配置 `fetch-depth: 0`（拉取完整历史供门禁校验提交 SHA），并在构建前运行门禁与变异测试。
