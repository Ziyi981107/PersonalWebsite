# PersonalWebsite — 动态状态与交接入口（HANDOFF）

> 本文件仅记录动态基线、高频命令、未决快照与活跃报告索引（硬限 ≤ 12,288 B，目标 4–6 KB，单行 ≤ 240 字）。
> 治理规则、业主拍板与沟通风格见 [AGENTS.md](AGENTS.md)，此处不重复粘贴。

## 1. 当前基线快照

- **Git 分支 / 基准提交**：`main` / `51dca5a`（已回退 Light 模式，恢复纯暗黑 V2.1 封版序幕基线）
- **公网预览地址**：GitHub Pages 免费 HTTPS（支持 `/PersonalWebsite` 子路径与根路径 `/` 双模式构建）
- **技术栈事实**：Astro 5 SSG + Tailwind CSS v4 + TypeScript（严格模式）+ 零依赖原生 Canvas/TS 交互
- **当前站点规模**：4 组 EN/ZH 对称作品（8 篇合成样板 Markdown），静态构建产物 16 页，纯暗黑基线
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

## 4. 未决事项与下一步（恢复即续接）

1. **真实作品内容注入（等待业主回家提供素材）**：
   - 当前 `src/content/works/en/` 与 `src/content/works/zh/` 下的 4 组作品均为合成样板；
   - 待业主回家提供真实个人简介、四大跨界真实项目素材及授权从 Obsidian 提炼的文案后，逐篇替换为真实作品。
2. **2D 建筑图纸 → 网页 3D 重生实验**：
   - 选定 1 件建筑叙事代表作，结合 Blender AI 建模产出轻量化 `.glb` 模型，接入已预留的作品 3D 主舞台槽位。
3. **手机真机体验复核**：
   - 在 HTTPS 预览链接下由业主真机实测移动端虚拟陀螺仪（`DeviceOrientationEvent.requestPermission`）与触控手感。
4. **正式发布前域名与托管升级（待业主拍板）**：
   - 待真实作品齐备准备放进简历对外公开前，选购独立域名并按需切换 Cloudflare Pages + R2 托管。

## 5. 已知边界与注意事项

- **推送红线**：本地提交完成后，未经业主明确指令不执行 `git push` 或线上发布。
- **子路径兼容**：任何新增页面链接或静态资源必须走 `src/i18n/routes.ts` 的 `localePath()` / `assetPath()`，
  严禁硬编码裸根路径 `/...`，否则 GitHub Pages 子路径部署将 404。
- **CI 校验要求**：`.github/workflows/deploy.yml` 已配置 `fetch-depth: 0`（拉取完整历史供门禁校验提交 SHA），并在构建前运行门禁与变异测试。
