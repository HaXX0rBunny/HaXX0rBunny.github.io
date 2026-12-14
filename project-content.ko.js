// Korean narrative overrides. English project data remains canonical in app.js.
window.PORTFOLIO_PROJECT_KO = {
    "1": {
        "team_label": "최종 3인 팀, 2024.12 – 2025.02",
        "scope_label": "게임플레이",
        "my_role": "팀장 겸 게임플레이 프로그래머",
        "byline": "팀장 / 4인으로 시작, 최종 3인",
        "cardSummary": "C++로 이동과 회피, 시점 조작을 구현했습니다. Blueprint에서 시간 배율에 따라 Niagara의 빗방울 크기를 바꿨습니다.",
        "description": "스테이지와 플레이어 캐릭터를 맡았습니다. 이동과 회피, 시점 조작은 C++로 구현하고 Motion Matching으로 동작을 연결했습니다. 시간 배율과 비 연출은 Blueprint에서 조정했습니다.",
        "collaboration_details": {
            "team_size": "4명으로 시작, 최종 3명",
            "my_role": "팀장, 스테이지, 캐릭터, 시간 제어",
            "team_roles": [
                "본인: 팀장, 스테이지, C++ 캐릭터 조작, 애니메이션 연결, Blueprint 시간 제어와 비 파티클 조절",
                "팀원: VFX, SFX, UI",
                "팀원: Enemy AI"
            ],
            "collaboration_tools": [
                "Git",
                "GitHub",
                "Google Drive"
            ],
            "team_dynamics": "4명으로 시작했으나 한 명이 빠지면서 3명이 프로젝트를 이어갔습니다. 저는 담당 기능을 개발하면서 팀의 작업 우선순위와 진행 상황을 조율했습니다. 프로젝트 파일명 변경으로 패키징이 중단됐을 때는 로그와 참조 경로를 추적해 복구하고, 설정 파일을 Git으로 관리하는 규칙을 제안했습니다."
        },
        "technical_challenges": [
            "캐릭터 입력과 이동, 회피 방향 선택, 시점 조작을 C++ 컴포넌트로 구현하고 Blueprint에서 애니메이션과 콘텐츠를 연결했습니다.",
            "TimeManipulater_BP의 SetGlobalTimeDilation으로 시간 배율을 바꿨습니다. Tick에 의존하던 시간 진행 로직은 분리했습니다.",
            "시간 배율을 바꿀 때 Rain_BP의 Rain_Delation도 갱신했습니다. VInterpTo로 값이 서서히 바뀌도록 하고, 이를 Niagara의 Max Scale Factor에 전달해 비 파티클의 크기를 조절했습니다.",
            "패키징 로그와 프로젝트 참조 경로를 추적해 팀 공용 빌드를 복구했습니다."
        ],
        "troubleshooting": {
            "packaging_references": {
                "title": "프로젝트 파일명 변경으로 중단된 패키징 복구",
                "problem": "패키징이 실패해 팀이 함께 확인할 실행 빌드를 만들 수 없었습니다.",
                "root_cause": "에디터 밖에서 .uproject 파일명을 바꾸면서 프로젝트 참조가 일치하지 않게 됐습니다.",
                "solution": "빌드 로그와 참조 경로를 역추적해 파일명을 복구하고 영향을 받은 참조를 수정했습니다.",
                "result": "패키징을 다시 진행할 수 있게 됐습니다. 같은 문제가 반복되지 않도록 프로젝트 설정 파일의 Git 관리 규칙을 팀에 제안했습니다."
            }
        },
        "development_timeline": null,
        "subtitle": "3D 액션 게임, 캐릭터 이동과 시간 제어",
        "source_note": "영상에서 시간이 바뀌는 순간을 보면 빗방울의 크기도 서서히 달라집니다. 시간 배율에 맞춰 크기를 보간한 뒤 Niagara에 전달했습니다.",
        "highlights": [
            {
                "label": "C++ 캐릭터 조작",
                "href": "https://github.com/Team-Illegal-Design-Club/EdgeDrive/blob/Sanghyeon/Source/EdgeDrive/EDMovementComponent.cpp"
            },
            {
                "label": "시간 제어와 비 연출 구현",
            "href": "https://github.com/HaXX0rBunny/HaXX0rBunny.github.io/blob/main/docs/edgedrive-blueprint.md"
            },
            {
                "label": "8방향 회피 수정 코드",
            "href": "https://github.com/Team-Illegal-Design-Club/EdgeDrive/commit/ce2bf0be903f927edf5e907f703082aaa45ebb3e"
            },
            {
                "label": "캐릭터와 입력 에셋",
                "href": "https://github.com/Team-Illegal-Design-Club/EdgeDrive/tree/Sanghyeon/Content"
            }
        ]
    },
    "2": {
        "team_label": "2인 팀 / 2024.06.19 – 06.25",
        "scope_label": "게임 프로젝트",
        "my_role": "게임플레이와 시스템 개발",
        "byline": "게임플레이 / 2인 팀",
        "cardSummary": "보스의 상태 전환과 발사체 풀을 맡았습니다. 프레임 간격이 10ms보다 짧아지면 발사체가 멈추던 버그를 고쳤습니다.",
        "description": "보스가 공격하다가 피격되거나 사망할 때의 상태 전환과 충돌 판정을 맡았습니다. 발사체는 사용이 끝나면 풀에 돌려보내 다음 공격에 다시 썼습니다.",
        "source_note": "120Hz에서는 한 프레임이 약 8.3ms입니다. 10ms 단위로 잘라 계산하니 이동 횟수가 0이 됐습니다. 매 프레임을 세 구간으로 나눠 이동과 충돌을 계산하도록 고쳤습니다.",
        "highlights": [
            {"label": "보스 상태 전환 코드", "href": "https://github.com/HaXX0rBunny/APETI/commit/4a10d7fc5a4c4706954347e10d445597a5fc70b1"},
            {"label": "프레임 시간 계산 수정", "href": "https://github.com/HaXX0rBunny/APETI/commit/1398ef09c783d242d40dde9ab30b02dbf2123aec"}
        ],
        "collaboration_details": {
            "team_size": 2,
            "my_role": "게임플레이와 시스템 개발",
            "team_roles": [
                "게임플레이와 시스템 개발 (본인)",
                "게임플레이와 콘텐츠 개발"
            ],
            "collaboration_tools": [
                "Git",
                "Visual Studio"
            ],
            "team_dynamics": "기능별 Git 브랜치에서 게임플레이와 보스, 에디터를 나누어 작업하고 각 게임 상태에서 함께 동작하도록 연결했습니다."
        },
        "technical_challenges": [
            "프레임레이트에 따른 발사체 이동 오차 수정",
            "발사체와 함정을 고정 용량 풀에 보관하고 재사용하도록 구성",
            "메뉴에서 게임, 보스전, 클리어와 게임 오버로 이어지는 상태 전환 처리",
            "레벨 데이터를 텍스트 형식의 .lvl 파일로 저장하고 불러오기",
            "게임 상태가 시작하고 끝나는 시점에 맞춰 사운드 핸들을 생성하고 해제"
        ],
        "troubleshooting": {
            "projectile_timestep": {
                "problem": "60Hz에서 발사체가 느려지거나, 프레임 간격이 0.01초 미만이면 업데이트가 멈추는 현상",
                "root_cause": "프레임 시간을 0.01초로 나눈 뒤 소수점을 버렸습니다. 120Hz에서는 한 프레임이 약 0.008초여서 업데이트 횟수가 0이 됐습니다.",
                "solution": "한 프레임의 시간을 셋으로 나누고 각 구간마다 이동과 충돌을 계산했습니다.",
                "result": "한 프레임이 0.01초보다 짧아도 발사체가 멈추지 않게 됐습니다.",
                "title": "프레임레이트에 따른 발사체 이동 오차"
            },
            "enemy_patrol_collision": {
                "problem": "순찰 적이 벽이나 플랫폼 가장자리에 먼저 스며든 후 방향 전환하는 버그",
                "root_cause": "임시 이동 후 복구 없이 속도를 반전해 다음 프레임의 시작점이 충돌 지점이 됨",
                "solution": "이동 전 위치를 저장했다가 충돌/낙하 조건에서 복구 후 방향 전환",
                "result": "충돌한 위치가 다음 프레임의 이동 기준으로 남지 않도록 수정",
                "title": "순찰 적의 충돌 위치 누적"
            },
            "sound_lifetime": {
                "problem": "상태 전환 시 플레이어/메뉴 오디오 핸들의 정리 경로가 중복되거나 누락됨",
                "root_cause": "버튼 콜백, GameOver_exit, 상태 종료 함수로 정리 로직이 분산",
                "solution": "게임/메뉴 종료 경로로 소유권을 통합하고 중복 콜백 정리를 제거",
                "result": "게임 상태가 끝날 때 해당 사운드 자원을 한 곳에서 해제하도록 정리",
                "title": "게임 상태 전환 시 사운드 수명 불일치"
            }
        },
        "development_timeline": {
            "duration": "2024년 6월 19일 ~ 25일",
            "phases": [
                {
                    "phase": "핵심 플레이어 로직",
                    "duration": "6/19–6/21",
                    "focus": "플레이어, 발사체 풀, 적, 충돌 처리 구성"
                },
                {
                    "phase": "보스 및 레벨 시스템",
                    "duration": "6/22–6/24",
                    "focus": "보스 상태기계, 에디터 연동, 레벨 파일 구성"
                },
                {
                    "phase": "통합",
                    "duration": "6/25",
                    "focus": "게임 상태 연동, 자원 정리, 릴리즈 빌드 준비"
                }
            ]
        },
        "downloadLabel": "Windows 실행 파일",
        "subtitle": "2D 액션 플랫포머, 보스 러시 프로토타입"
    },
    "3": {
        "team_label": "팀 프로젝트, 4명",
        "scope_label": "게임 프로젝트",
        "my_role": "UI 개발과 게임 상태 연동",
        "byline": "UI 개발 / 4인 팀",
        "description": "상점과 전투 HUD를 맡아 메뉴 클릭이 전투 입력으로도 처리되는 문제를 고쳤습니다.",
        "collaboration_details": {
            "team_size": 4,
            "my_role": "UI 개발과 게임 상태 연동",
            "team_roles": [
                "UI 개발과 게임 상태 연동 (본인)",
                "전투와 게임플레이",
                "레벨과 콘텐츠",
                "애니메이션과 이펙트"
            ],
            "collaboration_tools": [
                "Git 브랜치",
                "Visual Studio 2022"
            ],
            "team_dynamics": "Alpha Engine 코드를 함께 사용하고 각자 Git 브랜치에서 기능을 개발했습니다. 저는 UI 구조를 만들고 게임 상태를 화면에 반영하는 부분과 UI 입력 처리를 맡았습니다."
        },
        "technical_challenges": [
            "월드, UI, 텍스트가 순서대로 그려지도록 렌더링 단계 분리",
            "UI를 클릭해도 조준 상태가 바뀌지 않도록 화면 좌표로 입력 처리",
            "상점 구매와 인벤토리 변경을 전투 상태와 HUD에 반영",
            "툴팁과 UI 오브젝트의 생성, 해제 시점 관리",
            "버튼에 마우스를 올렸을 때의 표시 영역과 클릭 영역 일치"
        ],
        "troubleshooting": {},
        "development_timeline": {
            "duration": "2024년 8월 27일 ~ 10월 9일",
            "phases": [
                {
                    "phase": "UI 기반 구축",
                    "duration": "8/27–9/6",
                    "focus": "메뉴, 상점, 전투 HUD, 버튼 관리, UI 컴포넌트 구성"
                },
                {
                    "phase": "시스템 통합",
                    "duration": "9/24–30",
                    "focus": "렌더 순서 정렬, 상점/전투 동기화, 아이템 입력, 수명 정리 보정"
                },
                {
                    "phase": "최종 UI 정제",
                    "duration": "10/8–9",
                    "focus": "호버 동작, 툴팁, 레이아웃 정제, 최종 통합"
                }
            ]
        },
        "downloadLabel": "Windows 실행 파일",
        "subtitle": "2D 턴제 포격 게임"
    },
    "4": {
        "team_label": "팀 프로젝트, 3~4명",
        "scope_label": "렌더링, 독립 실행 빌드",
        "my_role": "렌더링과 엔진 개발",
        "byline": "크래프톤 정글 게임테크랩 3기 / 3~4인 팀",
        "cardSummary": "사과 모델을 256개 방향에서 촬영하는 도구를 만들었습니다. 카메라가 움직일 때 시점에 맞는 이미지를 섞도록 HLSL 셰이더를 작성했습니다.",
        "description": "사과 두 종류를 각각 2만 5천 개씩 배치했습니다. 원본 메시와 임포스터를 그린 두 화면에서 프레임 시간은 각각 6.62ms와 3.21ms였습니다.",
        "title": "C++ 렌더링과 엔진 개발",
        "coverAlt": "Game Tech Lab 과정에서 개발한 커스텀 C++ 엔진 파티클 에디터",
        "coverLabel": "C++ 자체 엔진",
        "collaboration_details": {
            "team_size": "주차별 3~4명",
            "my_role": "렌더링과 엔진 개발",
            "team_roles": [
                "렌더링/엔진 프로그래밍 (본인)",
                "매주 바뀌는 그래픽스, 엔진, 게임플레이, 툴 개발 파트"
            ],
            "collaboration_tools": [
                "Git",
                "GitHub",
                "Visual Studio",
                "Discord"
            ],
            "team_dynamics": "매주 팀 구성이 바뀌는 환경에서 담당한 렌더링, 엔진 기능을 팀 공용 코드에 통합했습니다."
        },
        "technical_challenges": [
            "기본 3D 렌더링 엔진에 편집 도구와 게임 실행 기능 추가",
            "OBJ와 FBX 에셋에 조명과 그림자, 물리, 애니메이션, 파티클 기능 연결",
            "반복 배치된 오브젝트를 옥타헤드럴 임포스터로 그려 렌더링 비용 절감",
            "매주 바뀌는 엔진 코드와 외부 SDK에 맞춰 빌드 설정 관리"
        ],
        "troubleshooting": {
            "large_scene_rendering": {
                "problem": "사과 두 종류를 5만 개 배치한 장면에서 반복되는 메시의 렌더링 비용이 컸습니다.",
                "root_cause": "오브젝트가 늘어날수록 정점 처리량과 개별 드로우 호출이 증가",
                "solution": "메시를 방향별로 촬영해 Atlas를 만들고, 반복 오브젝트를 임포스터로 묶어 렌더링",
                "result": "같은 장면에서 두 방식의 HUD를 비교했습니다. 드로 콜은 10,725회와 2회, 프레임 시간은 6.62ms와 3.21ms였습니다.",
                "title": "대규모 반복 오브젝트 렌더링 병목"
            }
        },
        "development_timeline": {
            "duration": "엔진 제작 과정, 1~14주",
            "phases": [
                {
                    "phase": "1주차: 게임잼",
                    "duration": "Week 01",
                    "focus": "Jungle Brick Break 게임 루프, 입력, 충돌 기초"
                },
                {
                    "phase": "2주차: 3D 진입",
                    "duration": "Week 02",
                    "focus": "3D 기본 도형, 씬 컴포넌트, 카메라 변환, 스카이 구 구축"
                },
                {
                    "phase": "3주차: Atlas, Billboard, Batch Line, Bounding Box",
                    "duration": "Week 03",
                    "focus": "재사용 가능한 렌더링 유틸과 엔진 디버깅 기능"
                },
                {
                    "phase": "4주차: OBJ Import",
                    "duration": "Week 04",
                    "focus": "OBJ/MTL 임포트, UStaticMesh 자산, 레지스트리 조회, 버전형 .dasset 생성"
                },
                {
                    "phase": "5주차: 두 번째 게임잼",
                    "duration": "Week 05",
                    "focus": "옥타헤드럴 임포스터 베이킹과 대규모 장면 최적화"
                },
                {
                    "phase": "6주차: 데칼, 안개 정리",
                    "duration": "Week 06",
                    "focus": "Height Fog와 Spotlight Decal, 뷰포트 Alpha 혼합"
                },
                {
                    "phase": "7주차: Let There Be Light",
                    "duration": "Week 07",
                    "focus": "실시간 조명과 머티리얼 통합"
                },
                {
                    "phase": "8주차: Light & Shadow",
                    "duration": "Week 08",
                    "focus": "라이트 스페이스 렌더링과 실시간 그림자 평가"
                },
                {
                    "phase": "9주차: 세 번째 게임잼",
                    "duration": "Week 09",
                    "focus": "독립 실행형 빌드, 쿠킹/패키징, 런타임 로드 및 검증"
                },
                {
                    "phase": "10주차: More Than Just Weight",
                    "duration": "Week 10",
                    "focus": "스켈레탈 메시 임포트, 스키닝, Bone 피킹"
                },
                {
                    "phase": "11주차: Let's Go, Move!",
                    "duration": "Week 11",
                    "focus": "FBX 애니메이션 임포트, Skeleton 매칭, 캐시와 재생"
                },
                {
                    "phase": "12주차: Dance of the Dust",
                    "duration": "Week 12",
                    "focus": "파티클 편집기, 모듈, 커브, 런타임 효과"
                },
                {
                    "phase": "13주차: Focus and Force",
                    "duration": "Week 13",
                    "focus": "Physics Asset Editor, 충돌 도형 편집, 피킹과 Gizmo"
                },
                {
                    "phase": "14주차: Final Game Jam",
                    "duration": "Week 14",
                    "focus": "렌더링, FBX, 스켈레탈 애니메이션, 물리, 오디오, 툴, 게임플레이 통합"
                }
            ]
        },
        "subtitle": "C++ 렌더링 및 엔진 개발",
        "highlights": [
            {
                "label": "렌더링 비교",
                "href": "gametechlab.html#week05/evidence"
            },
            {
                "label": "독립 실행 빌드",
                "href": "gametechlab.html#week09/evidence"
            }
        ]
    },
    "5": {
        "team_label": "3인 팀",
        "scope_label": "Fab 출시",
        "my_role": "팀장, 동작 분석, GPU 변형, 편집 도구",
        "subtitle": "애니메이션 과장 변형 플러그인",
        "byline": "팀장 / 3인 팀 / Fab 출시",
        "description": "원본 애니메이션을 그대로 두고 팔을 휘두르는 순간에 과장 효과를 더합니다. 저는 동작 분석과 GPU 변형, Slate 편집기를 맡았고 팀원이 만든 렌더링 코드와 연결했습니다.",
        "coverAlt": "Fab에 공개한 Dynamic OverAnimation의 대표 이미지",
        "coverLabel": "Dynamic OverAnimation",
        "collaboration_details": {
            "team_size": "DynaMax, 3인 팀",
            "my_role": "팀장, Motion Phase, 런타임 시스템, GPU 변형 프로그래머",
            "team_roles": [
                "시스템 설계와 통합, 동작 분석, 런타임 응답, GPU 변형, 편집 도구 (팀장, 본인)",
                "Proxy, Vertex Factory 기반과 연계 모듈, 데모 콘텐츠 (팀원)"
            ],
            "collaboration_tools": [
                "Perforce",
                "Unreal Engine 5.8",
                "Visual Studio",
                "Fab"
            ],
            "team_dynamics": "Runtime, Demo, Editor의 담당 기능과 통합 순서를 정했습니다. Proxy와 Vertex Factory를 맡은 팀원과는 Render Thread에 값으로 복사해 전달할 변형 작업의 형식과 갱신 시점을 협의했습니다. Perforce로 변경 이력을 공유하고 자동화 테스트와 에디터 미리보기로 통합 결과를 확인해 Fab 출시까지 진행했습니다."
        },
        "technical_challenges": [
            "포즈 분석 결과와 AnimNotify, Gameplay Event의 요청이 겹칠 때 적용할 우선순위 지정",
            "Region과 Chain별로 변형 범위를 정하고 카메라 방향에 따라 실루엣이 무너지지 않도록 제한",
            "움직임 노이즈를 보정하고 신체 영역의 판정이 작은 점수 차이로 계속 바뀌는 문제 완화",
            "Game Thread에서 확정한 변형 작업과 파라미터를 값으로 복사해 Render Thread에 전달",
            "RDG에서 각 변형 모듈의 계산 결과를 합치고 Vertex Factory 출력에 연결"
        ],
        "troubleshooting": {
            "phase_stability": {
                "title": "모션 노이즈로 잘못된 phase 전이가 발생",
                "problem": "한 프레임의 급격한 값 변화만으로 움직임 추세가 형성되기 전에 Phase가 뒤집히거나 Anticipation이 시작될 수 있었습니다.",
                "root_cause": "단순 에너지 임계값에는 추세 이력, 확인 시간, 취소 상태가 포함되지 않았습니다.",
                "solution": "Adaptive Trend Smoothing, 확인 시간, Phase별 Guard, Cycle History를 함께 적용했습니다.",
                "result": "자동화 테스트에서 16ms의 고에너지 샘플은 강도 0인 Anticipation 상태를 유지하고, 32ms 확인 샘플에서는 Action으로 전환했습니다."
            },
            "region_ownership": {
                "title": "비슷한 점수의 Region 사이에서 판정이 반복적으로 바뀌는 문제",
                "problem": "거의 같은 점수의 두 Region이 인접 프레임마다 owner를 교체할 수 있었습니다.",
                "root_cause": "현재 최고점만 고르는 방식에는 hysteresis와 challenger 확인 과정이 없었습니다.",
                "solution": "현재 점수의 15%와 0.02 중 큰 값 이상으로 점수 차이가 벌어져야 전환 후보로 두고, 이후 Phase 신호로 후보를 확정했습니다.",
                "result": "작은 점수 변동만으로는 현재 Region owner가 바뀌지 않습니다."
            },
            "render_handoff": {
                "title": "게임 상태 변경과 렌더링 시점의 불일치",
                "problem": "변형 요청 생성 후 상태가 바뀌면 renderer가 다른 값을 읽을 가능성이 있었습니다.",
                "root_cause": "Analyzer가 소유한 변경 가능한 상태와 비동기 render work의 수명이 달랐습니다.",
                "solution": "확정된 변형 작업과 파라미터를 값으로 복사해 Render Thread에 전달하고, 렌더링 코드가 분석기의 가변 상태를 직접 참조하지 않도록 했습니다.",
                "result": "분석기가 다음 값을 계산하더라도 각 렌더링 작업은 전달받은 값을 사용합니다."
            },
            "visual_attachments": {
                "title": "소켓에 부착한 시각 효과가 변형된 메시를 따라가지 못하는 문제",
                "problem": "메시가 변형되어도 소켓에 부착한 시각 효과는 변형 전 위치를 따라갔습니다.",
                "root_cause": "스켈레탈 소켓의 Transform에 메시 변형으로 생긴 위치 차이가 반영되지 않았습니다.",
                "solution": "변형으로 생긴 위치 차이를 별도로 전달해 등록된 시각 효과에 적용하고, 복원 시 오차가 누적되지 않도록 했습니다. 물리로 제어하는 대상은 제외했습니다.",
                "result": "부착한 시각 효과가 메시의 변형을 따라가며 Transform 오차가 누적되지 않습니다."
            }
        },
        "development_timeline": {
            "duration": "Epic Project, 2026",
            "phases": [
                {
                    "phase": "Bone Group 구성",
                    "duration": "Bone Group 데이터 구조",
                    "focus": "Bone Group, hierarchy 확장, LOD falloff, data-driven response"
                },
                {
                    "phase": "런타임 및 GPU 합성",
                    "duration": "Snapshot, RDG 합성",
                    "focus": "Response arbitration, Squash & Stretch, snapshot, RDG pass, normal/tangent"
                },
                {
                    "phase": "자동 Motion Phase",
                    "duration": "Phase, Region 상태 기계",
                    "focus": "Phase 판정 안정화, Region 선택, 동작 타이밍과 편집 UI"
                },
                {
                    "phase": "플러그인 통합",
                    "duration": "Socket Follower 통합",
                    "focus": "Socket Follower와 데모 에셋 통합"
                }
            ]
        }
    },
    "6": {
        "subtitle": "1인칭 액션 디펜스, 2026 Epic AI MegaJam",
        "team_label": "3인 팀, 2026년 11월",
        "scope_label": "itch.io Windows 빌드 공개",
        "my_role": "전투 피드백, HUD와 메뉴, 입력",
        "byline": "2026 Epic AI MegaJam / 3인 팀",
        "description": "전투 중 게임패드를 들면 키보드 안내가 패드 버튼으로 바뀝니다. 저는 입력 장치에 따라 HUD를 갱신하는 코드와 메뉴, 피격 반응을 만들었습니다.",
        "coverAlt": "사막의 보행 요새와 Recycle 게임플레이",
        "downloadLabel": "itch.io"
    }
};
