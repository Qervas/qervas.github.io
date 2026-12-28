---
layout: layouts/project.njk
title: ohao-lang
description: A self-hosted native compute language for Windows x64. The compiler is written in ohao and emits machine code directly. The source is private.
meta: Windows x64 · CUDA PTX · Vulkan SPIR-V · private source
backHref: /#post-ohao-lang
backLabel: Current Work
cover: /assets/proof/ohao_lang_boulevard_night.webp
coverAlt: Boulevard at night, a red coupe from the rear three-quarter, OH-364 plate and tail lights reflected in wet asphalt, rendered in real time by ohao-lang
pills:
  - Self-hosted
  - x64 PE / PTX / SPIR-V
  - Private source
---

ohao-lang is a self-hosted native compute language for Windows x64, which I develop with AI coding agents. The compiler, ohaoc, is written in ohao itself. It emits native Windows x64 machine code (PE), CUDA PTX, Vulkan SPIR-V, and freestanding Linux x64/ARM64 ELF64 binaries directly, without a C++ compiler, LLVM, an external assembler, or a linker.

**The language.** Lifetime inference (`E5120`), parallel `zip` loops, a GPU frame graph of up to five PTX kernels per scene, retained Vulkan ray-tracing scenes that move lamp shadows without rebuilding the BVH, and CUDA-to-OpenGL presentation.

## Source

The source is private. ohao-lang is not open source.
