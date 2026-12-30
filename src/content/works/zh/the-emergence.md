---
id: "w-narrative-06"
slug: "the-emergence"
locale: "zh"
number: "06"
discipline: "software"
title: "THE EMERGENCE"
subtitle: "散场的人和回家的人，在哪儿分路？"
summary: "在伦敦沃平的巨构方案里，有条路长达 1,880\u00a0米，走完全程还在楼里。我们四人合作完成这份毕业设计，我负责流通系统和项目整体编程，也牵头做了 3D 打印。"
year: "2025"
role: "Ziyi Jin (Albert) · 流通系统与项目编程"
tags: ["C#", "AIGC", "3D 打印"]
plateType: "photo"
cover:
  src: "works/the-emergence/thames.webp"
  alt: "隔着泰晤士河望向夕阳下的伦敦。合成图左侧是我们设计的巨构，右侧是碎片大厦。"
synthetic: false
stage:
  mode: "plate-compare"
  caption: "AA DRL Studio 2 · Phase I 阶段册"
  videoUrl: "works/the-emergence/emergence.mp4"
  compareLabels: ["体块", "间隙"]
aiContext:
  enabled: false
  qa:
    - question: "为什么把住宅留在支路尽头？"
      answer: "如果支路另一端接回环路，即使把路收窄，它仍可能成为穿越住宅区的捷径。我把剧场等公共场所串在环路上，让住宅支路只在一端接入，减少无关人流穿行的机会。"
      step: "gaps"
      link: "对照四种留缝方案 · F53"
    - question: "为什么从体块的中心点开始画路？"
      answer: "为了先弄清哪些地方该相通，我给每个中心点标上公共或私密的属性，从公共点里选出枢纽，连起干路，再分出支路。具体走向还得回到模型里，沿体块间的空隙逐段调整。"
      step: "routes"
      link: "逐帧看路网怎么连 · S42–46"
    - question: "89\u00a0米和 342\u00a0米，用时怎么只差一秒？"
      answer: "办公区步行 89\u00a0米，约需 64\u00a0秒。另一段采用机械交通，走完 342\u00a0米约需 65\u00a0秒，距离相差很大，用时却接近。四段路的用时都是设计估算，不能当作实际通勤时间。"
      step: "transfer"
      link: "对照四段路的预计用时 · F70"
    - question: "看到红线，就要改路吗？"
      answer: "得先分清是哪张图。步深图上，如果换了几个起点，剧场入口仍然标红，我就得查观众可能在哪里绕远。看连通性图时，我更在意住宅区边缘的红线，想知道哪条支路可能引来过路的人。"
      step: "audit"
      link: "切换步深图和连通性图 · F71 / F73"
    - question: "能从 AI 意向图上量出桥宽吗？"
      answer: "不能。树和灯能让人感受到桥的尺度，可两张图叠在一起，桥边的细部对不上。核对桥宽和位置要回到数字模型，判断过桥后能去哪儿，还得查路网。"
      step: "model"
      link: "对照连桥白模与 AI 意向图 · F74"
---

<section>

## 近路通到谁家门口

在 **AA DRL Studio 2**，我们四人分管体块主设计、流通系统、立面系统和结构系统。我负责**流通系统和项目整体编程**，用 C# 计算步深和连通性，也是 **3D 打印的主要负责人**，并参与了部分建模。

有时我一条线都不改，只换个起点再算一遍。如果从几个方向去同一处都得绕远，我会试着添一条近路。可翻回平面图才看得清，少绕的这一段，可能正好穿过原本清静的住宅支路。

</section>

<section>

## 小组与导师

**An Bao**、**Jiajia Deng**、**Ziyi Jin (Albert)**、**Ziqian Ni**

英国建筑联盟学院 · 伦敦 · 设计研究实验室（AA DRL）<br>
Schumacher Studio

工作室主持 **Patrik Schumacher**，指导教师 **José Pareja Gómez**、**Ashwin Shah**。特别感谢 **AKT II**。

模型研究、伦敦实景合成和 AIGC 影片都是我们四人的毕设成果。图号里的 F 指 **2025 年 Phase I 阶段册**的 PDF 页码，S 指最终答辩的幻灯片序号。

</section>
