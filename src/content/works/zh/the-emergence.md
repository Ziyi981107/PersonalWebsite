---
id: "w-narrative-06"
slug: "the-emergence"
locale: "zh"
number: "04"
discipline: "narrative"
title: "THE EMERGENCE"
subtitle: "街道伸进楼里，该离家门多远？"
summary: "泰晤士河畔，两个人在空中走廊擦肩。我负责设计楼里的路，再用 C# 一遍遍换起点，看看哪条近路可能打扰了住户。"
year: "2025"
role: "Ziyi Jin (Albert) · 流通系统与编程"
tags: ["C#", "AIGC", "3D 打印"]
plateType: "photo"
cover:
  src: "works/the-emergence/thames.webp"
  alt: "夕阳下的泰晤士河，左侧是方案中的巨构，右侧是碎片大厦。"
synthetic: false
stage:
  mode: "plate-compare"
  caption: "AA DRL Studio 2 · Phase I 阶段册"
  compareLabels: ["实体", "空隙"]
aiContext:
  enabled: false
  qa:
    - question: "为什么不把每条路都修到最短？"
      answer: "去剧场最近的路，恰好从你家门前经过。对看戏的人很方便，对你呢？我们把公共空间接在回环上，把住宅放在分支末端。F53 还比较了四种留缝方式。把缝收窄，可以减少穿行的诱因，没法保证一路清静。"
      step: "gaps"
      link: "回看四种缝宽 · F53"
    - question: "两张图里的红色，为什么意思正好相反？"
      answer: "F71 从一个起点出发，算到各处要走几步。越红，越难到。F73 看每条路线和其他路连得有多紧。越红，连通越强。若公共入口总在深处，或住宅门前成了四通八达的近路，我就要回头检查设计。"
      step: "audit"
      link: "切换 C# 分析图 · F71 / F73"
    - question: "白模和 AIGC 各帮了什么忙？"
      answer: "盯住 F74 里斜穿过来的桥。白模先交代桥架在哪里、怎样跨过体块。给它添上灯和树，再看人走在这里会觉得桥有多宽。两张图的细部有出入，核对几何要回到模型，检查能否抵达要回到路网。"
      step: "model"
      link: "对读白模与意向图 · F74"
---

<section>

## 我负责楼里的路

这项 **AA DRL Studio 2** 毕设概念研究由四人合作，分别负责体块主设计、流通系统、立面系统和结构系统。我负责流通系统和项目整体编程，包括用 **C# 做可达性与步深路径审计**。我也是 3D 打印的主要负责人，并参与了部分建模。

我常常换个地方重新出发。要是换了几个起点，去公共入口还得绕好几步，我就想知道，究竟是什么挡在了路上。

</section>

<section>

## 团队与工作室

**An Bao、Jiajia Deng、Ziyi Jin (Albert)、Ziqian Ni**

伦敦建筑联盟学院 · AA DRL · Schumacher Studio

工作室主持 **Patrik Schumacher**，导师 **José Pareja Gómez**、**Ashwin Shah**。特别鸣谢 **AKT II**。

年份对应 **2025 年 Phase I 阶段册**。图号 F 指阶段册的文件页码，时间码标出团队设计影片中的取帧位置。

</section>
