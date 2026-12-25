---
id: "w-computational-02"
slug: "daylight-solver"
locale: "en"
number: "02"
discipline: "computational"
title: "Daylight Solver"
subtitle: "A small, auditable solver that searches a plan for light."
summary: "A parametric study that treats the floor plan as a function — sampling, scoring and relaxing layouts against daylight, span and cost."
year: "2023"
role: "Computational designer"
featured: true
tags: ["parametric", "optimisation", "daylight", "solver"]
plateType: "lineart"
synthetic: true
stage:
  mode: "algorithm-lab"
  caption: "ALGORITHM LAB — FIELD → RULES → SOLVER → OUTPUT"
  modelUrl: null
  demoUrl: null
  videoUrl: null
  compareLabels: null
steps:
  - key: "field"
    label: "Input field"
    note: "Eight by eight samples of the site: orientation, depth, and the two neighbouring walls that will never move."
    point: [16, 32]
    cameraPreset: null
    at: null
  - key: "rules"
    label: "Rule set"
    note: "Five constraints, written as inequalities so that a failed layout can say which rule it broke."
    point: [45, 32]
    cameraPreset: null
    at: null
  - key: "solver"
    label: "Solver loop"
    note: "A relaxation loop rather than a black box: 120 iterations, convergence logged, no hidden objective."
    point: [50, 74]
    cameraPreset: null
    at: null
  - key: "output"
    label: "Output"
    note: "The best-scoring plan, returned with its score and the rule that limited it."
    point: [81, 32]
    cameraPreset: null
    at: null
aiContext:
  enabled: false
  promptHints: []
---

*Synthetic sample — written for this prototype.*

## Why a solver at all

The plan was small enough to draw by hand, which is exactly why it was worth automating: at that scale, a human can hold maybe four options in the head, and the interesting options are usually the ones nobody thought to try. The solver's job is not to be clever. It is to be patient, and to keep a record.

## How it works

The field is sampled, not surveyed. Rules are written as inequalities — area, span, daylight factor, circulation length, cost — so that any rejected layout can name the rule that rejected it. The loop relaxes the layout against those rules and stops when the score stops moving. Nothing in the pipeline is opaque: the iteration count, the score and the limiting rule all end up on the drawing.

## What it found

The winning plan was not the one with the most glazing. It was the one where a single deep room borrowed light from a shallow one through a slot in the partition — a move that scored badly on every rule except the one that mattered, and only because the loop was allowed to keep it for 120 iterations instead of 12.

## Limits

Daylight is estimated, not simulated: the scoring function is a stand-in for a proper radiance study, and it is wrong in the corners. The point of the tool is the search, not the truth of any single score.
