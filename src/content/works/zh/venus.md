---
id: "w-computational-02"
slug: "venus"
locale: "zh"
number: "03"
discipline: "computational"
title: "维纳斯 Venus"
subtitle: "按一次加号键叠一层等值线，柱身在旋转中渐渐收腰。"
summary: "我用 C++ 把一圈圈等值线叠成扭转的柱身。两个试印的锥体上，料丝一根根垂了下来。选材料时，我们格外留意外壁断开的地方，看后面几层能否跨过缺口。"
year: "2024"
role: "Ziyi Jin (Albert) · 组长"
tags: ["C++", "OpenGL", "ZHA CODE Alice", "Grasshopper", "SDF", "G-code"]
plateType: "photo"
cover:
  src: "works/venus/studies.webp"
  alt: "黑色背景前并排放着五件乳白色 PLA 试件，开口大小和扭转幅度各不相同。"
synthetic: false
stage:
  mode: "algorithm-lab"
  caption: "等值线叠层演示"
aiContext:
  enabled: false
  qa:
    - question: "双环中间的孔怎么合上了？"
      answer: "选「双环对转」的第 37 层，原点到最近控制点的距离约为 10.01 个模型单位。把阈值从默认的 5.88 慢慢调到 12，内圈会越缩越小，等阈值超过这段距离，中心的孔就合上了。"
      step: "field"
      link: "在俯视图里调阈值"
    - question: "下载的坐标能直接拿去打印吗？"
      answer: "还不能。文件里每行六个数，只记录线段两端的位置，没指定喷头的路径和挤出量。我先在 Grasshopper 里把线做成薄壁，再切片、准备 G-code。"
      step: "row"
      link: "读一行坐标"
    - question: "每层都是平的，柱身怎么会拧起来？"
      answer: "在双环这一版里，我让控制点每层转一点，已经画好的轮廓留在原地。盯住一片花瓣，沿着一层层错开的瓣尖往上看，就能看见一条螺旋线。"
      step: "stack"
      link: "看同一段录屏的两个角度"
    - question: "乳白色 PLA 黏得不牢，为什么还选它？"
      answer: "柱身细长，外壁一旦断开，我们担心后面几层会跟着悬空。这批试件里，乳白色 PLA 的层间黏附力偏弱，后面几层有时却能跨过缺口，把外壁重新连起来。"
      step: "material"
      link: "看乳白色 PLA 试件"
---

<section>

## 200 行代码

**AA DRL Workshop II** · 2024 · 英国建筑联盟学院 · 伦敦

在「200 Lines of Code」工作坊里，我担任**组长（Team Lead）**，用 ZHA CODE 的 **Alice** 框架写了几乎全部的 C++ 算法。我分别在方格和三角网格上移动控制点，用 OpenGL 实时画出等值线。

我在 Grasshopper 里用 **SDF**（有符号距离场）完成核心建模，也负责切片和准备 G-code，打印前再到 Cura 里逐层核对喷头的走线。

**Zhiyi Li** 负责操作 3D 打印机，现场监看每次试印。**Vaibhavi Patil** 另用 KUKA 机械臂探索非平面打印。导师是 **Shajay Bhooshan** 和 **Henry Louth**。

</section>

<section>

## 一圈线该画在哪儿

在双环这一版里，八个控制点顺时针旋转，另四个逆时针旋转。两圈收放的节奏错开，一圈还在外扩，另一圈已经回缩。

我在方格网上取 `100 × 100` 个采样点，逐点计算到最近控制点的距离。阈值取 6，程序就沿着距离等于 6 的位置连线。让阈值跟着正弦波起伏，轮廓连续几层向内收，柱身就有了腰。

在原程序里，按一次 `+` 存下一层，相邻两层差 3 个模型单位。按 `w` 导出的只有线段端点的坐标。为了给轮廓加上厚度，我在 Grasshopper 里给每个点加上球形距离场，让相邻的场平滑过渡，再提取等值面，做出可供试印的薄壁。

</section>
