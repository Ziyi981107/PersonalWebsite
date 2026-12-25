---
id: "w-software-04"
slug: "atlas-agent"
locale: "zh"
number: "04"
discipline: "software"
title: "图册智能体"
subtitle: "一个会把推理过程摊开给你看的问答智能体。"
summary: "面向私有文档集的检索与工具调用智能体，设计目标是：每一个回答都能追溯到它所依据的那段原文。"
year: "2024"
role: "系统工程师"
featured: true
tags: ["智能体", "检索", "界面", "可审计"]
plateType: "lineart"
synthetic: true
stage:
  mode: "system-blueprint"
  caption: "系统蓝图 — 摄入 → 检索 → 智能体循环 → 界面"
  modelUrl: null
  demoUrl: null
  videoUrl: null
  compareLabels: null
steps:
  - key: "ingest"
    label: "摄入"
    note: "文档在离线阶段完成切分、向量化与建索引，因此回答链路永远不必等待流水线。"
    point: [14, 58]
    cameraPreset: null
    at: null
  - key: "retrieval"
    label: "检索"
    note: "混合检索返回带引用出处的段落；如果没有任何片段高于阈值，智能体会直接说明。"
    point: [44, 30]
    cameraPreset: null
    at: null
  - key: "agent"
    label: "智能体循环"
    note: "先计划，再调用工具，然后把结果与检索到的段落核对 —— 要么回答，要么停下。"
    point: [44, 69]
    cameraPreset: null
    at: null
  - key: "interface"
    label: "界面"
    note: "回答连同出处一起呈现，并带撤销。打不开的引用，不算引用。"
    point: [74, 69]
    cameraPreset: null
    at: null
aiContext:
  enabled: false
  promptHints: []
---

*合成样板 —— 为本原型而写。文中不涉及任何真实系统、数据集或机构。*

## 需求

任务书很不性感：回答关于某个私有文档集的问题，并且绝不编造引用。设计里其余的一切，都是从这句话的后半句推出来的。

## 为什么要把循环画出来

大多数智能体示意图只画一根箭头，从「模型」指向「答案」。这张蓝图把循环画出来，因为失败恰恰都发生在循环里：工具调用什么都没返回、检索到的段落其实支撑不了这个结论、计划多跑了一步。这几种情况各自是一个带明确出口的分支，而不是一次指望结果不同的重试。

## 界面是系统的一部分

回答会连同出处一起渲染，并提供撤销控件 —— 因为「自信地答错」这种失败模式，最终是人的失败。如果某条引用打不开，界面会如实显示，而不是把它藏在一个编号后面。

## 刻意没有做的部分

没有后台自主任务，没有跨会话记忆，也不回写源文档。一个能修改自己所读内容的智能体是另一个产品，有另一套威胁模型，那就该按那套来做设计。
