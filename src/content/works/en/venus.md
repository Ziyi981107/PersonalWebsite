---
id: "w-computational-02"
slug: "venus"
locale: "en"
number: "02"
discipline: "computational"
title: "Venus"
subtitle: "I wrote a C++ tool that saves a contour every time I press +. Turn the stack on its side and a waist appears."
summary: "One keypress, one contour. I stacked moving lines into a twisting column. Two test pieces came off the printer trailing threads."
year: "2024"
role: "Ziyi Jin (Albert) · Team Lead"
tags: ["C++", "Grasshopper", "SDF", "G-code"]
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

I led the team and wrote nearly all the C++ code for the moving points, distance field and contours. I also built the core SDF model in Grasshopper and handled slicing and G-code preparation.

**Zhiyi Li** operated and monitored the 3D printers. **Vaibhavi Patil** explored non-planar printing with a KUKA arm. Our tutors were **Shajay Bhooshan** and **Henry Louth**.

</section>

<section>

## What the + key kept

In the workshop demo, a sine wave changed the threshold. I sampled the distance to the nearest centre and interpolated along grid edges to find the contour. This is a condensed excerpt from the C++ logic.

```cpp
ZiyiPt1[j].x = 50 + radial * direction[j].x;
ZiyiPt1[j].y = 50 + radial * direction[j].y;
AngleChange += 0.1f;
const double threshold = 8 + 4 * sin(AngleChange);
```

Each press raised both ends of every new segment by `3 × zmove` in model coordinates. Pressing `w` exported one CSV row per segment, with six numbers for its two endpoints. I called this step `exportPointsToCSV` in the presentation.

In Grasshopper I gave each point a spherical signed distance field (SDF), blended the fields and extracted a surface. At last the lines had thickness. I checked the sliced paths in Cura before we printed.

</section>
