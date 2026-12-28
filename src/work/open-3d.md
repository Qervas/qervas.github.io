---
layout: layouts/project.njk
title: Open 3D tools and datasets
description: Furniture with doors and drawers written as code, 200 household objects ready for physics, and broken robot files with their fixes. All free to use.
meta: Python · OpenUSD · MuJoCo · URDF · open source and open data
backHref: /#post-open-3d
backLabel: Current Work
cover: /assets/proof/open3d_pour_sim.webp
coverAlt: A simulated robot arm holding a teapot and pouring into a clear glass mug
links:
  - label: Articulate code
    href: https://github.com/OhaoTech/articulate
    external: true
  - label: Objects dataset
    href: https://huggingface.co/datasets/Qervas/niua-simready-openusd-v2
    external: true
  - label: Robot files dataset
    href: https://huggingface.co/datasets/Qervas/niua-physics-repair-v2
    external: true
---

A 3D object can look right and still fall apart in a physics simulator. These are the parts of my work on that problem that anyone can use. Everything here was tested in simulation, not on real hardware.

**Articulate.** Furniture with doors, drawers and lids, written as short Python programs. It saves URDF, MJCF, OpenUSD and glTF files, and tests them in physics on the CPU. The code is Apache-2.0.

**200 household objects.** Bowls, mugs, pots and other things from Google's open scans, saved as OpenUSD and MuJoCo files. Their collision shapes keep the hollow parts hollow, so a bowl can hold something.

![Household objects prepared for simulation](/assets/proof/open3d_objects.webp)

**Broken robot files, with their fixes.** 332 examples made from 16 open-source robot models, for training and testing AI that repairs files. Before I broke anything on purpose, 14 of the 16 original files already failed the checks.

![Six of the sixteen robot models in the dataset](/assets/proof/open3d_robots.webp)

The datasets still carry the name NIUA, a service of mine that is now closed.
