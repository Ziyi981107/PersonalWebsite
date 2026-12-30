---
id: "w-hardware-05"
slug: "shot"
locale: "en"
number: "05"
discipline: "hardware"
title: "Shot"
subtitle: "A robot that walks as bent piano wire springs back"
summary: "We put a ruler next to Shot to measure how far it travelled. Four photos, ten seconds apart, showed the nose drifting towards the ruler. Could shifting a weight bring it back on course?"
year: "2024"
role: "Ziyi Jin (Albert) · Hardware and programming"
tags: ["Piano wire", "Arduino UNO R3", "Infrared", "Stepper motor"]
plateType: "photo"
cover:
  src: "works/shot/iv.webp"
  alt: "Shot IV in profile. Piano wire wraps around a clear frame, with a fixed weight at the front and a pivoting pendulum above the rack."
synthetic: false
stage:
  mode: "hardware-showcase"
  caption: "AA DRL Workshop I"
aiContext:
  enabled: false
  qa:
    - question: "Why did the floor make a difference?"
      answer: "We tried IA on different surfaces. When the wire sprang back, a moving part struck the chassis and jolted it forwards. As the mechanism reset, the body could slip back. How far it got in one cycle depended on when the base gripped and when it slid."
      step: "matrix"
      link: "Compare all six releases · p. 9"
    - question: "Does pressing Rotate turn Shot by 30°?"
      answer: "In rotateMotor(30), the 30° is a request to the stepper, relative to its current position. We have photos of the pendulum in two positions. We didn’t record how many times we pressed the button in between, how far the pendulum actually swung or how much Shot changed course."
      step: "remote"
      link: "Try the simulated remote · p. 21"
    - question: "Why does the pendulum stay still when I press Reverse?"
      answer: "I gave the buttons separate jobs. Reverse flips the sign of direction. Press it twice and you’re back where you started. Only Rotate sends a move to the motor. Someone still has to watch which way the robot drifts."
      step: "code"
      link: "Trace Reverse in the sketch · p. 21"
---

<section>

## If I could run the test again

IIIB was the one that veered towards the ruler. On IV, I could move the pendulum by remote control. The two sets of photos leave one question unanswered. Could shifting the weight bring Shot back on course?

I’d put the camera directly overhead and keep the ruler, the pendulum and the whole robot in frame. I’d log the time of each keypress, then replay the next few seconds to see whether the gap between the nose and the ruler grew or shrank.

</section>

<section>

## Who built what

**AA DRL Workshop I** · 2024 · Architectural Association, London

My teammates **An Bao**, **Aschawit Treehirunkul** and **Zhiyi Li** designed the main mechanical structure.

I handled all the hardware and programming, from the Arduino and electronic components to the breadboard circuits and control code.

Tutors · Apostolos Despotidis and Ogulcan Sulucay

</section>
