---
layout: layouts/project.njk
title: NIUA
description: I built NIUA as a gate that checks AI-made robots, motion, and 3D scenes and returns a signed pass or fail receipt.
meta: Gate that proves AI-made robots, motion, and 3D scenes before they ship
backHref: /#post-niua
backLabel: Current Work
cover: /assets/proof/niua-hero.jpg
coverAlt: NIUA gate page, a Unitree G1 motion check with a pass receipt
links:
  - label: ohao.tech/niua
    href: https://ohao.tech/niua
    external: true
---

I built NIUA as an AI fullstack product. An agent, or a person, submits a file. NIUA checks it against a typed contract, replays it in physics on CPU, and returns a signed pass or fail receipt.

The live tracks are robot URDFs and MJCFs, Unitree G1 motion clips, and Gaussian splat scenes. The public playground shows one of those checks: a G1 motion, the contract it was scored against, and a receipt you can verify. It is simulation only. I have not tested it on hardware.

Agents connect over HTTP MCP. The same gate is the playground at ohao.tech.

![NIUA playground, a passed G1 motion with a signed receipt](/assets/proof/niua-playground.jpg)
