---
id: "w-hardware-03"
slug: "compliant-gripper"
locale: "en"
number: "03"
discipline: "hardware"
title: "Compliant Gripper"
subtitle: "A gripper that yields instead of breaking — and a teardown that explains why."
summary: "A four-assembly robotic gripper built around a compliant ring, documented as an exploded drawing with timecoded assembly steps."
year: "2023"
role: "Hardware lead"
featured: true
tags: ["robotics", "mechatronics", "compliant mechanism", "CAD"]
plateType: "lineart"
synthetic: true
stage:
  mode: "hardware-showcase"
  caption: "TEARDOWN — 4 ASSEMBLIES"
  modelUrl: null
  demoUrl: null
  videoUrl: null
  compareLabels: null
steps:
  - key: "sensor"
    label: "Sensor head"
    note: "A single force sensor at the tip. Everything the controller knows about the object arrives through this one channel."
    point: [50, 22]
    cameraPreset: null
    at: 4
  - key: "actuator"
    label: "Actuator ring"
    note: "A compliant ring that deforms 4 mm before it transmits load, so the motor never meets the object directly."
    point: [50, 40]
    cameraPreset: null
    at: 12
  - key: "controller"
    label: "Controller board"
    note: "Current loop at 2 kHz, force threshold in firmware, and a fault line that opens the gripper rather than stalling it."
    point: [50, 60]
    cameraPreset: null
    at: 24
  - key: "chassis"
    label: "Chassis"
    note: "Machined aluminium, ±0.2 mm, four bolts. The only part that is allowed to be rigid."
    point: [50, 80]
    cameraPreset: null
    at: 36
aiContext:
  enabled: false
  promptHints: []
---

*Synthetic sample — written for this prototype.*

## The problem with a rigid gripper

A rigid gripper has two states: holding and not holding. Everything between those states is a shock — to the object, to the motor, and eventually to the gearbox. The compliant ring exists to make the in-between a design parameter rather than an accident.

## Reading the teardown

The drawing is an exploded view, not a photograph, because the point is the order of assembly. The sensor head sits at the top because it is the last thing installed and the first thing to be damaged. The chassis is at the bottom because everything else is defined against it.

## What the timecodes are for

Each step carries a timecode. When the demonstration footage is attached, selecting a step jumps the video to that moment and highlights the same assembly on the drawing. The two views are meant to be read together: the drawing tells you what it is, the footage tells you whether it works.

## What went wrong

The first ring was too stiff and the sensor saturated before the gripper closed. The second was too soft and the object drifted under load. The version drawn here is the third, and its compliance was chosen from the measurement of the second failure rather than from a datasheet.
