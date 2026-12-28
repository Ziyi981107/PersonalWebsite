---
id: "w-computational-02"
slug: "venus"
locale: "zh"
number: "02"
discipline: "computational"
title: "维纳斯 Venus"
subtitle: "我给程序加了一个按键。每按一次 +，就把眼前这圈线留在更高的地方。转到侧面，花纹长出了腰身。"
summary: "我用 C++ 把会动的等值线一层层叠成雕塑。送上打印台，我们却先收获了两团散开的细丝。"
year: "2024"
role: "Ziyi Jin (Albert) · 组长"
tags: ["C++", "Grasshopper", "SDF", "G-code"]
plateType: "photo"
cover:
  src: "works/venus/studies.webp"
  alt: "黑底上并排摆着五件乳白色试模，开口和扭转各不相同。"
synthetic: false
stage:
  mode: "algorithm-lab"
  caption: "原理重演"
aiContext:
  enabled: false
  qa:
    - question: "中间的洞怎么突然合上了？"
      answer: "蓝线上的每一点，到最近中心的距离都等于阈值。把阈值调大，或让中心靠拢，几圈线就会围成一片。等这片区域盖住中间的空隙，内圈也就消失了。"
      step: "field"
      link: "回到俯视，试着调大阈值"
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

我担任组长，写了几乎全部的 C++ 算法代码，从控制点运动、距离场计算到等值线提取。我还在 Grasshopper 里完成了 SDF 核心建模、切片和 G-code 准备。

**Zhiyi Li** 负责 3D 打印操作与现场监看，**Vaibhavi Patil** 负责用 KUKA 机械臂探索非平面打印。导师为 **Shajay Bhooshan** 和 **Henry Louth**。

</section>

<section>

## 按下 + 时，程序留下了什么？

我让控制点绕着中心走，用正弦波调节阈值。每个网格点都去找离自己最近的控制点，再沿网格边插值，连出距离相等的一圈线。下面节选了当时的 C++ 逻辑，变量名略有整理。

```cpp
ZiyiPt1[j].x = 50 + radial * direction[j].x;
ZiyiPt1[j].y = 50 + radial * direction[j].y;
AngleChange += 0.1f;
const double threshold = 8 + 4 * sin(AngleChange);
```

每按一次，程序就把本轮线段的两个端点抬高 `3 × zmove` 个模型坐标单位。按下 `w`，每条线段导出为一行 CSV，六个数正好记下起点和终点的三维坐标。汇报里我把这一步写成了 `exportPointsToCSV`。

有了坐标，我给每个点套上球形有符号距离场（SDF），让相邻的场平滑融合，再提取等值面。线条有了厚度，我才开始切片，在 Cura 里检查走线，和队友一起试印。

</section>
