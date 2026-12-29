---
id: "w-computational-02"
slug: "venus"
locale: "en"
number: "03"
discipline: "computational"
title: "Venus"
subtitle: "In my C++ tool, + saves one contour at a time. Turn the stack sideways and a waist appears."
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
  caption: "Browser reconstruction"
aiContext:
  enabled: false
  qa:
    - question: "Why does the hole in the middle disappear?"
      answer: "Look straight down at the twin rings on layer 37. Raise the threshold from about 6 to 12. At the origin, the nearest centre is just over 10 units away. Once the threshold passes that distance, the central opening closes."
      step: "field"
      link: "Try the threshold in plan"
    - question: "Could I send contours.txt to a printer?"
      answer: "The six numbers are the XYZ coordinates of two endpoints. The file has no nozzle moves or extrusion settings. I took the coordinates into Grasshopper, built the surface, then prepared the slices and G-code."
      step: "row"
      link: "Inspect one row"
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

As **Team Lead**, I wrote nearly all the C++ algorithms in **ZHA CODE’s Alice** framework. I moved the control points, sampled a distance field and drew the contours live in OpenGL. I tested both square and triangulated grids.

I built the core signed distance field (SDF) model in Grasshopper, prepared the slices and G-code, and checked the toolpaths in Cura.

**Zhiyi Li** operated and monitored the 3D printers. **Vaibhavi Patil** explored non-planar printing with a KUKA arm. Our tutors were **Shajay Bhooshan** and **Henry Louth**.

</section>

<section>

## Where the waist comes from

In one sketch I set eight points turning against four. Their orbits expand and contract out of sync. At each of 10,000 grid points I measured the distance to the closest moving point.

I let a sine wave set the distance to trace. Each press of `+` advanced the points and saved the new contour three model units above the last. Narrow sections gathered into a waist. Pressing `w` wrote one row per segment.

In Grasshopper I placed a spherical field around each point, blended the fields and extracted a surface. That gave the lines enough thickness for us to try a print.

</section>
