---
id: "w-narrative-06"
slug: "the-emergence"
locale: "en"
number: "06"
discipline: "software"
title: "THE EMERGENCE"
subtitle: "How far should a city street follow you home?"
summary: "Four of us spent a year fitting a district into one building in London. I designed its circulation, wrote the code and led 3D printing. Follow the routes from the Thames to a front door."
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
  videoUrl: "works/the-emergence/emergence.mp4"
  compareLabels: ["Solid", "Voids"]
aiContext:
  enabled: false
  qa:
    - question: "Why not make every route as short as possible?"
      answer: "Picture the quickest way to the theatre running past your front door. We kept public destinations on loops and homes at the ends of branches. On F53 we also tested how much room to leave between blocks. A narrow gap can discourage through traffic. It can’t promise a quiet walk."
      step: "gaps"
      link: "Compare the four gap studies · F53"
    - question: "How did a building block become part of the network?"
      answer: "I started with each block’s centre and whether the space was public or private. The program used selected public points as hubs. It connected the hubs, added the smaller branches and adjusted the lines to fit the gaps. That last pass mattered. Two points can be close together with a whole room between them."
      step: "routes"
      link: "Step through the route studies · S42–46"
    - question: "Can two routes be compared in metres alone?"
      answer: "Our 89 m office walk took an estimated 64 seconds, almost exactly the same time as a 342 m mechanical segment. The mode of travel changes the comparison. The four examples come from a design exercise, so they cannot predict a real commute."
      step: "transfer"
      link: "Compare the four segments · F70"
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

## My part in the team

At **AA DRL Studio 2**, the four of us divided the work into massing design, circulation, façade and structure. I was responsible for **circulation and programming across the project**, including the C# checks for step depth and connectivity. I led 3D printing and contributed to parts of the modelling.

The most useful test for me was changing the starting point. A pocket of the network might stay hard to reach from several directions. Before I added another link, I needed to know whose door it led to.

</section>

<section>

## Project credits

**An Bao, Jiajia Deng, Ziyi Jin (Albert) and Ziqian Ni**

Architectural Association, London · Design Research Laboratory · Schumacher Studio

Studio Master **Patrik Schumacher** · Studio Tutors **José Pareja Gómez** and **Ashwin Shah**. Special thanks to **AKT II**.

**2025** dates the Phase I book. F numbers refer to its PDF pages. S numbers refer to the final presentation. The model studies, London composites and AIGC film are part of our team’s thesis.

</section>
