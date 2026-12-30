---
id: "w-narrative-06"
slug: "the-emergence"
locale: "en"
number: "06"
discipline: "software"
title: "THE EMERGENCE"
subtitle: "Where do theatregoers and residents part ways?"
summary: "Four of us spent a year designing a megastructure in Wapping, London. One route runs 1,880 m without leaving the building. I designed the circulation, wrote the project’s code and led the 3D printing."
year: "2025"
role: "Ziyi Jin (Albert) · Circulation and programming"
tags: ["C#", "AIGC", "3D printing"]
plateType: "photo"
cover:
  src: "works/the-emergence/thames.webp"
  alt: "A composite view across the Thames at sunset, with our proposed megastructure on the left and the Shard on the right."
synthetic: false
stage:
  mode: "plate-compare"
  caption: "AA DRL Studio 2 · Phase I Book"
  videoUrl: "works/the-emergence/emergence.mp4"
  compareLabels: ["Blocks", "Gaps"]
aiContext:
  enabled: false
  qa:
    - question: "Why put homes at the ends of branches?"
      answer: "If a branch rejoined the loop at the other end, the audience leaving the theatre could take a shortcut past someone’s front door. I connected public destinations on loops and gave residents a turn off the main route. Narrowing the path alone would do little to keep people from cutting through."
      step: "gaps"
      link: "Compare the four gap studies · F53"
    - question: "Why start with the centre of each block?"
      answer: "First I needed to know which spaces belonged together. I marked each centre as public or private, chose hubs from the public points, linked them and added branches. To find the actual route, I had to put those lines back into the model and adjust them to the gaps between blocks."
      step: "routes"
      link: "Step through the route studies · S42–46"
    - question: "Why do 89 m and 342 m take almost the same time?"
      answer: "The 89 m section through the offices is on foot. We allowed about 64 seconds for that walk and 65 seconds for the 342 m ride. All four times are design estimates. They can’t tell us how long someone’s commute would actually take."
      step: "transfer"
      link: "Compare four estimated times · F70"
    - question: "Does a red line mean the route needs work?"
      answer: "That depends on the map. On the step-depth map I’d look for a theatre entrance that stayed red from several starting points. Where would the audience have to go the long way round? On the connectivity map, red outside a front door would worry me. It could be a shortcut for passers-by."
      step: "audit"
      link: "Compare depth and connectivity · F71 / F73"
    - question: "Can you measure the width of a bridge in the AI image?"
      answer: "I wouldn’t trust the measurement. Trees and lights give the bridge a sense of scale, but details along the edge don’t match the white model. I check dimensions and position in the digital model. To see where I can go once I’ve crossed, I look at the route map."
      step: "model"
      link: "Compare the bridge model and AI image · F74"
---

<section>

## Whose door would the shortcut pass?

At **AA DRL Studio 2** the four of us divided the design work into massing, circulation, façade and structure. I was responsible for **circulation and programming across the project**. I wrote the C# calculations for step depth and connectivity, led the **3D printing** and contributed to parts of the modelling.

Sometimes I left every line alone, moved the starting point and ran the calculation again. If a place was still hard to reach from several directions, I was tempted to add a shortcut. Before I drew it, I went back to the plan to see whose front door it would pass.

</section>

<section>

## Team and tutors

**An Bao, Jiajia Deng, Ziyi Jin (Albert) and Ziqian Ni**

Architectural Association, London · Design Research Laboratory · Schumacher Studio

Studio Master **Patrik Schumacher** · Studio Tutors **José Pareja Gómez** and **Ashwin Shah**. Special thanks to **AKT II**.

The model studies, London composites and AI-generated film were part of our team’s thesis. F numbers refer to PDF pages in the **2025 Phase I book**. S numbers refer to slides in the final presentation.

</section>
