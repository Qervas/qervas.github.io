---
layout: layouts/project.njk
title: SPH Water Simulation
description: My bachelor thesis, a GPU SPH water solver with Marching Cubes and CUDA to OpenGL interop.
meta: C++ · CUDA · OpenGL · BSc thesis
backHref: /#post-sph
backLabel: Earlier
cover: /assets/proof/sph_water.jpg
coverAlt: SPH particle fluid simulation with velocity-coded color, confined in a tiled pool
links:
  - label: Repo
    href: https://github.com/Qervas/water_simulation
    external: true
  - label: Demo video
    href: https://youtu.be/V2EF1tZfBZM
    external: true
---

This is my bachelor thesis, and the foundation my later fluid work builds on. It is a GPU-accelerated Smoothed Particle Hydrodynamics solver with Marching Cubes surface extraction and CUDA to OpenGL interop for real-time visualization.

Neighbor search uses uniform-grid spatial hashing. The density kernel is a cubic spline, with gradient and Laplacian variants for pressure and viscosity, plus a surface-tension kernel.
