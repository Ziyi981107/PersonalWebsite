---
id: "w-computational-02"
slug: "venus"
locale: "en"
number: "03"
discipline: "computational"
title: "Venus"
subtitle: "I wrote a C++ tool that saves a contour every time I press +. Turn the stack on its side and a waist appears."
summary: "One keypress, one contour. I stacked moving lines into a twisting column. Two test pieces came off the printer trailing threads."
year: "2024"
role: "Ziyi Jin (Albert) · Team Lead"
tags: ["C++", "OpenGL", "ZHA CODE Alice", "Grasshopper", "SDF", "G-code"]
plateType: "photo"
cover:
  src: "works/venus/studies.webp"
  alt: "Five milky white printed studies, with open mouths and twisting walls."
synthetic: false
stage:
  mode: "algorithm-lab"
  caption: "Interactive reconstruction"
aiContext:
  enabled: false
  qa:
    - question: "Why does the hole in the middle disappear?"
      answer: "The blue line traces a fixed distance from the nearest centre. As the centres move inwards or the threshold rises, the loops overlap. Once they cover the middle, the inner boundary vanishes."
      step: "field"
      link: "Try the 2D field"
    - question: "Where does the twist come from?"
      answer: "I rotated the centres a little between keypresses and kept the old contours at their original heights. A lobe that moves around the plan leaves a spiral when you read the layers from the side."
      step: "stack"
      link: "Compare the two views"
    - question: "Why choose a PLA that stuck less well?"
      answer: "We cared about what happened after a layer went wrong. In our trials the milky white PLA sometimes let the next layers carry on across a local defect. That made it worth keeping for this print."
      step: "material"
      link: "Inspect the material trials"
---

<section>

## 200 Lines of Code

**AA DRL Workshop II, 2024** · Architectural Association, London

As Team Lead, I wrote nearly all the C++ algorithms in **ZHA CODE’s Alice** framework (C++ / OpenGL, run from Visual Studio Code): moving the control points, computing the distance field on a grid, extracting contours on square and triangulated grids, and drawing them live through OpenGL.

The contour coordinates I exported from C++ fed my Grasshopper model, where I built the core signed distance field (SDF) geometry. I then handled slicing and G-code preparation, checking the toolpaths in Cura before we printed.

**Zhiyi Li** operated and monitored the 3D printers. **Vaibhavi Patil** explored non-planar printing with a KUKA arm. Our tutors were **Shajay Bhooshan** and **Henry Louth**.

</section>

<section>

## What the + key kept

I set the points turning and let a sine wave change the threshold. At each grid vertex I measured the distance to the nearest point. Where two vertices fell on opposite sides of the threshold, I interpolated along the edge to find the contour.

Each press of `+` raised both ends of every new segment by `3 × zmove` in model coordinates. Pressing `w` exported one comma-separated row per segment, with six numbers for its two endpoints.

In Grasshopper I gave each point a spherical signed distance field (SDF), blended the fields and extracted a surface. At last the lines had thickness. I checked the sliced paths in Cura before we printed.

</section>
