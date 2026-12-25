---
id: "w-narrative-01"
slug: "vault-of-light"
locale: "en"
number: "01"
discipline: "narrative"
title: "Vault of Light"
subtitle: "A sectional drawing, re-grown as a space you can walk through."
summary: "Two-dimensional construction drawings rebuilt as a navigable 3D model — and an honest list of what the reconstruction had to invent."
year: "2024"
role: "Lead designer"
featured: true
tags: ["architectural drawing", "3D reconstruction", "daylight", "section"]
plateType: "lineart"
synthetic: true
stage:
  mode: "plate-compare"
  caption: "2D DRAFT ↔ AI 3D RECONSTRUCTION"
  modelUrl: null
  demoUrl: null
  videoUrl: null
  compareLabels: ["2D DRAFT", "AI 3D RECONSTRUCTION"]
steps: []
aiContext:
  enabled: false
  promptHints: []
---

*Synthetic sample — written for this prototype.*

## The question

A drawing set tells you what a building is supposed to be. It does not tell you what it feels like to stand under the vault at four in the afternoon, because the drawing has already decided that the light is not its problem. This work takes the opposite position: start from the section, and let the reconstruction be judged on whether the space survives the translation.

## What the plate shows

On the left, the drawing as issued: walls in poché, a stair core, six columns, a door swing, a dimension chain. On the right, the same building after reconstruction — extruded, rotated, and shaded only by the rules that could be read off the drawing itself. Drag the handle and the two states cross each other along a single line.

## What had to be invented

Reconstruction is never neutral. Three things were not in the drawing and had to be decided:

- **Wall height.** The section implies 3 600 mm, but only for the rooms it cuts through.
- **The skylight.** It appears as a dashed rectangle on the roof plan and nowhere else, so its depth is an assumption.
- **The stair.** Treads are drawn; the rise is not.

Each of these is listed on the sheet rather than hidden inside the model, because a reconstruction that cannot say where it guessed is just a render.

## Where it goes next

The 3D pane is reserved for a real `.glb` viewport: the same camera presets, the same scale, and the same figure numbering. When the model is loaded, the comparison becomes a three-way one — drawing, reconstruction, and the space itself.
