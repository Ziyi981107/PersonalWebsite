---
id: "w-narrative-06"
slug: "the-emergence"
locale: "zh"
number: "06"
discipline: "software"
title: "THE EMERGENCE"
subtitle: "街道伸进楼里，该离家门多远？"
summary: "用一年时间，四个人把一个城区装进一栋楼。我负责流通系统、项目整体编程，主抓 3D 打印。沿着泰晤士河畔的街巷走进去，哪条路该通到家门口？"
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
  videoUrl: "works/the-emergence/emergence.mp4"
  compareLabels: ["实体", "空隙"]
aiContext:
  enabled: false
  qa:
    - question: "为什么不把每条路都修到最短？"
      answer: "去剧场最近的路，恰好从你家门前经过。对看戏的人很方便，对你呢？我们把公共空间接在回环上，把住宅放在分支末端。F53 还比较了四种留缝方式。把缝收窄，可以减少穿行的诱因，没法保证一路清静。"
      step: "gaps"
      link: "回看四种缝宽 · F53"
    - question: "程序怎么把一个体块接进路网？"
      answer: "我先取每个体块的中心，标明它属于公共空间还是私密空间。程序从公共点里选出枢纽，连起主路，添上细支路，再把线挪到体块之间的缝里。最后这一步很重要。两个点挨得近，中间也可能隔着一整个房间。"
      step: "routes"
      link: "逐帧看路网推演 · S42–46"
    - question: "两条路，光比米数够吗？"
      answer: "办公区步行 89 米，估算用时 64 秒。换成机械交通，走 342 米也只多了一秒。怎么走，会改变我们对远近的判断。这四段是方案里的模拟样本，不能用来预测真实通勤。"
      step: "transfer"
      link: "对照四段行程 · F70"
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

这项 **AA DRL Studio 2** 毕设由四人合作，分别负责体块主设计、流通系统、立面系统和结构系统。我负责**流通系统和项目整体编程**，包括用 C# 检查步深与连通性。我也是 3D 打印的主要负责人，并参与了部分建模。

我常常换个地方重新出发。有些角落，换了好几个起点，走过去还是很绕。每次想补一条近路之前，我都得先弄清楚，路尽头是谁家的门。

</section>

<section>

## 团队与工作室

**An Bao、Jiajia Deng、Ziyi Jin (Albert)、Ziqian Ni**

伦敦建筑联盟学院 · AA DRL · Schumacher Studio

工作室主持 **Patrik Schumacher**，导师 **José Pareja Gómez**、**Ashwin Shah**。特别鸣谢 **AKT II**。

**2025 年**对应 Phase I 阶段册。F 指阶段册的 PDF 页码，S 指最终答辩的幻灯片序号。模型研究、伦敦实景合成和 AIGC 影片均为团队毕设成果。

</section>
