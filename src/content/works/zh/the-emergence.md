---
id: "w-narrative-06"
slug: "the-emergence"
locale: "zh"
number: "06"
discipline: "software"
title: "THE EMERGENCE"
subtitle: "散场的人和回家的人，在哪儿分路？"
summary: "在伦敦沃平，我们四个人用一年时间设计了一座巨构。图上有条路长达 1,880 米，从头到尾都在楼里。我负责流通系统和项目整体编程，也牵头做 3D 打印。"
year: "2025"
role: "Ziyi Jin (Albert) · 流通系统与编程"
tags: ["C#", "AIGC", "3D 打印"]
plateType: "photo"
cover:
  src: "works/the-emergence/thames.webp"
  alt: "隔着泰晤士河望向夕阳下的伦敦，左侧是我们设计的巨构，右侧是碎片大厦。"
synthetic: false
stage:
  mode: "plate-compare"
  caption: "AA DRL Studio 2 · Phase I 阶段册"
  videoUrl: "works/the-emergence/emergence.mp4"
  compareLabels: ["看体块", "看间隙"]
aiContext:
  enabled: false
  qa:
    - question: "住宅支路为什么不贯通？"
      answer: "接回环路，看完戏的人就能从这里抄近道。观众少绕一个弯，住户门前却多了一条穿行的路。所以我把公共场所串在环路上，把住宅留在支路尽头。至于门前能有多安静，单靠把路收窄很难保证。"
      step: "gaps"
      link: "比较四种留缝方案 · F53"
    - question: "画路为什么先取体块中心？"
      answer: "中心点帮我确定哪些空间要相连。先给点标上公共或私密的属性，再从公共点中选出枢纽，接上干路和支路。路具体落在哪儿，要把线放回模型，贴着体块之间的空隙一段段调整。"
      step: "routes"
      link: "逐帧看路网怎么连 · S42–46"
    - question: "两段路怎么只差一秒？"
      answer: "办公区的 89 米，步行约 64 秒。342 米那段搭乘机械交通，约 65 秒。比较两条路线时，我会把每一段的走法和用时标在旁边。这四个样本都是设计时的估算，实际通勤要花多久，还得另算。"
      step: "transfer"
      link: "对照四段路的用时 · F70"
    - question: "哪种红线会让我回去改图？"
      answer: "看步深图，我会换几个起点。如果剧场入口始终是红的，我就得找找观众在哪儿绕了远。看连通性图，我反倒会留意住宅门口的红线。这里要是四通八达，很容易把过路的人引进来。"
      step: "audit"
      link: "切换步深图和连通性图 · F71 / F73"
    - question: "AI 图上能量桥宽吗？"
      answer: "量不准。树和灯能帮人估摸桥的宽窄，仔细对照，桥边的细部和白模却有出入。要量桥宽，我会打开数字模型。要查过桥能到哪儿，还得看路网。"
      step: "model"
      link: "对照连桥白模与意向图 · F74"
---

<section>

## 我负责的流通系统

在 **AA DRL Studio 2**，我们四人分别负责体块主设计、流通系统、立面系统和结构系统。我负责**流通系统和项目整体编程**，用 C# 计算步深和连通性。我也是 **3D 打印的主要负责人**，并参与了部分建模。

同一张路网，我常常只换个起点，再算一遍。有些角落，换了好几个起点，走过去还是绕。每次想在那里补一条近路，我都要翻回平面图，看看路尽头是谁的门。

</section>

<section>

## 毕设小组与导师

**An Bao**、**Jiajia Deng**、**Ziyi Jin (Albert)**、**Ziqian Ni**

伦敦建筑联盟学院 · 设计研究实验室（AA DRL）<br>
Schumacher Studio

工作室主持 **Patrik Schumacher**，指导教师 **José Pareja Gómez**、**Ashwin Shah**。特别感谢 **AKT II**。

模型研究、伦敦实景合成与 AIGC 影片均为四人小组的毕设成果。图号前的 F 指 **2025 年 Phase I 阶段册**的 PDF 页码，S 指最终答辩的幻灯片序号。

</section>
