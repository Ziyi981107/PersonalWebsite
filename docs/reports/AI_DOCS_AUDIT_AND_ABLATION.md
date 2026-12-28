# PersonalWebsite — AI 文档盘点、可执行门禁转化与受控消融实证报告

> **基准分支 / 提交**：`main` / `51dca5a`
> **范围**：全仓非结构化 AI 文档治理（0 物理删除归档、可执行门禁 + 17 项隔离变异测试、双入口瘦身与同模型零污染消融盲测）。

---

## 1. 全仓非结构化 AI 文字盘点（改造前）

改造前全仓共有 **24 个非结构化 AI 文本文件**（合计 **241,226 B / 2,788 行 / 估算 74,843 Tokens**；
估算口径：`中文字符 × 1.1 + 非中文字符 / 4`），外加 **10 张历史参考图片**（763,686 B）。

| 分层分类 | 文件数 | 总字节 (B) | 总行数 | 估算 Tokens | 漂移与毒化审计结论 |
|---|---:|---:|---:|---:|---|
| 顶层入口（旧 `AGENTS.md` + `PROJECT_STATE.md`） | 2 | 13,579 | 99 | 4,137 | `PROJECT_STATE.md` 达 12,402 B（单行最长 445 字），超限且混杂大量已结项流水账；旧 `AGENTS.md` 缺业主核心拍板与沟通风格，含本机绝对路径 |
| 已回退的 Light 模式派单（`TASK_PW-010/011/012`） | 3 | 17,013 | 120 | 5,423 | **高危漂移毒药**：主线 `51dca5a` 已彻底回退 Light 模式，残留派单会误导新 Agent 复活 Light 主题 |
| 已废弃的 V1 暖白画册与公开知识库方案（`V1_ARCHITECTURE_SPEC`、`DESIGN_SYSTEM_V1`、`PROPOSAL_A/B`、`UNIFIED_PROPOSAL`、`PROBLEM_BRIEF`、`VISUAL_REFERENCES`） | 7 | 123,151 | 1,635 | 38,944 | **高危漂移毒药（占全仓 51%）**：仍写已废弃的暖白建筑图纸风、2D→3D 滑块及已否决的 `/notes/` 公开 Obsidian 知识库 |
| 已编码固化的 V2 规格、人物/粒子规范与历史交接（`V2_CODING_OVERHAUL_SPEC`、`PW-009_*`、`HANDOFF_PW-005`） | 4 | 50,412 | 676 | 15,349 | 已全部编码落地进 `src/scripts/lake.ts`、`hero.ts`、`rain.ts` 与 `Journey.astro`，无需继续占用常驻上下文 |
| 一次性已完成的历史派单（`TASK_PW-002/003/004/006/007/008/009`） | 8 | 37,071 | 258 | 10,990 | 一次性历史任务指令，且含重复规则粘贴与本机绝对路径 |
| **合计（改造前活跃 AI 文本）** | **24** | **241,226** | **2,788** | **74,843** | **> 94% 为历史过期/已落地/已回退内容** |

- **代码硬编码依赖核查**：全仓 `src/`、`package.json`、`astro.config.mjs`、`.github/` 对 `PROJECT_STATE.md` 存在 **0 处硬编码依赖**；
  已清理 `src/content.config.ts` 中 1 处指向已归档 `V1_ARCHITECTURE_SPEC.md` 的过期注释。
- **0 物理删除归档**：上述全部 24 份旧文本与 10 张参考图（共 34 个文件）已完整迁入本地只读归档目录 `docs/archive/`（通过 `.gitignore` 阻断推入公开仓库，避免历史私密绝对路径与大体积参考图泄漏）。

---

## 2. 转化为可执行代码门禁与隔离变异测试

所有机器可验证的工程规则已抽离进零依赖脚本 `tools/check_repo_invariants.mjs`（`npm run check:invariants`），并接入 `.github/workflows/deploy.yml`（配 `fetch-depth: 0`）：

| 门禁类别 | 具体机器校验规则 | 对应错误码示例 |
|---|---|---|
| 入口体量与单行红线 | `AGENTS.md <= 8,192 B`、`HANDOFF.md <= 12,288 B`、禁止新建 `CLAUDE.md`、任意单行 `<= 240` 字；`AGENTS.md` 必含禁读归档、门禁命令与贾维斯沟通铁律；CLI 入口采用 `fileURLToPath` 防止路径含空格静默跳过 | `ENTRY_BYTES_EXCEEDED`, `ENTRY_LINE_TOO_LONG`, `DISALLOWED_CLAUDE_MD`, `AGENTS_MISSING_*` |
| 活跃区防毒化与防侧漏 | 活跃 `.md` 严格白名单（仅 `AGENTS.md`、`HANDOFF.md`、`README.md` 与最多 2 份 `docs/reports/*.md`）；`src/content/works/` 严限 `en/<slug>.md` 与 `zh/<slug>.md` 两层；按 CommonMark 0–3 空格规则过滤围栏后拦截内联/引用式/HTML 归档反链与越界路径；0 断链、0 大小写/裸幽灵 SHA（缺 `.git` 时 `--strict` 报错）；作品对数/篇数指标同步；脱敏报错不回显密钥/本地绝对路径 | `UNWHITELISTED_ACTIVE_MD`, `UNWHITELISTED_WORK_FILE`, `ARCHIVE_LINK_FORBIDDEN`, `REPO_ROOT_ESCAPE_LINK`, `BROKEN_LINK`, `GHOST_SHA`, `GIT_DIR_MISSING`, `METRIC_DRIFT_WORKS`, `LOCAL_WIN_PATH`, `SECRET_TOKEN` |
| 工程与内容不变量 | `BaseLayout.astro` 锁定 `data-theme="dark"`、严禁带/无引号 Light 主题或 `theme.ts`；EN/ZH 作品 slug 与 frontmatter 字段及文件名严格对齐；严禁 HTML 或 JSX 表达式裸根路径；严禁 `eval` / `new Function` / `document.write` 与外部 CDN；序幕三文件完整存在；CI 去注释校验必含 `fetch-depth: 0`、门禁与变异测试 | `FORBIDDEN_LIGHT_THEME`, `BILINGUAL_WORK_MISMATCH`, `WORK_SLUG_MISMATCH`, `BARE_ROOT_PATH`, `JS_EVAL`, `CI_MISSING_FULL_HISTORY`, `CI_MISSING_MUTATION_TESTS` |

- **隔离变异测试**：`tools/check_repo_invariants.test.mjs`（`npm run test:invariants`）在系统临时目录中构造独立 Git 仓库并逐项注入 17 项隔离用例（1 正例 + 16 负例，含路径含空格 CLI 进程实测与敏感词脱敏断言），**17 / 17 全部通过**，零工作区污染。

---

## 3. 受控消融实证（同一轻量模型 · 零历史物理隔离）

- **实验条件**：统一使用 `minimax-cn/MiniMax-M4`（`--no-session --no-tools --no-extensions --thinking off --print`），运行在完全空置的临时目录中，物理阻断任何工作区隐式规则注入；5 组实验共用完全相同的 9 道盲测题（A 类可执行不变量 3 题、B 类动态代码事实 3 题、C 类不可推导业主拍板与「为什么」3 题，每题 0–2 分，满分 18 分）。

| 实验组 | 评测输入字节 (B) | 估算 Tokens | 相对全仓压降 | A 类 (/6) | B 类 (/6) | C 类 (/6) | 总分 (/18) | 毒化与漂移项 |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| **Arm 1：纯代码 + 门禁脚本（零 AI 文档）** | 24,972 | ~6,247 | -89.6% | **6.0** | 5.0 | **0.5** | 11.5 | 0 |
| **Arm 2：过期 / 已回退历史文档（毒药对照）** | 23,366 | ~7,308 | -90.3% | **1.0** | 4.0 | 1.5 | **6.5** | **1 处明确毒化**（A1 误判“当前主线应支持 Light 模式”）；另 B3 如实未说明当前 CI 部署，C2 仅答出旧 Cloudflare 首选路线而缺现阶段 GitHub Pages 策略 |
| **Arm 3：旧全量入口（旧 AGENTS + PROJECT_STATE + V2）** | 19,414 | ~6,082 | -92.0% | 2.5 | 2.5 | 2.5 | 7.5 | 0（但缺裸根路径规则、缺 4 项门禁、缺 B2 封版三文件与贾维斯沟通/跨家族终审规则） |
| **Arm 4：精炼内核（仅新 `AGENTS.md`）** | 5,684 | ~1,946 | -97.6% | 3.0 | 3.5 | **5.5** | 12.0 | 0 |
| **Arm 5：瘦身后新入口（`AGENTS.md` + `HANDOFF.md` 最终定稿）** | **9,261**（纯文件 9,222 B） | **~3,103** | **-96.2%** | **6.0** | **6.0** | **5.5** | **17.5** | **0 毒化** |

> 说明：Arm 5 评测输入字节 `9,261 B` = 现行 `AGENTS.md`（5,666 B）+ `HANDOFF.md`（3,556 B）合计 `9,222 B` + 评测分隔头 `39 B`；压缩率按纯文件口径 `9,222 / 241,226` 亦为 **-96.2%**。

### 实证结论
1. **可执行门禁彻底解放了文档**：Arm 1 在零文档下靠 `tools/check_repo_invariants.mjs` 与源码即拿下 A 类 **6.0 / 6**，证明工程细节应写进代码检查而不是堆进 Markdown。
2. **不可推导的业主拍板与「为什么」必须保留在 `AGENTS.md`**：Arm 1 在 C 类仅得 **0.5 / 6**，无法反推出不公开 Obsidian、去功利化首屏、先 GitHub 后买域名、贾维斯大白话沟通铁律与多模型终审边界；而仅 5.6 KB 的新 `AGENTS.md`（Arm 4）立刻将 C 类拉升至 **5.5 / 6**。
3. **历史过期文档确有实质毒化风险**：Arm 2 被已回退的 Light 派单直接毒化，在 A1 明确给出与主线 `51dca5a` 相反的错误结论，验证了 `docs/archive/` 隔离与禁链门禁的必要性。
4. **双入口新基线实现最优投入产出**：`AGENTS.md` + `HANDOFF.md` 仅占 **9,222 B（~3.1K Tokens，较旧全仓压降 96.2%）**，拿下 **17.5 / 18** 最高分且 **0 毒化**。
