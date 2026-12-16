---
layout: layouts/project.njk
title: MLS-MPM Physics Simulation
description: Fluid and structure sims on Taichi, including the Phase 9 3D Rising Flood.
meta: Taichi · MLS-MPM · APIC · SDF collision · SplashSurf · Cycles
backHref: /#post-mls
backLabel: Earlier
cover: /assets/proof/taichi_mlsmpm.jpg
coverAlt: 3D Rising Flood, MLS-MPM water around a house mesh
video: /assets/proof/taichi_mlsmpm.mp4
links:
  - label: Live demos
    href: https://qervas.github.io/taichi
    external: true
  - label: Code
    href: https://github.com/Qervas/taichi
    external: true
---

This is a series of fluid and structure sims on Taichi, using the MLS-MPM method from Hu et al. 2018. The clip above is Phase 9, 3D Rising Flood: a 128³ grid, up to 4 million water particles, a GLB building turned into SDF slip boundaries, two-phase injection, then PLY through SplashSurf into a Blender Cycles water surface.

The same line of work also has a 2D dam break, 3D bridge pillars, a water wheel, a city flood, and building fracture in Phase 8.
