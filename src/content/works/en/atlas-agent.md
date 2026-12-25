---
id: "w-software-04"
slug: "atlas-agent"
locale: "en"
number: "04"
discipline: "software"
title: "Atlas Agent"
subtitle: "A question-answering agent that shows its working."
summary: "A retrieval-and-tool agent for a private document set, designed so that every answer can be traced back to the passage it came from."
year: "2024"
role: "Systems engineer"
featured: true
tags: ["agents", "retrieval", "interface", "auditability"]
plateType: "lineart"
synthetic: true
stage:
  mode: "system-blueprint"
  caption: "SYSTEM BLUEPRINT — INGEST → RETRIEVAL → AGENT LOOP → INTERFACE"
  modelUrl: null
  demoUrl: null
  videoUrl: null
  compareLabels: null
steps:
  - key: "ingest"
    label: "Ingest"
    note: "Documents are chunked, embedded and indexed offline, so the answer path never waits on a pipeline."
    point: [14, 58]
    cameraPreset: null
    at: null
  - key: "retrieval"
    label: "Retrieval"
    note: "Hybrid search returns passages with citations attached. If nothing scores above the threshold, the agent says so."
    point: [44, 30]
    cameraPreset: null
    at: null
  - key: "agent"
    label: "Agent loop"
    note: "Plan, call a tool, verify the result against the retrieved passages, then either answer or stop."
    point: [44, 69]
    cameraPreset: null
    at: null
  - key: "interface"
    label: "Interface"
    note: "The answer arrives with its sources and an undo. A citation you cannot open is not a citation."
    point: [74, 69]
    cameraPreset: null
    at: null
aiContext:
  enabled: false
  promptHints: []
---

*Synthetic sample — written for this prototype. No real system, dataset or organisation is described.*

## The requirement

The brief was unglamorous: answer questions about a private document set, and never make up a citation. Everything else in the design follows from the second half of that sentence.

## Why the loop is drawn

Most agent diagrams show a single arrow from "model" to "answer". The blueprint here draws the loop because the loop is where the failures live: a tool call that returns nothing useful, a passage that does not actually support the claim, a plan that runs one step too long. Each of those is a branch with an explicit exit, not a retry that hopes for a different result.

## The interface is part of the system

The answer is rendered with its sources attached and an undo control, because the failure mode of a confident wrong answer is a human one. If a citation cannot be opened, the interface shows that instead of hiding it behind a number.

## What is deliberately missing

There is no autonomous background work, no memory that persists between sessions, and no writing back to the source documents. An agent that can edit what it reads is a different product, with a different threat model, and it should be designed as one.
