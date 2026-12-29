---
layout: layouts/project.njk
title: Neural Rendering Dataset
description: My MSc thesis at Linköping. High-quality neural rendering datasets of 15 studio objects and Gränsö Castle, reconstructed with photogrammetry, NeRF and 3D Gaussian Splatting.
meta: MSc thesis · Linköping · 2026
backHref: /#post-thesis
backLabel: Master's Thesis
cover: /assets/proof/thesis_objects_overview.png
coverAlt: Studio capture set for the neural rendering thesis
links:
  - label: PDF
    href: http://www.diva-portal.org/smash/get/diva2:2033429/FULLTEXT01
    external: true
  - label: DiVA
    href: http://www.diva-portal.org/smash/record.jsf?pid=diva2:2033429
    external: true
  - label: Dataset
    href: https://archive.org/details/captured_objects_dataset
    external: true
  - label: Monograph
    href: /neural-capture/
---

My MSc thesis at Linköping was about collecting high-quality images for neural rendering, and then reconstructing them in 3D. There are two datasets.

**Studio objects.** 15 objects, including glass, metal and glossy ceramic, each shot from at least 432 views with 12 industrial cameras and a turntable. The set is public: 209 GB. My supervisor built the rig, and I wrote the software that runs the captures.

**Gränsö Castle.** An outdoor scene in Sweden. I took all 2,981 SLR photos, and my supervisor and examiner flew the drone for over 2,200 more. This set is not public.

I reconstructed both with photogrammetry, NeRF and 3D Gaussian Splatting. Splatting averaged 33.27 dB PSNR on the objects against 22.07 dB for NeRF, and 23.23 dB on the castle against 14.69 dB. It also rendered clear glass and plain white plastic, which photogrammetry could not align. Photogrammetry was still better for the whole castle, because it gave one complete model while the neural methods had to be split into regions to fit in GPU memory.

The monograph on this site walks through the rig. The PDF is on DiVA.
