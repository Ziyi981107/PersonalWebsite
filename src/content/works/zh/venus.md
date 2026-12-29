---
id: "w-computational-02"
slug: "venus"
locale: "zh"
number: "03"
discipline: "computational"
title: "维纳斯 Venus"
subtitle: "我给 C++ 程序加了一个按键。每按一次 +，就把一圈线留在空中。转到侧面，花纹长出了腰身。"
summary: "我用 C++ 把会动的等值线一层层叠成雕塑。送上打印台，我们却先收获了两团散开的细丝。"
year: "2024"
role: "Ziyi Jin (Albert) · 组长"
tags: ["C++", "OpenGL", "ZHA CODE Alice", "Grasshopper", "SDF", "G-code"]
plateType: "photo"
cover:
  src: "works/venus/studies.webp"
  alt: "黑底上并排摆着五件乳白色试模，开口和扭转各不相同。"
synthetic: false
stage:
  mode: "algorithm-lab"
  caption: "浏览器原理重演"
aiContext:
  enabled: false
  qa:
    - question: "中间的洞怎么突然合上了？"
      answer: "试试双环的第 37 层。离原点最近的控制点距离刚过 10。把阈值从 6 左右慢慢推到 12，几圈线围住的区域会盖过原点，中间的洞就合上了。"
      step: "field"
      link: "回到俯视，试着调大阈值"
    - question: "导出的六个数，能直接拿去打印吗？"
      answer: "还差几步。前三个数是起点坐标，后三个是终点坐标，里面没有喷头动作和挤出量。我先在 Grasshopper 里把这些点和线变成有厚度的面，再做切片、准备 G-code。"
      step: "row"
      link: "看一行坐标怎样写出来"
    - question: "一圈圈平面线，怎么就拧出了腰身？"
      answer: "我让中心每次转过一点角度，把旧轮廓留在原来的高度。俯视时，一瓣花只是在绕圈。转到侧面看，它走过的路就成了一条螺旋。"
      step: "stack"
      link: "对照原程序的两个视角"
    - question: "黏得没那么牢，为什么还选乳白色 PLA？"
      answer: "我们更在意某一层出错之后会怎样。这批试件里，乳白色 PLA 有时能让后面几层跨过局部缺口，继续往上长。对这件细长的雕塑来说，这比单独一圈是否漂亮更要紧。"
      step: "material"
      link: "看试印和选材记录"
---

<section>

## 200 行代码

**AA DRL Workshop II，2024** · 英国建筑联盟学院 · 200 Lines of Code

我担任**组长（Team Lead）**，在 ZHA CODE 的 **Alice** 框架里写了几乎全部的 C++ 算法。我让控制点动起来，计算距离场，分别在方格和三角网格上试过提取等值线，再用 OpenGL 实时画出来。

从 C++ 导出坐标后，我在 Grasshopper 里完成 SDF（有符号距离场）核心建模，负责切片与 G-code 准备，再到 Cura 里逐层核对走线。

**Zhiyi Li** 负责 3D 打印操作与现场监看，**Vaibhavi Patil** 负责用 KUKA 机械臂探索非平面打印。导师为 **Shajay Bhooshan** 和 **Henry Louth**。

</section>

<section>

## 腰身是怎么长出来的？

有一版，我让八个点顺着转，四个点反着转。一圈往外走，另一圈已经开始往里收。我在方格网上取了一万个点，逐个量出它到最近控制点的距离。

取多远的等值线，由一道正弦波来定。每按一次 `+`，控制点转过一点，新轮廓就比上一层高三个模型单位。连续几层都往里收，侧面就有了腰。再按 `w`，每段线各写成一行坐标。

到了 Grasshopper，我给每个点套上一个球形距离场，让相邻的场平滑融合，再提取等值面。线有了厚度，我们才有东西可印。

</section>
