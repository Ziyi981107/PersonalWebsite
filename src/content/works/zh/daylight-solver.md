---
id: "w-computational-02"
slug: "daylight-solver"
locale: "zh"
number: "02"
discipline: "computational"
title: "采光求解器"
subtitle: "一个小而可审计的求解器，在平面里找光。"
summary: "一项参数化研究：把平面当作函数，对布局做采样、打分与松弛，约束来自采光、跨度与造价。"
year: "2023"
role: "计算设计师"
featured: true
tags: ["参数化", "优化", "采光", "求解器"]
plateType: "lineart"
synthetic: true
stage:
  mode: "algorithm-lab"
  caption: "算法图解 — 采样场 → 规则集 → 求解循环 → 输出"
  modelUrl: null
  demoUrl: null
  videoUrl: null
  compareLabels: null
steps:
  - key: "field"
    label: "输入场"
    note: "对场地做 8 × 8 采样：朝向、进深，以及两道永远不会动的邻墙。"
    point: [16, 32]
    cameraPreset: null
    at: null
  - key: "rules"
    label: "规则集"
    note: "五条约束全部写成不等式 —— 这样被淘汰的方案能说清自己违反了哪一条。"
    point: [45, 32]
    cameraPreset: null
    at: null
  - key: "solver"
    label: "求解循环"
    note: "用松弛循环而不是黑箱：120 次迭代，收敛过程留痕，没有隐藏目标函数。"
    point: [50, 74]
    cameraPreset: null
    at: null
  - key: "output"
    label: "输出"
    note: "得分最高的平面，连同它的分数，以及真正卡住它的那条规则。"
    point: [81, 32]
    cameraPreset: null
    at: null
aiContext:
  enabled: false
  promptHints: []
---

*合成样板 —— 为本原型而写。*

## 为什么需要求解器

这个平面小到可以手画 —— 而这恰恰是值得自动化的原因：在这个尺度上，人脑同时装得下的方案大概四个，而真正有意思的方案，通常是谁都没想到去试的那几个。求解器的工作不是聪明，是耐心，以及留档。

## 它怎么工作

场地是被采样的，不是被测绘的。规则写成不等式 —— 面积、跨度、采光系数、流线长度、造价 —— 于是任何被淘汰的方案都能指名道姓地说出淘汰它的那条规则。循环针对这些规则对布局做松弛，分数不再变化时停止。整条流水线里没有不透明的东西：迭代次数、分数、起限制作用的规则，最后都会落到图纸上。

## 它找到了什么

胜出的平面并不是开窗最多的那个。它是那个让一间深房间通过隔墙上的一道缝向一间浅房间借光的方案 —— 这一手在除了一条关键规则之外的所有规则上都得低分，而它之所以能留下来，只是因为循环被允许跑满 120 次迭代，而不是 12 次。

## 局限

采光是估算而非仿真：打分函数只是完整辐射度分析的替身，在角落里它是错的。这个工具的价值在于搜索，而不在于任何单个分数的真伪。
