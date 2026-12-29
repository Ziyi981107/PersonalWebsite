# PersonalWebsite — 项目治理与不可推导规则（唯一真源）

> 本文件为唯一治理与不可推导规则真源（硬限≤8,192B，单行≤240字）。
> 机器可校验不变量见`tools/check_repo_invariants.mjs`，此处仅记无法从代码反推的业主拍板与「为什么」。

## 1. 业主沟通铁律（贾维斯大白话风格）

- **说人话与管家风格**：主控对业主砍90%术语、说大白话、带情绪价值、去AI味做贾维斯式管家；技术细节/原始证据归派单/测试/报告，只报人话结论/真实状态/待拍板项。
- 重大产品定位/公网发布/购域名/第三方付费或不可逆操作，先用大白话讲清利弊获业主明确拍板。

## 2. 产品定位与「为什么」（不可从源码推导）

- **跨界个人数字空间，非求职模板**：讲Albert从建筑学走向计算设计/硬件实体、最终进化为AI Native Builder/AI PM的故事；求职仅作附带的“炫技与作品展示场域”。
- **去功利化首屏**：绝不放巨大`DOWNLOAD CV`按钮；联系方式/简历收在关于页/页脚，投递常由简历附链接，非硬推销传单。
- **Obsidian知识库永不公开**：不设公开知识库/博客；Obsidian仅作私人素材底座，经业主授权按需提炼入介绍/作品，绝不建全库自动公开同步链。
- **让2D建筑图纸在浏览器里3D重生**：建筑作品是跨界AI第一现场；用AI（含Blender AI建模管线）把既有2D图纸变成网页可交互3D体验（`.glb`）；作品页统一骨架+可插拔主舞台（留3D视口槽/内嵌情境AI问答槽，不做全局右下角聊天浮窗）。

## 3. 视觉、交互与美学硬决策

- **业主拍板**：首页直入，序幕退居顶栏右角/Cmd+K四门彩蛋展厅，入门直达作品。`Intro.astro`、`lake.ts`、`intro.ts` 雨夜矩阵、46胶囊SDF纯字符侧身风衣旅人、12相步态、弹簧风衣、透视限位、触控倾斜、1,714枚多点数字碎裂仍封版，未经业主明示禁改。
- **纯暗黑·黑白灰**：Coding等宽、大留白，去环和拖尾，撤代码雨和五色点，完整保留`src/scripts/rain.ts`不加载。暖白实测不佳，`51dca5a` 已回退，未经业主明示禁引Light或日夜切换。
- **真双语独立排版**：默认英文（`/`），镜像中文（`/zh/`），中英文各自适配排版，非粗暴机翻。
- **四大跨界作品谱系**：`01 建筑叙事`（视效沉浸）→`02 计算设计`（工程化算法）→`03 硬件与实体`（仿生/建造实体）→`04 软件与AI`（商业落地/AI系统），首页按展序走有机SVG曲线，禁四格名片。

## 4. 部署演进与个人隔离红线

- **先白嫖GitHub Pages打磨，成熟后再买域名**：原型与作品填充期零成本部署GitHub Pages（免费HTTPS，方便手机测陀螺仪）；齐备前选购独立域名，按需切Cloudflare Pages+R2（免费承接大`.glb`/视频/内嵌AI边缘函数）。
- **严格个人项目隔离**：公开个人仓，严禁混入公司源码/内部文档/真实员工/客户信息/本机私有绝对路径或密钥凭据。
- **对外操作授权红线**：未经业主明确指令，严禁`git push`/公网发布/付费开通。

## 5. V4.0模型派单、独立终审与文档防毒化纪律

- **常驻总控**：固定antigravity/gemini-4-neon/medium（红线难分临时high分清即回），仅沟通/拆解任务/分级派单/收证；严禁代写代测代审、亲写临时脚本（含scratch）或亲跑CLI/构建/测试/门禁/抓图体检；执行全派Worker（自做仅限极轻量只读git状态查看/收发编排消息）；每批收1行短回报（`结论｜版本｜通过数｜证据位置｜需拍板`），截图/构建日志留原地供审方直取。
- **角色代号**：V=独立Neon High；H/X=codex/gpt-6.3-astra/high/xhigh；F=Flash降级链。
- **强度边界**：max/ultra默认关闭（仅业主批准，ultra禁受控编码限只读）；persistent限模板冻结后批量作品页/资源迁移与自动astro check+双构建门禁修复（须设停手条件，禁擅自发布或改视觉基调）。
- **封死同窗续派**：xhigh/max一窗一派禁send续派（解完单点必切新H窗最小交接附版本/反例/证据），同因跨窗修≥2轮未解停拆禁升档，禁借ultra/persistent绕行；medium/high可同窗续派吃缓存；纯格式/合规审用medium；xhigh限高危高难、S级冻结独立终审及业主明派。
- **高定前端与3D/WebGL**：顶层架构极罕用Opus 5.5（缺额默认H，X按高危高难或业主明派，禁自动升max，不建CLAUDE.md）；常规布局/样式及实图核对默认H，高难3D/WebGL核心渲染/复杂设计系统/疑难实图性能复核用X；V仅做1个可独立撤的光影/粒子/微交互点睛层，不重画整页；
  保留另窗独立实图/性能验收（对照桌面+手机实图/录帧、prefers-reduced-motion/帧率）。
- **精简路由与S级两段式终审**：构建清单/资源索引/断链扫描（C）直跑自动门禁（0窗），异常开窗；无害文案/单点小改门禁全绿可快审或直交免重型仪式；非首屏扩页/建筑代码文案/Markdown迁移（B/C）合批1名F写、门禁构建全绿后1名H合审（核事实/贡献/署名/裁切）；Astro共享布局/路由/渲染性能（A）契约冻结走F→H/X（契约审X），缺覆盖加独立F盲测，设计型A走H→F→X；
  终审：H（极难X）写→F独立盲测→另开独立X一审闭环；审稿仅打回≤5行非红线微小返修由H复核放行免新开XHigh窗；门禁绿且X签过常规S直接放行（零Gemini）；密钥/发布权限/私材外泄/破坏性发布顶危S新开独立V跑1轮终版净diff+假密钥泄露反例兜底，不跟修、拒签停发。
- **独审纪律**：独审新窗禁自签；盲测先定反例；缺证停。
- **三级Flash降级链**：先查MiniMax周余量用pi/minimax-cn/DeepSeek-Flash/high；不足切codebuddy（需≥2.192.0，旧版先`codebuddy update`核回执），峰时kimi-k3.2-flash，仅面板明示夜间半价切deepseek-v4.1-flash，均--effort high；已配获批按量API：
  - `orca orchestration worker-start --environment 'local' --worktree 'current' --agent 'pi' --model 'minimax-cn/DeepSeek-Flash' --effort 'high' --task '<ID>'`
  - `orca orchestration worker-start --environment 'local' --worktree 'current' --agent 'codebuddy' --model 'kimi-k3.2-flash' --effort 'high' --task '<ID>'`
  - `orca orchestration worker-start --environment 'local' --worktree 'current' --agent 'codebuddy' --model 'deepseek-v4.1-flash' --effort 'high' --task '<ID>'`
- **换窗防滚雪球**：`HANDOFF.md`快照记压缩计数：0/3（新窗归零、压缩前刷快照+1）；大里程碑收口或计数满3次主动提醒业主换总控，经同意可派Worker用`orca agent launch`拉起带恢复口令的新总控窗。
- **多图并发与主控减负**：单机重活并发<=2、全队看图限1人轮流；先用脚本核对分辨率/体积/EXIF，仅审美抽看至多2张长边<=1024px缩略图，禁批传MB级原图，回传只发文字与路径；
  遇API重试即停新增看图，2分钟无进展且旧请求结束后单图试1次，仍失败转文字标未目检；主控本窗/compact满3次、近3轮收/看图>=6张或短问答首字等>=30秒，任一即写`HANDOFF.md`并提醒换新窗。
- **默认禁止读取`docs/archive/`**：仅留只读历史存档（0物理删除，含V1暖白画册/公开知识库/已回退Light派单）；**所有Agent一律禁读该目录**，活跃文档禁留其链接。
- **文档只增白名单、不乱建**：根目录AI入口仅留`AGENTS.md`/`HANDOFF.md`（不建`CLAUDE.md`），状态与未决快照写`HANDOFF.md`，严禁在`docs/`建无门禁文档。

## 6. 合入前必跑门禁命令

提交前须全绿：
- `npm run check:invariants`（仓库不变量/体量/防毒化/防断链/0幽灵SHA严格门禁）
- `npm run test:invariants`（隔离临时仓库变异测试套件）
- `npx astro check`（TypeScript/Astro模板0错误0警告）
- `npm run build`（静态页面零错误构建）
