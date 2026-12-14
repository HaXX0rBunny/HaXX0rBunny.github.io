# Edge Drive 시간 제어와 비 파티클 구현

2024년 12월부터 2025년 2월까지 Unreal Engine 5.4로 만든 액션 게임입니다. 네 명으로 시작해 세 명이 완성했습니다. 저는 팀장으로 스테이지와 플레이어 캐릭터를 맡았습니다. 한 팀원은 VFX와 사운드, UI를, 다른 팀원은 적 AI를 담당했습니다.

캐릭터가 움직이고 회피하는 코드는 C++로 작성했습니다. 애니메이션을 연결하고 시간 배율에 맞춰 비를 조절하는 작업에는 Blueprint와 Niagara를 썼습니다.

## C++ 캐릭터 조작

`EDCharacter::SetupPlayerInputComponent`는 Enhanced Input을 설정한 뒤 Hero, Movement, Combat, Ability 컴포넌트에 입력 바인딩을 맡깁니다. `EDMovementComponent`에서 이동을 처리하고 입력 방향에 맞춰 회피 애니메이션을 고릅니다. 시점은 `EDHeroComponent`에서 제어합니다.

[플레이 영상](https://www.youtube.com/watch?v=264Wfi25UOU), [포트폴리오](https://haxx0rbunny.github.io/index.html#project-1)

## 시간 제어

`Content/TimeManipulate/TimeManipulater_BP.uasset`에 시간 제어를 모았습니다. `ClockUp`, `Clock Over`에서 `SetGlobalTimeDilation`을 호출하고, 비 액터의 `Rain_Delation`을 호출하도록 연결했습니다.

`PlayTimeLineFunction`에서 `GetRealTimeSeconds`로 실제 경과 시간을 구합니다. `CalculateAlphaUpdate`는 경과 시간을 지속 시간으로 나누고 0~1로 제한해 커브를 읽습니다. `Timeline`에서 이 값을 `Lerp(A, B, Alpha)`에 넣어 시간 배율을 바꿉니다. 타이머는 `K2_ClearAndInvalidateTimerHandle`로 해제합니다.

## 비 파티클 조절

시간을 늦추거나 되돌릴 때 빗방울의 크기도 서서히 바뀝니다. `Content/Rain/Rain_BP.uasset`의 `Rain_Delation`에서 `VInterpTo`로 크기를 보간합니다. 이 값을 Niagara 컴포넌트의 `SetVariableVec3`로 넘겨 `Max Scale Factor`를 갱신합니다.

## 코드와 영상

[캐릭터 조작 C++](https://github.com/Team-Illegal-Design-Club/EdgeDrive/blob/Sanghyeon/Source/EdgeDrive/EDMovementComponent.cpp)와 [캐릭터 및 입력 에셋](https://github.com/Team-Illegal-Design-Club/EdgeDrive/tree/Sanghyeon/Content)은 GitHub에서 볼 수 있습니다. 시간 제어와 비 연출에 쓴 Blueprint는 비공개입니다. 두 효과는 플레이 영상과 포트폴리오에 올린 빌드에서 확인할 수 있습니다.
