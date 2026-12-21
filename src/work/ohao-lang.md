---
layout: layouts/project.njk
title: ohao-lang
description: A self-hosted native compute language for Windows x64. The compiler is written in ohao and emits machine code directly. The source is private.
meta: Version 0.399.0 · Windows x64 · CUDA PTX · Vulkan SPIR-V · private source
backHref: /#post-ohao-lang
backLabel: Current Work
cover: /assets/proof/ohao_lang_boulevard_night.webp
coverAlt: Boulevard at night, a red coupe from the rear three-quarter, OH-364 plate and tail lights reflected in wet asphalt, rendered in real time by ohao-lang
---

ohao-lang 0.399.0 is a self-hosted native compute language for Windows x64. The compiler, ohaoc, is written in ohao itself. It emits native Windows x64 machine code (PE), CUDA PTX, Vulkan SPIR-V, and freestanding Linux x64/ARM64 ELF64 binaries directly, without a C++ compiler, LLVM, an external assembler, or a linker.

**The language.** Lifetime inference (`E5120`), parallel `zip` loops, a GPU frame graph of up to five PTX kernels per scene, retained Vulkan ray-tracing scenes that move lamp shadows without rebuilding the BVH, and CUDA-to-OpenGL presentation.

**The demos.** Boulevard, Vibe City, Atrium, Afterglow, Breakwater, and Meridian are written directly in ohao.

## Boulevard

Boulevard (0.364) is a drivable 1.792 km night drive. Day and night switch. Street-lamp shadows move. There is traffic and pedestrians. The scene uses Vulkan and CUDA ray tracing. The cover is the night street. The next frame is the same wet road in daylight.

![Boulevard in daylight, the red coupe on a wet street](/assets/proof/ohao_lang_boulevard_day.webp)

## Vibe City

Vibe City (0.399) is the "ohao Human" editor running a local MetaHuman body with a fitted head, strand grooms, and simulated outfits. The renderer, pose playback, cloth solver, and editor are written in ohao. The MetaHuman assets are Epic's, not original assets. It traces 60,150 triangles and 40,423 strands, about 1.7 million segments, at 9.00 ms median and 9.61 ms p95 on an RTX 5070 Laptop GPU at 624x832.

## Atrium, Afterglow, Breakwater, Meridian

Atrium is a path-traced interior walkthrough. Afterglow is a 576-block city courier. Breakwater is a hydrofoil storm race. Meridian is a CUDA ray-traced game with a trainable pilot.

![Atrium, a CUDA path-traced living room](/assets/proof/ohao_lang_atrium.webp)

## Source

The source is private. ohao-lang is not open source.
