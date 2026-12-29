---
id: "w-computational-02"
slug: "venus"
locale: "zh"
number: "03"
discipline: "computational"
title: "维纳斯 Venus"
subtitle: "我按一次 +，C++ 程序就存下一层等值线。俯视像一朵花在转，侧面才看得出腰身。"
summary: "我用 C++ 把旋转的等值线叠成雕塑。试印时，两个锥体的外壁都散成了丝。下一层还能接上吗？"
year: "2024"
role: "Ziyi Jin (Albert) · 组长"
tags: ["C++", "OpenGL", "ZHA CODE Alice", "Grasshopper", "SDF", "G-code"]
plateType: "photo"
cover:
  src: "works/venus/studies.webp"
  alt: "五件乳白色 PLA 试件并排摆在黑色背景前，开口大小和扭转幅度各不相同。"
synthetic: false
stage:
  mode: "algorithm-lab"
  caption: "浏览器演示"
aiContext:
  enabled: false
  qa:
    - question: "中间的孔怎么没了？"
      answer: "选双环，停在第 37 层。原点离最近的控制点约 10.01 个模型单位。把阈值从默认的 5.88 慢慢调到 12，内圈会越缩越小。阈值一超过这段距离，孔就合上了。"
      step: "field"
      link: "在俯视图里调阈值"
    - question: "能把坐标文件直接发给打印机吗？"
      answer: "还不行。一行六个数，只够定出一条线段的两个端点。喷头往哪儿走、挤出多少料，文件里都没写。我先在 Grasshopper 里做出有厚度的壁，再切片、准备 G-code。"
      step: "row"
      link: "核对一行坐标"
    - question: "每层都是平的，螺旋是怎么来的？"
      answer: "拿双环举例，我每加一层，就把控制点转过一个小角度，底下的轮廓留在原位。选一片花瓣，沿着一层层错开的瓣尖往上看，那条斜着绕上去的线就是螺旋。"
      step: "stack"
      link: "对照录屏里的俯视和斜视"
    - question: "乳白色 PLA 黏得不算牢，为什么还选它？"
      answer: "印这么细长的柱子，我们怕的是一层断了，往上层层都断。这批试件里，乳白色 PLA 的黏附力偏弱，后面几层有时却能跨过缺口，把外壁接回来。"
      step: "material"
      link: "看乳白色 PLA 试件"
---

<section>

## 200 行代码

**AA DRL Workshop II** · 2024 · 英国建筑联盟学院

在「200 Lines of Code」工作坊，我担任**组长（Team Lead）**，用 ZHA CODE 的 **Alice** 框架写了几乎全部的 C++ 算法。我分别在方格和三角网格上提取等值线，用 OpenGL 实时画出来。

我在 Grasshopper 里用 **SDF**（有符号距离场）完成核心建模，也负责切片和 G-code 准备。送去打印前，我在 Cura 里逐层核对喷头的走线。

**Zhiyi Li** 负责操作 3D 打印机，在现场监看打印过程。**Vaibhavi Patil** 用 KUKA 机械臂做非平面打印试验。指导老师是 **Shajay Bhooshan** 和 **Henry Louth**。

</section>

<section>

## 双环怎样叠出腰身

双环这一版，我让八个点顺时针转，另四个逆时针转。两圈收放的节奏不同，有时这圈还在往外走，那圈已经往回收了。

画哪一圈线，还得看阈值。我在方格网上取了 `100 × 100` 个点，逐个算出到最近控制点的距离。阈值取 6，就沿着距离等于 6 的地方画线。我让阈值随正弦波起伏。连续几层的轮廓都往里收，柱身就有了腰。

在原程序里，我按 `+` 存下一层，相邻两层差 3 个模型单位。按 `w` 导出的线段只有坐标，没有厚度。我在 Grasshopper 里给每个点加一个球形距离场，让相邻的场平滑融合，再提取等值面，这才做出了能印的薄壁。

</section>
