---
id: "w-computational-02"
slug: "venus"
locale: "en"
number: "03"
discipline: "computational"
title: "Venus"
subtitle: "Each time I pressed + in my C++ program, it saved a layer of contours. From above I saw a flower turning. From the side I could see the column narrowing at the waist."
summary: "I wrote a C++ program that stacked contours into a column. When we lifted two test cones off the printer, strands hung loose from both walls. What would the next layer rest on?"
year: "2024"
role: "Ziyi Jin (Albert) · Team Lead"
tags: ["C++", "OpenGL", "ZHA CODE Alice", "Grasshopper", "SDF", "G-code"]
plateType: "photo"
cover:
  src: "works/venus/studies.webp"
  alt: "Five milky white PLA prints stand against black, each with a different opening and twist."
synthetic: false
stage:
  mode: "algorithm-lab"
  caption: "Contour stacking demo"
aiContext:
  enabled: false
  qa:
    - question: "Why does the hole between the rings close?"
      answer: "Choose Twin rings and go to layer 37. The nearest control point is about 10.01 model units from the origin. Raise the threshold slowly from its default of 5.88 to 12. The inner loop shrinks until the threshold passes that distance and the opening closes."
      step: "field"
      link: "Adjust the threshold in 2D"
    - question: "Can I print directly from the downloaded coordinates?"
      answer: "There are a few steps left. The six numbers in each row give the two ends of a segment. They tell the printer nothing about nozzle travel or extrusion. I built a thin wall in Grasshopper, then sliced the model and prepared the G-code."
      step: "row"
      link: "Read a row of coordinates"
    - question: "How do flat layers make a spiral?"
      answer: "In the twin-ring study, I turned the control points a little with every layer and left the earlier outlines in place. Follow the tip of one petal up the stack. Its small shifts trace a spiral."
      step: "stack"
      link: "See two views from the recording"
    - question: "Why choose the PLA with weaker adhesion?"
      answer: "On a tall, narrow print, we worried that a single gap would carry on up the entire wall. In our tests the milky white PLA didn’t adhere as well, but sometimes the next few layers bridged the gap."
      step: "material"
      link: "See the milky white PLA tests"
---

<section>

## 200 Lines of Code

**AA DRL Workshop II, 2024** · Architectural Association, London

As **Team Lead** I wrote nearly all the C++ algorithms using **ZHA CODE’s Alice** framework. I tried both square and triangular grids, moving the control points and drawing the resulting contours live in OpenGL.

I built the core model in Grasshopper using signed distance fields (SDFs). I also sliced the model, prepared the G-code and checked the nozzle path layer by layer in Cura.

**Zhiyi Li** operated and monitored the 3D printers. In a parallel study, **Vaibhavi Patil** explored non-planar printing with a KUKA arm. Our tutors were **Shajay Bhooshan** and **Henry Louth**.

</section>

<section>

## Where to draw the line

In the twin-ring study, eight points turn clockwise and four turn anticlockwise. Their orbits expand and contract out of sync. One ring can still be growing as the other begins to shrink.

On a `100 × 100` grid, I measured the distance from each sample to its nearest control point. At a threshold of 6, I traced the line where that distance was 6. I let a sine wave vary the threshold. As successive contours drew in, a waist formed.

In the original program, each press of `+` saved a layer three model units above the last. Pressing `w` wrote out the line segments as coordinates. To give the lines thickness, I placed a spherical distance field around each point in Grasshopper, blended the fields and extracted an isosurface. That gave us a thin wall to test on the printer.

</section>
