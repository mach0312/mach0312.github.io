---
title: '정밀 도킹 비교 실험을 재현하는 ROS 2 패키지'
description: '직접 만든 도킹 제어기와 Nav2의 MPPI, DWB를 같은 조건에서 비교한 ICROS 2026 논문의 재현 패키지입니다.'
pubDate: '2026-04-17T09:00:00+09:00'
updatedDate: '2026-12-25T09:00:00+09:00'
topic: Research
tags: [docking, nav2, open-source]
series: '정밀 도킹'
seriesOrder: 1
draft: false
---

[omni-docking-bench](https://github.com/mach0312/omni-docking-bench)는 ICROS 2026 학술대회 논문의 도킹 실험을 다시 돌려 볼 수 있게 묶은 ROS 2 패키지입니다.

## 비교한 내용

목표에서 3 cm 떨어진 곳에서 출발해 3 mm 안으로 들어오는지 봅니다. 출발 방향 8가지와 차체 각도 9가지를 2회씩 조합해 제어기마다 144회 시험했습니다.

- 기구학 기반 제어기(제안): 성공률 100%
- Nav2 MPPI: 성공률 52.1%
- Nav2 DWB: 성공률 0%

DWB는 목표까지의 거리를 격자 단위로 계산해서, 오차가 격자 한 칸보다 작아지면 어느 쪽으로 가야 할지 알 수 없습니다. MPPI는 목표에 가까워질수록 좋은 샘플과 나쁜 샘플의 차이가 작아져 수렴이 불안정했습니다. 두 제어기 모두 경로 추종용으로 만들어진 것이라 이 구간에는 잘 맞지 않았습니다.

## 들어 있는 것

로봇 모델, 세 제어기의 실행 설정, 반복 실험 실행기, 분석과 그래프 스크립트가 있습니다. Docker로도 실행할 수 있습니다. 구동 제어기는 소스 대신 빌드한 파일로 제공하며 Ubuntu 24.04와 ROS 2 Jazzy에서 동작합니다.

여기서 쓴 제어기를 발전시킨 연구는 [정밀 도킹 시간을 줄인 방법](/blog/precision-docking-control/)에 적었습니다.
