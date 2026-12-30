---
id: "w-narrative-06"
slug: "the-emergence"
locale: "zh"
number: "06"
discipline: "software"
title: "THE EMERGENCE"
subtitle: "散场的人和回家的人，在哪儿分路？"
summary: "我们四个人花了一年，给伦敦沃平设计了一座巨构。图里有条路长达 1,880 米，走完全程还在楼里。我负责流通系统和项目整体编程，也牵头做 3D 打印。"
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
      answer: "支路另一头要是接回环路，散场的观众就能从住户门前抄近道。我把剧场这样的公共场所串在环路上，让回家的人再拐进支路。只把家门口那段路画窄一点，很难挡住穿行的人。"
      step: "gaps"
      link: "对照四种留缝方案 · F53"
    - question: "为什么从体块的中心点开始画路？"
      answer: "我先要弄清哪些地方该相通。我给每个中心点标上公共或私密的属性，从公共点里选枢纽，连起干路，再分出支路。至于这条路到底从哪儿过，得回到模型里，沿体块间的空隙一段段调。"
      step: "routes"
      link: "逐帧看路网怎么连 · S42–46"
    - question: "89 米和 342 米，用时怎么只差一秒？"
      answer: "办公区那段 89 米靠步行，约 64 秒。342 米那段搭乘机械交通，约 65 秒。两段路的走法不同，花的时间反倒差不多。四段路的用时都是设计时的估算，不能当作实际通勤时间。"
      step: "transfer"
      link: "对照四段路的预计用时 · F70"
    - question: "看到红线，就要改路吗？"
      answer: "我会先看是哪张图。步深图上，如果换了几个起点，剧场入口还一直是红的，我就得查观众绕了哪段远路。看连通性图，我更在意家门口的红线。这里要是四通八达，过路的人很容易拐进来。"
      step: "audit"
      link: "切换步深图和连通性图 · F71 / F73"
    - question: "能从 AI 意向图上量出桥宽吗？"
      answer: "量不准。树和灯让桥有了参照物，可把两张图叠起来看，桥边的细部对不上。核对宽度和位置，我会打开数字模型。至于过了桥能去哪儿，还得查路网。"
      step: "model"
      link: "对照连桥白模与 AI 意向图 · F74"
---

<section>

## 近路通到谁家门口

在 **AA DRL Studio 2**，我们四个人分头做体块主设计、流通系统、立面系统和结构系统。我负责**流通系统和项目整体编程**，用 C# 计算步深和连通性。我也是 **3D 打印的主要负责人**，参与了部分建模。

有时我一条线都不改，只把起点换个地方，再算一遍。换了好几个起点，去同一处还是绕，我就想在那里添条近路。真要落笔前，还得翻回平面图，看这条路会从谁家门口经过。

</section>

<section>

## 小组与导师

**An Bao**、**Jiajia Deng**、**Ziyi Jin (Albert)**、**Ziqian Ni**

英国建筑联盟学院，伦敦 · 设计研究实验室（AA DRL）<br>
Schumacher Studio

工作室主持 **Patrik Schumacher**，指导教师 **José Pareja Gómez**、**Ashwin Shah**。特别感谢 **AKT II**。

模型研究、伦敦实景合成和 AIGC 影片都是我们四人的毕设成果。图号里的 F 指 **2025 年 Phase I 阶段册**的 PDF 页码，S 指最终答辩的幻灯片序号。

</section>
