---
layout: layouts/project.njk
title: Path Tracing & Photon Mapping
description: Two global-illumination renderers I wrote from scratch for TNCG15, a CUDA path tracer and a photon mapper.
meta: C++ · CUDA · Monte Carlo · KD-Tree
backHref: /#post-path
backLabel: Earlier
cover: /assets/proof/tncg15-path-tracing/img-005.png
coverAlt: Path-traced render with diffuse, glossy and refractive interactions
links:
  - label: Repo
    href: https://github.com/Qervas/path_tracer
    external: true
  - label: Demo
    href: https://youtu.be/eOWYABBVrMc
    external: true
---

These are two global-illumination renderers I wrote from scratch for TNCG15. The Monte Carlo path tracer has a CUDA backend for per-pixel parallel ray generation and progressive accumulation, and it stays usable next to the CPU baseline.

The photon-mapping pass scatters photons from the lights, then estimates radiance with a KD-tree nearest-neighbour lookup, which is where the sharp caustics and the indirect light come from. The point of the project was to see where each technique wins.
