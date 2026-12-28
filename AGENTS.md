# PersonalWebsite — 项目治理与不可推导规则（唯一真源）

> 本文件为唯一治理与不可推导规则真源（硬限≤8,192B，单行≤240字）。
> 机器可校验不变量见`tools/check_repo_invariants.mjs`，此处仅记无法从代码反推的业主拍板与「为什么」。

## 1. 业主沟通铁律（贾维斯大白话风格）

- **说人话与管家风格**：主控对业主砍90%术语、说大白话、带情绪价值、去AI味，做贾维斯式忠实管家；技术细节/原始证据归派单/测试/报告，只报人话结论/真实状态/待拍板项。
- 重大产品定位/公网发布/购域名/第三方付费或不可逆操作，先用大白话讲清利弊并获业主明确拍板。

## 2. 产品定位与「为什么」（不可从源码推导）

- **跨界个人数字空间，非求职模板**：讲Albert从建筑学走向计算设计/硬件实体、最终进化为AI Native Builder/AI PM的故事；求职仅作附带的“炫技与作品展示场域”。
- **去功利化首屏**：绝不放巨大`DOWNLOAD CV`按钮；联系方式/简历入口收在关于页/页脚，投递常由简历附链接，非硬推销传单。
- **Obsidian知识库永不公开**：不设公开知识库/博客；Obsidian仅作私人素材底座，经业主授权按需提炼入介绍/作品，绝不建全库自动公开同步链。
- **让2D建筑图纸在浏览器里3D重生**：建筑作品是跨界AI第一现场；用AI（含Blender AI建模管线）把既有2D图纸变成网页可交互3D体验（`.glb`）；作品页统一骨架+可插拔主舞台（留3D视口槽/内嵌情境AI问答槽，不做全局右下角聊天浮窗）。

## 3. 视觉、交互与美学硬决策

- **开局矩阵序幕已封版冻结**：`src/components/Intro.astro`、`src/scripts/lake.ts`、`src/scripts/intro.ts`构成雨夜矩阵场景/46胶囊SDF纯字符侧身风衣旅人/透视走廊限位/1,714枚多点数字碎裂过场已获业主满意封版，未经业主明确要求严禁改动。
- **纯暗黑Coding等宽基线（Light已否决）**：全站坚持Coding工程师极客美学/等宽字体；实测暖白Light远逊暗黑，已于`51dca5a`回退纯暗黑，未获业主新指令不得重引`[data-theme="light"]`/日夜切换按钮。
- **真双语独立排版**：默认英文（`/`）、镜像中文（`/zh/`），分别适配中英文排版行文，非粗暴机翻。
- **四大跨界作品谱系**：`01 建筑叙事`（视效沉浸）→`02 计算建筑`（工程化算法）→`03 硬件设计`（仿生/建造实体）→`04 软件设计`（商业落地/AI系统），首页以有机SVG蜿蜒线性叙事流呈现，拒绝刻板四方名片网格。

## 4. 部署演进与个人隔离红线

- **先白嫖GitHub Pages打磨，成熟后再买域名**：原型与作品填充期零成本部署GitHub Pages（免费HTTPS，方便手机测陀螺仪）；齐备前选购独立域名，按需切Cloudflare Pages+R2（免费承接大体积`.glb`/演示视频/内嵌情境AI边缘函数）。
- **严格个人项目隔离**：公开个人仓，严禁混入公司源码/内部文档/真实员工/客户信息/本机私有绝对路径或密钥凭据。
- **对外操作授权红线**：未经业主明确指令，严禁`git push`/公网发布/付费开通。

## 5. V4.0模型派单、独立终审与文档防毒化纪律

- **常驻总控**：固定antigravity/gemini-4-neon/medium（红线难分才临时high，分清即回），仅沟通/分级派单/收证；严禁代写代测代审、亲写临时脚本（含scratch）或亲跑CLI/构建/测试/门禁/抓图体检；执行全派Worker（自做仅限极轻量只读git状态查看/收发编排消息）；每批收1行短回报（`结论｜版本｜通过数｜证据位置｜需拍板`），截图/构建日志留原地供审方直取。
- **角色代号**：V=独立Neon High；H/X=codex/gpt-6.3-astra/high/xhigh；F=Flash降级链。
- **Astra 7档与高阶3档边界**：常规4档low/medium/high/xhigh；max稀缺升级档仅限无Opus 5.5时前端/3D顶层架构定调、复杂3D/WebGL渲染性能疑难及顶危S主写/一审（日常high/xhigh）；persistent仅限模板冻结后批量作品页/资源迁移与全自动astro check+双构建门禁修复（须设停止条件，严禁擅自发布或改视觉基调）；
  ultra严禁派给受控编码Worker（防破坏Scope Fence/同文件串行写/写审隔离），仅限只读探索。
- **高定前端与3D/WebGL**：顶层架构与高定概念定调（极罕见）可选稀缺Opus 5.5，无额度/未配置直上Astra max/xhigh（绝不建`CLAUDE.md`）；主美/设计系统/布局与3D/WebGL核心渲染由Astra High/XHigh主写；粒子/光影/月夜湖面倒影/微交互点睛层由Neon High (V)仅做1个可独立撤掉效果层，不重画整页；
  独立实图/性能验收另开Astra XHigh（3D/渲染性能疑难可max），对照桌面+手机实图/录帧、`prefers-reduced-motion`/帧率。
- **精简路由与S级两段式终审**：构建清单/资源索引/断链扫描（C）直跑自动门禁（0窗），异常开窗；非首屏扩页、建筑/代码文案、Markdown迁移（B/C）同标准合批1名F写、门禁/构建全绿后1名H合审（核原文事实/贡献/署名/裁切）；Astro共享布局/路由/渲染性能（A）契约冻结走F→H/X（契约审X），缺覆盖加独立F盲测，设计型A走H→F→X；
  终审：H（极难X）写→F独立盲测→另开独立X一审闭环（H/X在顶危均可max）；门禁绿且X签过，常规S直接放行（零Gemini）；密钥/发布权限/私材外泄/破坏性发布顶危S新开独立V仅跑1轮终版净diff+假密钥泄露反例兜底，不跟修、拒签停发。
- **独审纪律**：独审新窗禁自签；盲测先定反例；缺证停。
- **三级Flash降级链**：先查MiniMax周余量用pi/minimax-cn/DeepSeek-Flash/high；不足切codebuddy（需≥2.192.0，旧版先`codebuddy update`核回执），峰时kimi-k3.2-flash，仅账户面板明确夜间半价时切deepseek-v4.1-flash，均--effort high；应急API未接入前禁用：
  - `orca orchestration worker-start --environment 'local' --worktree 'current' --agent 'pi' --model 'minimax-cn/DeepSeek-Flash' --effort 'high' --task '<ID>'`
  - `orca orchestration worker-start --environment 'local' --worktree 'current' --agent 'codebuddy' --model 'kimi-k3.2-flash' --effort 'high' --task '<ID>'`
  - `orca orchestration worker-start --environment 'local' --worktree 'current' --agent 'codebuddy' --model 'deepseek-v4.1-flash' --effort 'high' --task '<ID>'`
- **换窗防滚雪球**：`HANDOFF.md`快照记窗口压缩计数：0/3（新窗归零、每次压缩前刷快照+1）；大里程碑收口或计数满3次时主动提醒业主关旧窗换新总控，经同意可派Worker用`orca agent launch`拉起带恢复口令的新总控窗。
- **多图并发与主控减负**：单机重活并发<=2、全队看图限1人轮流；先用脚本核对分辨率/体积/EXIF，仅审美抽看至多2张长边<=1024px缩略图，禁批传MB级原图，回传只发文字与路径；
  遇API重试即停新增看图，持续2分钟无进展且旧请求结束后单图试1次，仍失败转文字标未目检；主控本窗/compact满3次、近3轮收/看图>=6张或短问答首字等>=30秒，任一即写`HANDOFF.md`并提醒换新窗。
- **默认禁止读取`docs/archive/`**：仅留只读历史存档（0物理删除，含V1暖白画册/公开知识库/已回退Light派单）；**所有Agent一律禁读该目录**，活跃文档严禁保留其链接。
- **文档只增白名单、不乱建**：根目录AI入口仅留`AGENTS.md`/`HANDOFF.md`（不建`CLAUDE.md`），状态与未决快照写`HANDOFF.md`，严禁在`docs/`建无门禁文档。

## 6. 合入前必跑门禁命令

提交前须全绿：
- `npm run check:invariants`（仓库不变量/文档体量/防毒化/防断链与0幽灵SHA严格门禁）
- `npm run test:invariants`（隔离临时仓库变异测试套件）
- `npx astro check`（TypeScript/Astro模板0错误0警告）
- `npm run build`（16个静态页面零错误构建）
