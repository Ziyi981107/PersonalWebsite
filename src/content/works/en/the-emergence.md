---
id: "w-narrative-06"
slug: "the-emergence"
locale: "en"
number: "06"
discipline: "narrative"
title: "THE EMERGENCE"
subtitle: "How far should a city street follow you home?"
summary: "Two strangers pass in a corridor above the Thames. I designed the routes through this megabuilding and wrote C# checks to find out where a shortcut might cost someone their privacy."
year: "2025"
role: "Ziyi Jin (Albert) · Circulation & code"
tags: ["C#", "AIGC", "3D printing"]
plateType: "photo"
cover:
  src: "works/the-emergence/thames.webp"
  alt: "The proposed megabuilding on the left and the Shard on the right, seen across the Thames at sunset."
synthetic: false
stage:
  mode: "plate-compare"
  caption: "AA DRL Studio 2 · Phase I Book"
  compareLabels: ["Solid", "Voids"]
aiContext:
  enabled: false
  qa:
    - question: "Why not make every route as short as possible?"
      answer: "Picture the quickest way to the theatre running past your front door. We kept public destinations on loops and homes at the ends of branches. On F53 we also tested how much room to leave between blocks. A narrow gap can discourage through traffic. It can’t promise a quiet walk."
      step: "gaps"
      link: "Compare the four gap studies · F53"
    - question: "How can red mean opposite things on two maps?"
      answer: "F71 counts steps from one starting point. Red marks the hardest places to reach. F73 measures the strength of connections along each route. Its red lines are the best connected. A deeply tucked-away public entrance or a well-connected residential shortcut would send me back to the drawing."
      step: "audit"
      link: "Switch the C# maps · F71 / F73"
    - question: "What did the white model and AIGC each contribute?"
      answer: "Look at the bridges as they cross the stepped wall on F74. The white model sets out where the paths run. Light and planting in the AI study help us judge their apparent scale. Details shift between views, so I return to the model for geometry and to the network for reachability."
      step: "model"
      link: "Look across the bridges · F74"
---

<section>

## The part I built

At **AA DRL Studio 2**, the four of us divided the concept study into massing design, circulation, façade and structure. I led circulation and programming across the project, including the **C# route checks for accessibility and step depth**. I took primary responsibility for 3D printing and contributed to the modelling.

One test I kept coming back to was changing the starting point. If a public entrance still took a lot of steps to reach, I wanted to know what stood in the way.

</section>

<section>

## Project credits

**An Bao, Jiajia Deng, Ziyi Jin (Albert) and Ziqian Ni**

Architectural Association, London · Design Research Laboratory · Schumacher Studio

Studio Master **Patrik Schumacher** · Studio Tutors **José Pareja Gómez** and **Ashwin Shah**. Special thanks to **AKT II**.

The year refers to the **2025 Phase I Book**. F numbers locate plates in that book. Timecodes mark stills from our team's design film.

</section>
