---
id: "w-hardware-05"
slug: "shot"
locale: "zh"
number: "03"
discipline: "hardware"
title: "Shot"
subtitle: "钢琴丝仿生移动机器人"
summary: "我们把直尺摆在机器旁，想看它能走多远。四张照片连起来，先看见的却是它走歪了。能借这点失衡拐弯吗？"
year: "2024"
role: "Ziyi Jin (Albert) · 硬件与控制代码"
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
    - question: "靠惯性往前撞，为什么还得挑地面？"
      answer: "钢琴丝一松，活动件撞上机架，机身就往前窜一下。可当机构复位时，它也可能滑回去。一来一回能留下多少位移，取决于钢丝什么时候抓地、什么时候打滑。早在 IA 换地面试跑时，我们就看到了这个线索。"
      step: "mechanisms"
      link: "对照 IA 和 IIIA · 原册第 9、14 页"
    - question: "按一下旋转，机器就拐了 30° 吗？"
      answer: "代码里的 rotateMotor(30) 给步进电机下了一条沿选定方向相对转动 30° 的名义指令。原册没给摆锤实转角的标定，也没测出机身转了几度。两张照片能看出摆锤换了位置，期间按了几次键没有记录。"
      step: "remote"
      link: "试试两键遥控 · 原册第 21 页"
    - question: "为什么按了换向还不动？它会自己纠偏吗？"
      answer: "换向只把程序里记着的方向符号翻转，按旋转才会用到这个符号。红外接收器只听遥控器发来的按键指令。控制器读不到机身朝向，跑偏要靠人眼发现，下一步也由人决定。这是手动开环控制。"
      step: "drift"
      link: "回看贴尺试跑 · 原册第 16 页"
---

<section>

## 还差哪一张照片？

直尺旁边跑偏的是 IIIB，听遥控器指挥挪动摆锤的是 IV。把两组照片放在一起，最想知道的反而是，换个摆位，能让机器重新沿着尺子走吗？

原册还回答不了。要是再做一次实验，我想把直尺、摆锤和机身一起留在俯拍镜头里，记下每次按键的时刻，再看轨迹怎么变。

</section>

<section>

## 四个人，一张实验台

**AA DRL Workshop I (2024)** · 伦敦建筑联盟学院

队友 **An Bao**、**Aschawit Treehirunkul** 和 **Zhiyi Li** 设计了机械主体。我是 **Ziyi Jin (Albert)**，负责全部硬件和控制代码，从 Arduino、各类硬件元器件到面包板电路，再到接收红外按键、驱动步进电机的程序。

指导老师 · Apostolos Despotidis、Ogulcan Sulucay

</section>
