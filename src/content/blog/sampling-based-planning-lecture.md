---
title: '샘플링 기반 경로 계획 강의'
description: 'PRM과 RRT 계열 알고리즘을 노트, Python 예제, 영상 11편으로 정리한 강의 자료입니다.'
pubDate: '2025-11-20T09:00:00+09:00'
updatedDate: '2026-12-25T09:00:00+09:00'
topic: Note
tags: [planning, lecture]
draft: false
---

경희대학교 RCI Lab에서 샘플링 기반 경로 계획을 설명하려고 만든 강의 자료입니다. 개념을 먼저 설명하고 Python 코드를 따라가며 동작을 살펴봅니다.

- [강의 노트와 코드](https://github.com/mach0312/Sampling-Based-Planning_Tutorial)
- [강의 영상 11편](https://www.youtube.com/playlist?list=PL5zS4AjTJMs8wwZQyWds0j8TPxq3N_OpD)

## 다루는 내용

PRM, RRT, RRT*, RRT-Connect, Informed RRT*를 다룹니다. 샘플을 뽑고, 충돌을 검사하고, 트리를 넓히는 순서를 코드에서 확인합니다.

알고리즘마다 무엇이 달라지는지도 비교합니다. RRT*에서는 재연결이 경로 비용을 어떻게 줄이는지, RRT-Connect에서는 양쪽에서 트리를 키우면 무엇이 빨라지는지, Informed RRT*에서는 샘플 범위를 좁히면 어떤 효과가 있는지 살펴봅니다.

예제 코드 일부는 [PythonRobotics](https://github.com/AtsushiSakai/PythonRobotics)의 구현을 바탕으로 합니다.
