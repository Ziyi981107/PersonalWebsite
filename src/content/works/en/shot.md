---
id: "w-hardware-05"
slug: "shot"
locale: "en"
number: "05"
discipline: "hardware"
title: "Shot"
subtitle: "A piano-wire robot"
summary: "We set a ruler beside the robot to see how far it travelled. Four photos later, we were looking sideways. Could we use that drift to steer?"
year: "2024"
role: "Ziyi Jin (Albert) · Hardware & control code"
tags: ["Piano wire", "Arduino UNO R3", "Infrared", "Stepper motor"]
plateType: "photo"
cover:
  src: "works/shot/iv.webp"
  alt: "Shot IV in profile. Fine loops of piano wire arch over a transparent chassis, a pivoting weight and a fixed counterweight."
synthetic: false
stage:
  mode: "hardware-showcase"
  caption: "AA DRL Workshop I"
aiContext:
  enabled: false
  qa:
    - question: "If a jolt moves the body, why does the floor matter?"
      answer: "The wire springs back and a moving part strikes the chassis. The body can lurch forward, then slip back as the mechanism resets. How much of that movement survives a full cycle depends on when the feet grip and slide. Changing the surface in the IA tests gave us the first clue."
      step: "mechanisms"
      link: "Compare IA and IIIA · pp. 9, 14"
    - question: "Did Shot turn through 30°?"
      answer: "The Arduino call rotateMotor(30) asks the stepper for a relative move of 30° in the selected direction. The workshop record gives no calibrated pendulum angle or measured change in heading. The two photographs show distinct positions without a count of the commands between them."
      step: "remote"
      link: "Try the two keys · p. 21"
    - question: "Why does Reverse leave the weight still? Can the robot correct its own course?"
      answer: "Reverse flips a sign in memory. Rotate reads that sign and sends the move. The infrared receiver listens for button presses. The controller has no heading feedback, so a person has to spot the drift and decide what to try next. This was manual, open-loop control."
      step: "drift"
      link: "Look for the drift · p. 16"
---

<section>

## What did the ruler settle?

We could see IIIB veer off line. With IV we could move a weight on command. Could a person at the controls consistently bring the machine back alongside the ruler?

That question is still open. The photograph I’d want next would keep the ruler, the moving arm and the robot in one overhead view, with a record of each button press.

</section>

<section>

## Who built what

**AA DRL Workshop I (2024)** · Architectural Association, London

My teammates **An Bao**, **Aschawit Treehirunkul** and **Zhiyi Li** designed the main mechanical structure. I’m **Ziyi Jin (Albert)**. I handled all the hardware, including the Arduino, electronic components and breadboard circuits, and wrote all the control code.

Tutors · Apostolos Despotidis and Ogulcan Sulucay

</section>
