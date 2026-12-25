---
title: 'Nav2 기여: 옆으로 가는 로봇의 충돌 감시 영역 수정'
description: '전방향 로봇이 옆으로 움직일 때 Nav2 Collision Monitor가 정지 상태로 판단하던 문제를 고쳤고, 수정이 Nav2에 반영됐습니다.'
pubDate: '2026-02-12T09:00:00+09:00'
updatedDate: '2026-12-25T09:00:00+09:00'
topic: Engineering
tags: [nav2, open-source, ros2]
series: '주행 제어'
seriesOrder: 4
draft: false
---

Nav2의 Collision Monitor는 로봇 속도에 따라 감시 영역을 바꿀 수 있습니다. 그런데 속도를 판단할 때 앞뒤 방향 성분만 보는 부분이 있어, 전방향 로봇이 옆으로 달리면 멈춰 있을 때 쓰는 영역이 선택됐습니다.

## 수정한 내용

이 문제는 [이슈 #5740](https://github.com/ros-navigation/navigation2/issues/5740)에 올라와 있었고, 회사의 전방향 로봇에도 필요한 수정이었습니다. 전방향 로봇에서는 평면 속도의 크기와 이동 방향을 함께 보도록 고쳤고, 앞뒤로만 움직이는 로봇의 동작은 그대로 뒀습니다. 테스트와 파라미터 설명, 설정 예시도 같이 고쳤습니다.

## 반영

문제를 재현하는 최소 예제로 수정 전후를 보이고 리뷰를 거쳤습니다. [코드 PR #5954](https://github.com/ros-navigation/navigation2/pull/5954)와 [문서 PR #871](https://github.com/ros-navigation/docs.nav2.org/pull/871)이 모두 머지됐고, 코드는 Jazzy 릴리스에도 들어갔습니다.
