---
layout: layouts/project.njk
title: Skiing Action Analysis · OpenPose + ST-GCN
description: A pipeline that classifies skiing technique from video with OpenPose and an ST-GCN. Co-authored paper, 2022.
meta: Python · OpenPose · ST-GCN · Action Recognition
backHref: /#post-skiing
backLabel: Earlier
cover: /assets/proof/skiing-openpose/paper_img-004.png
coverAlt: Skiing-action classifier panel with the original video, OpenPose skeleton, class label, and attention map
links:
  - label: Paper
    href: https://scholar.google.com/citations?view_op=view_citation&hl=en&user=0vffxKEAAAAJ&citation_for_view=0vffxKEAAAAJ:u5HHmVD_uO8C
    external: true
---

This pipeline classifies skiing technique from video. OpenPose extracts 2D body keypoints. A Python preprocessor stitches the per-frame skeletons into spatial-temporal graphs, and an ST-GCN trains on those graphs to label actions such as big-bend carving.

The best model, epoch 39, learning rate 0.1, batch 32, hits 50% Top-1 and 90.9% Top-5. I co-authored it. It was published in Intelligent Computer and Applications, Vol. 12 No. 4, April 2022.
