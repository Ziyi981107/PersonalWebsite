---
id: "w-hardware-05"
slug: "shot"
locale: "zh"
number: "05"
discipline: "hardware"
title: "Shot"
subtitle: "靠钢琴丝回弹行走的仿生机器人"
summary: "我们在 Shot 旁放了一把直尺，每隔十秒拍一张，原想量它走了多远。四张照片排开，机头却离尺边越来越近。调整配重，能让它走直吗？"
year: "2024"
role: "Ziyi Jin (Albert) · 硬件与编程"
tags: ["钢琴丝", "Arduino UNO R3", "红外遥控", "步进电机"]
plateType: "photo"
cover:
  src: "works/shot/iv.webp"
  alt: "Shot IV 侧面。钢琴丝围着透明机架，机头装有固定配重，齿条上方是能转动的摆锤。"
synthetic: false
stage:
  mode: "hardware-showcase"
  caption: "AA DRL Workshop I"
aiContext:
  enabled: false
  qa:
    - question: "换块地面，为什么就走得不一样了？"
      answer: "试跑 IA 时，钢琴丝回弹，活动件撞上机架，带着机身向前冲。等机构复位，机身又可能往回滑。换了地面，底座抓地和打滑的时机也会变，来回一次，净位移就不同。"
      step: "matrix"
      link: "对照六次弹射记录 · 第 9 页"
    - question: "按一次「旋转」，Shot 就拐 30° 吗？"
      answer: "30° 是我用 rotateMotor(30) 给步进电机下的相对旋转指令，从当前位置算起。照片只留下摆锤的两个位置，中间按过几次键、摆锤实际转了几度、机头偏了几度，都没有记录。"
      step: "remote"
      link: "试试模拟遥控器 · 第 21 页"
    - question: "按了「换向」，摆锤怎么还不动？"
      answer: "按「换向」只改变 direction 的正负号，连按两次就回到原来的方向。等到按下「旋转」，程序才按这个方向给电机发指令，机头往哪儿偏仍得靠人观察。"
      step: "code"
      link: "看「换向」执行了哪一行 · 第 21 页"
---

<section>

## 如果能再跑一趟

直尺旁跑偏的是 IIIB，用遥控器转动摆锤的是 IV。一组照片记录了偏移，另一组记录了配重的位置，两者却不在同一次试跑里。调整配重能否让 Shot 走回直线，我还无法从这些照片里找到答案。

再试一次，我会把相机架在正上方，让直尺、摆锤和整个机身同时入镜，记下每次按键的时间。这样回放时，就能逐次对照按键前后机头与尺边的距离。

</section>

<section>

## 我们四人的分工

**AA DRL Workshop I** · 2024 · 英国建筑联盟学院 · 伦敦

队友 **An Bao**、**Aschawit Treehirunkul** 和 **Zhiyi Li** 设计了机械主体。

我负责全部硬件和编程，选配 Arduino 和电子元器件，在面包板上搭电路，写控制程序。

导师 · Apostolos Despotidis、Ogulcan Sulucay

</section>
