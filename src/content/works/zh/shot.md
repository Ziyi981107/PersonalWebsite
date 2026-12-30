---
id: "w-hardware-05"
slug: "shot"
locale: "zh"
number: "05"
discipline: "hardware"
title: "Shot"
subtitle: "靠钢琴丝回弹行走的仿生机器人"
summary: "我们在 Shot 旁边摆了把直尺，想量量它走了多远。每隔十秒拍一张，四张照片排开，机头离尺边越来越近。挪一挪配重，能让它走直吗？"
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
      answer: "试 IA 时我们换过地面。钢琴丝回弹，活动件撞上机架，机身跟着往前蹿。等机构复位，机身又可能往回滑。底座什么时候抓住地、什么时候打滑，决定了这一来一回还能往前挪多少。"
      step: "matrix"
      link: "对照六次弹射记录 · 第 9 页"
    - question: "按一次「旋转」，Shot 就拐 30° 吗？"
      answer: "30° 是我用 rotateMotor(30) 给步进电机下的指令，从当前位置算起。照片只留下了摆锤的两个位置。中间按过几次键、摆锤实际转了几度、机头偏了几度，我们都没有记录。"
      step: "remote"
      link: "试试模拟遥控器 · 第 21 页"
    - question: "按了「换向」，摆锤怎么还不动？"
      answer: "我把两个动作分开写了。按「换向」只把 direction 的正负号翻过来，连按两次就回到原来的方向。等你按「旋转」，程序才照这个方向给电机发指令。机头往哪儿偏，仍得靠人看。"
      step: "code"
      link: "看「换向」执行了哪一行 · 第 21 页"
---

<section>

## 如果能再跑一趟

直尺旁跑偏的是 IIIB，用遥控器挪动摆锤的是 IV。两组照片分别拍了我想看的两件事，偏偏没拍在一起。挪了配重，Shot 能不能走回直线？我还答不上来。

再试一次，我会把相机架在正上方，把直尺、摆锤和整个机身都拍进去。每按一次键就记下时间。回放时，专看按键后的那几秒，机头离尺边远了，还是更近了。

</section>

<section>

## 我们四人的分工

**AA DRL Workshop I** · 2024 · 英国建筑联盟学院，伦敦

队友 **An Bao**、**Aschawit Treehirunkul** 和 **Zhiyi Li** 设计了机械主体。

我负责全部硬件和编程，选配 Arduino 和电子元器件，在面包板上搭电路，写控制程序。

导师 · Apostolos Despotidis、Ogulcan Sulucay

</section>
