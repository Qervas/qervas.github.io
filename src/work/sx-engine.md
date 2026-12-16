---
layout: layouts/project.njk
title: "sx-engine, CUDA Path Tracer + Physics"
description: A CUDA path tracer with liquid presets and a Taichi cloth solver that sends meshes back to the renderer.
meta: CUDA · Taichi · C++ · OIDN · ~3K LOC
backHref: /#post-sx
backLabel: Earlier
cover: /assets/proof/sx_hero_glass.jpg
coverAlt: sx-engine hero render, ray-traced glass sphere over desert
links:
  - label: Repo
    href: https://github.com/Qervas/sx-engine
    external: true
---

sx-engine is a CUDA path tracer with a BVH, Schlick-Fresnel refraction, and optional Intel OIDN denoising. It has 16 parameterized liquid presets (ocean, honey, lava, milk, blood, crystal, and others), each with its own IOR and depth absorption.

Beside the tracer is a Taichi-GPU Position-Based Dynamics cloth solver, with stretch and bend constraints and material-specific stiffness. It exports per-frame OBJ meshes back to the CUDA renderer. 58 production stills shipped.

![sx-engine crystal aquarium liquid preset](/assets/proof/sx_aquarium_crystal.jpg)

![sx-engine silk cloth PBD simulation](/assets/proof/sx_cloth_silk.jpg)
