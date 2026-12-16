---
layout: layouts/project.njk
title: Real-time Material Aging & Weathering
description: An OpenGL compute-shader playground for rust, cracked paint, and a puddle that wets and dries. Coursework for TNM084.
meta: OpenGL · GLSL Compute Shaders · PBR · Procedural Noise
backHref: /#post-aging
backLabel: Earlier
cover: /assets/proof/tnm084-material-aging/rust_100.png
coverAlt: Fully oxidized metal sphere, final stage of the procedural rust progression
links:
  - label: Repo
    href: https://github.com/Qervas/aging_shader
    external: true
---

This is a compute-shader playground for procedural material decay on a PBR sphere. Noise drives a rust progression at 0, 25, 50, 75, and 100 percent, plus paint cracking and peel. A puddle and weather system wets and dries the ground in real time.

The OpenGL compute pipeline keeps a full BRDF response, so albedo and roughness shift together as the surface ages. It was coursework for Linköping's TNM084 Procedural Methods.
