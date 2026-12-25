---
id: "w-hardware-03"
slug: "compliant-gripper"
locale: "zh"
number: "03"
discipline: "hardware"
title: "柔顺夹爪"
subtitle: "一个靠「让」而不是靠「硬」来夹持的夹爪 —— 以及解释它为什么这么做的拆解图。"
summary: "围绕柔顺环搭建的四组件机器人夹爪，以爆炸图加时间码装配步骤的方式记录。"
year: "2023"
role: "硬件负责人"
featured: true
tags: ["机器人", "机电", "柔顺机构", "CAD"]
plateType: "lineart"
synthetic: true
stage:
  mode: "hardware-showcase"
  caption: "结构拆解 — 4 个组件"
  modelUrl: null
  demoUrl: null
  videoUrl: null
  compareLabels: null
steps:
  - key: "sensor"
    label: "传感头"
    note: "指尖只有一只力传感器。控制器对物体的全部认知，都经由这一路信号进来。"
    point: [50, 22]
    cameraPreset: null
    at: 4
  - key: "actuator"
    label: "驱动环"
    note: "柔顺环在传力之前会先变形 4 mm，因此电机永远不会直接撞上物体。"
    point: [50, 40]
    cameraPreset: null
    at: 12
  - key: "controller"
    label: "控制板"
    note: "2 kHz 电流环，握力阈值写在固件里；故障线的作用是张开夹爪，而不是把它堵死。"
    point: [50, 60]
    cameraPreset: null
    at: 24
  - key: "chassis"
    label: "机架"
    note: "机加工铝件，公差 ±0.2 mm，四颗螺栓。唯一允许是刚性的零件。"
    point: [50, 80]
    cameraPreset: null
    at: 36
aiContext:
  enabled: false
  promptHints: []
---

*合成样板 —— 为本原型而写。*

## 刚性夹爪的问题

刚性夹爪只有两个状态：夹住和没夹住。两者之间的一切都是冲击 —— 冲击物体，冲击电机，最终冲击减速器。柔顺环的存在，是为了让「中间那段」成为一个设计参数，而不是一次意外。

## 怎么读这张拆解图

这是爆炸图而不是照片，因为重点在于装配顺序。传感头在最上面，因为它最后装、也最先坏。机架在最下面，因为其余一切都以它为基准。

## 时间码是干什么用的

每个步骤都带一个时间码。演示素材接入之后，选中某个步骤，视频会跳到对应时刻，同时在图纸上高亮同一个组件。这两个视图本来就该一起读：图纸告诉你它是什么，影像告诉你它到底能不能用。

## 走过哪些弯路

第一版环太硬，夹爪还没合拢传感器就饱和了。第二版太软，物体在负载下会漂。图纸上画的是第三版，它的柔度来自对第二次失败的测量，而不是来自数据手册。
