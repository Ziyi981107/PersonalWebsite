---
id: "w-computational-02"
slug: "venus"
locale: "zh"
number: "03"
discipline: "computational"
title: "维纳斯 Venus"
subtitle: "在我写的 C++ 程序里，每按一次 +，就留下一层等值线。从上面看，像一朵花在转。把视角放低，才看见柱身收了腰。"
summary: "我用 C++ 把一圈圈等值线叠成柱子。我们从打印机上取下两个试印的锥体，外壁却散成了一根根细丝。缺了这一截，下一层往哪儿落？"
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
      answer: "选「双环对转」，把层号拨到 37。原点到最近的控制点约有 10.01 个模型单位。把阈值从默认的 5.88 慢慢调到 12。内圈会越缩越小，等阈值超过这段距离，中心的孔就合上了。"
      step: "field"
      link: "在俯视图里调阈值"
    - question: "下载的坐标能直接拿去打印吗？"
      answer: "还差几步。文件里一行六个数，只记了线段两端的位置，没告诉喷头怎么走、挤多少料。我先在 Grasshopper 里把线做成薄壁，再切片、准备 G-code。"
      step: "row"
      link: "读一行坐标"
    - question: "每层都是平的，柱身怎么会拧起来？"
      answer: "在双环这一版里，我让控制点每层转一点，已经画好的轮廓留在原地。盯住一片花瓣，沿着一层层错开的瓣尖往上看，就能看见一条螺旋线。"
      step: "stack"
      link: "看同一段录屏的两个角度"
    - question: "乳白色 PLA 黏得不牢，为什么还选它？"
      answer: "柱子这么细长，我们最怕一层断了，往上层层都断。这批试件里，乳白色 PLA 的黏附力偏弱，后面几层有时却能跨过缺口，把外壁接回来。"
      step: "material"
      link: "看乳白色 PLA 试件"
---

<section>

## 200 行代码

**AA DRL Workshop II** · 2024 · 英国建筑联盟学院，伦敦

在「200 Lines of Code」工作坊里，我担任**组长（Team Lead）**，用 ZHA CODE 的 **Alice** 框架写了几乎全部的 C++ 算法。我试过方格和三角网格两种画法，让控制点动起来，用 OpenGL 实时画出等值线。

我在 Grasshopper 里用 **SDF**（有符号距离场）完成核心建模，也负责切片和准备 G-code。打印前，我在 Cura 里逐层核对喷头的走线。

**Zhiyi Li** 负责操作 3D 打印机，现场监看每次试印。**Vaibhavi Patil** 另用 KUKA 机械臂探索非平面打印。导师是 **Shajay Bhooshan** 和 **Henry Louth**。

</section>

<section>

## 一圈线该画在哪儿

双环这一版，八个点顺时针转，另四个逆时针转。两圈收放的节奏不同。这一圈还在往外走，那一圈已经往回收了。

我在方格网上取 `100 × 100` 个采样点。每个点都要算一遍，离它最近的控制点有多远？阈值取 6，就沿着距离等于 6 的地方画线。让阈值跟着正弦波起伏，连着几层往里收，柱子就有了腰。

在原程序里，按一次 `+` 存下一层，相邻两层差 3 个模型单位。按 `w` 导出的线段只有坐标。要让它有厚度，我在 Grasshopper 里给每个点加上球形距离场，把相邻的场平滑地融在一起，再提取等值面，做出可供试印的薄壁。

</section>
