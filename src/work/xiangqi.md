---
layout: layouts/project.njk
title: Xiàngqí AI with Deep Q-Networks
description: A Chinese Chess agent in C++ and Qt, trained with a Deep Q-Network and self-play. TNM114 group project with Oskar Tengvall.
meta: C++ · Qt · CUDA · DQN · Self-Play
backHref: /#post-xiangqi
backLabel: Earlier
cover: /assets/proof/tnm114-xiangqi/board_AI.png
coverAlt: Qt Xiàngqí board mid-game with the trained DQN agent on move
links:
  - label: Repo
    href: https://github.com/Qervas/cn_chess_ai
    external: true
---

This is a reinforcement-learning agent for Chinese Chess. The rules engine is C++ and Qt. The player is a Deep Q-Network with experience replay and a target network, and the training is CUDA-accelerated self-play in the spirit of AlphaZero.

We ran win-rate sweeps against random and self-play opponents, and the GUI lets you sit down and face the agent. It was a TNM114 group project at Linköping with Oskar Tengvall.
