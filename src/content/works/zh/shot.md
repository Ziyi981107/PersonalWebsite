---
id: "w-hardware-05"
slug: "shot"
locale: "zh"
number: "05"
discipline: "hardware"
title: "Shot"
subtitle: "钢琴丝仿生机器人"
summary: "我们把直尺放在机身旁，想量它能走多远。四张照片一对齐，才看出机头在往尺边偏。把配重挪到另一边，能让 Shot 走直吗？"
year: "2024"
role: "Ziyi Jin (Albert) · 硬件与编程"
tags: ["钢琴丝", "Arduino UNO R3", "红外遥控", "步进电机"]
plateType: "photo"
cover:
  src: "works/shot/iv.webp"
  alt: "Shot IV 整机侧照，钢琴丝围住透明机架，前端是固定配重，机身上方装着可转动的摆锤。"
synthetic: false
stage:
  mode: "hardware-showcase"
  caption: "AA DRL Workshop I"
aiContext:
  enabled: false
  qa:
    - question: "换块地面，怎么就走得不一样了？"
      answer: "试 IA 时，我们换过地面。钢琴丝一弹，活动件撞上机架，机身就往前蹿一下。麻烦在后半程，机构复位时，机身还可能往回滑。底座什么时候抓得住地、什么时候打滑，决定了这一来一回到底能挪多远。"
      step: "matrix"
      link: "看六次弹射的数据 · 第 9 页"
    - question: "按「旋转」就能拐 30° 吗？"
      answer: "30° 是我在 rotateMotor(30) 里给步进电机设的转角，从当前位置算起。两张照片只能看出摆锤换了位置。中间按过几次键、摆锤实际转了几度、机头偏了几度，实验记录里都没写。"
      step: "remote"
      link: "试试遥控器上的两个键 · 第 21 页"
    - question: "按「换向」时摆锤怎么不动？"
      answer: "我把换向和转动分开写了。按「换向」，程序只把 direction 的正负号翻过来。连按两次就回到了原来的方向。等你按「旋转」，电机才按记下的方向转。至于什么时候该换向，还得人盯着机头看。"
      step: "code"
      link: "看「换向」执行了哪一行 · 第 21 页"
---

<section>

## 我还想再跑一趟

直尺旁跑偏的是 IIIB。到了 IV，我才用遥控器挪动了摆锤。光看这两组照片，我还不知道挪了配重能不能让 Shot 走回直线。

下次我会把相机架在正上方，让直尺、摆锤和整个机身都留在画面里。每按一次键就记下时间，回放时看看接下来几秒，机头离尺边是远了，还是更近了。

</section>

<section>

## 我们四个怎么分工

**AA DRL Workshop I (2024)** · 伦敦建筑联盟学院

机械主体由队友 **An Bao**、**Aschawit Treehirunkul** 和 **Zhiyi Li** 设计。

我（**Ziyi Jin (Albert)**）负责全部硬件和编程，包括 Arduino、电子元器件、面包板电路和控制代码。

指导老师 · Apostolos Despotidis、Ogulcan Sulucay

</section>
