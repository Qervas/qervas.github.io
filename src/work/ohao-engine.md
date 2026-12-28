---
layout: layouts/project.njk
title: Ohao Engine
description: A game engine built for AI agents, with a Vulkan renderer and a path tracer that checks it.
meta: A C++20 / Vulkan game engine that AI agents can drive, with a real-time renderer checked against its own path tracer.
backHref: /#post-ohao
backLabel: Current Work
cover: /assets/proof/ohao_cinematic_call.webp
coverAlt: A video call in the kitchen, with in-game dialogue and call controls
links:
  - label: Showcase
    href: https://qervas.github.io/ohao_engine_showcase/
    external: true
  - label: Drawing Light, the book
    href: https://qervas.github.io/ohao_engine_showcase/book/
    external: true
---

I am building a customized game engine in C++20 and Vulkan. Most engines are built around a person sitting in an editor, and agents get access later through plugins. Ohao starts from the agent side.

**Made for agents.** Every authoring operation goes through one typed interface with undo. Scenes are canonical JSON files with a published schema. Worlds step deterministically, so an agent can load a level, edit it, play it, capture what it sees and replay the session bit for bit, from a command line tool or over a live session.

**One material, two renderers.** OpenPBR Surface runs in both the hybrid real-time frame and the path tracer. The path tracer is held to closed-form results, and the real-time frame is held to the path tracer, within half a stop at fixed views.

**Games as modules.** A game is a library built against the engine's SDK, loaded at start and reloaded live with its state carried across. The first game is a first-person combat slice with enemies that see, chase and shoot, and a round that restarts to its first frame bit for bit.

**The shooter.** That slice has grown into a first-person shooter. It has a story campaign, whose scenes and missions are plain JSON files, and 5v5 team matches against bots, with loadouts and a gunsmith where every attachment gives something up for what it adds. There is no network play yet.

## Cinematic frames

The cover is a frame from the first-person game built on Ohao: a video call in the kitchen during the opening cinematic. The second frame is a stew pot on the stove, with a hand stirring. A later frame is a first-person view across a ruined city battlefield, with the weapon low in the frame. A six-panel sheet shows interior scenes from the same game: living rooms, a dresser, a kitchen counter, a dining table, and a bookshelf.

![A stew pot on the stove with a hand stirring](/assets/proof/ohao_cinematic_stew.webp)

![First-person view across a ruined city, with the weapon low in the frame](/assets/proof/ohao_cinematic_battlefield.webp)

![Interior scenes: living rooms, a dresser, a kitchen counter, a dining table, and a bookshelf](/assets/proof/ohao_interior_sheet.webp)

## Forest, weapons, cloth

Sunrise fog through the trunks, ferns held in shallow focus, and a stand of trees with the near foliage soft. Four weapon models under dark studio light. A skirt cloth contact sheet, fold interpolation before and after.

![Volumetric sunrise fog through a forest of tall trunks and ferns](/assets/proof/ohao_forest_sunrise.webp)

![Fern fronds in shallow depth of field against a misty forest](/assets/proof/ohao_ferns_dof.webp)

![Sunlit forest trunks with shallow depth of field in the foreground foliage](/assets/proof/ohao_forest_trunks.webp)

![Four weapon models in dark studio lighting, showing metal, wood, and polymer materials](/assets/proof/ohao_weapons_pbr.webp)

![Skirt cloth simulation contact sheet, fold interpolation before and after](/assets/proof/ohao_skirt_cloth.webp)

## After Rain

A delivery truck has pulled up under the lanterns of Moonlight Arcade, across from a late-night food stall. The street and both close-ups are rendered by Ohao's real-time path tracer with DLSS Ray Reconstruction. On the showcase you can drag across the wet road to compare it with the hybrid frame at the same instant.

![A rainy night street under the lanterns of Moonlight Arcade](/assets/proof/ohao_after_rain.webp)

![Night delivery, blue light from the vending machines spills across the cab](/assets/proof/ohao_after_rain_cab.webp)

![Midnight oden, a row of lanterns warms the counter](/assets/proof/ohao_after_rain_food.webp)

## First light

The forest floor in the real-time renderer, with the light catching the tips of the ferns first and each row of trees fading deeper into the mist. The showcase has a camera drift through it and a motion blur comparison.

![Ferns in low morning light under a canopy of trees](/assets/proof/ohao_forest_morning.webp)

## Held to a reference

The same glass in the same material model, rendered two ways. First the frame a game draws at interactive rates, where each fragment traces its way through the solid with ray queries. Then the path tracer at 256 samples per pixel with no denoiser, which is the reference the real-time image is judged against.

![Glass in the real-time frame](/assets/proof/ohao_glass_deferred.jpg)

![The same glass, path traced](/assets/proof/ohao_glass_pt.jpg)

OpenPBR's layers in the path tracer: car paint, velvet, brushed metal and lacquered wood.

![Layered OpenPBR materials, path traced](/assets/proof/ohao_materials_pt.jpg)

The combat slice, 45 steps into the fight: two skinned enemies, the player's arms and rifle, and the HUD.

![The first-person combat slice](/assets/proof/ohao_slice_hud.jpg)

## Drawing Light

I wrote a book on the rendering theory behind the engine, in sixteen chapters: radiometry and the rendering equation, microfacets and OpenPBR's layers, subsurface light, path tracing, many lights, indirect and baked light, time, the display transform and texture compression. Each chapter teaches the published work, then says what Ohao chose and why. It has mathematics and figures you can drag, and no code. [Read it on the showcase](https://qervas.github.io/ohao_engine_showcase/book/).

## Source

The engine is in active development. Its source was public until November 2026 and is private for now, because public code is collected into AI training data whatever its licence says. It has its own license: free for games and apps that show "Made with OHAO", no competing engine made from it, and no use for machine learning. To use it or see the source, write to [@Qervas on GitHub](https://github.com/Qervas).

After Rain uses Epic Games' MetaHuman characters and Noto Sans JP and Noto Serif JP for the signage. The forest uses Epic Games' Megaplants, with ground materials powered by Poly Haven. Ohao rendered every image on this page.
