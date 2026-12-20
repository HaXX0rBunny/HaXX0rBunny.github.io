window.PORTFOLIO_PROJECT_KO = {
    "1": {
        "team_label": "최종 3인 팀, 2024.12 – 2025.02",
        "scope_label": "게임플레이",
        "my_role": "팀장 겸 게임플레이 프로그래머",
        "byline": "팀장 / 최종 3인",
        "cardSummary": "이동과 회피, 시점 조작은 C++로 구현했습니다. 게임 속도를 늦추면 빗방울 크기도 달라지도록 Blueprint에서 Niagara를 제어했습니다.",
        "description": "시간을 늦출 수 있는 3D 액션 게임입니다. 팀장으로 스테이지와 플레이어 캐릭터를 맡아 Motion Matching으로 이동 동작을 연결하고 Blueprint로 시간 배율과 비 연출을 제어했습니다.",
        "collaboration_details": {
            "team_size": "최종 3명",
            "my_role": "팀장, 스테이지, 캐릭터, 시간 제어",
            "team_roles": [
                "저는 팀장을 맡아 스테이지와 캐릭터 조작, 애니메이션, 시간 제어와 비 연출을 개발했습니다.",
                "한 팀원은 시각 효과와 사운드, UI를 맡았습니다.",
                "다른 팀원은 적 AI를 개발했습니다."
            ],
            "collaboration_tools": [
                "Git",
                "GitHub Projects",
                "Google Drive"
            ],
            "team_heading": "주간 목표를 하루 단위로 나눈 이유",
            "team_dynamics": "초기 기획을 마친 뒤 한동안 팀에 공백이 생겼습니다. 이후 원격으로 팀원이 합류했지만 일부 작업은 여전히 늦어졌습니다. 저는 주간 회의 전에 어디서 일이 막혔는지 알 수 있도록 주간 목표를 하루 단위로 나눴습니다. 보스전은 패턴 기획과 난이도 조정을 별개로 등록했습니다. 매일 짧게 모여 GitHub Projects에서 진행 상황을 확인하고, 주간 회의에서는 담당과 우선순위를 조정했습니다. 팀은 별도 스테이지로 기획했던 2D 구간도 보스전 안에 넣기로 했습니다.",
            "team_issues": [
                { "label": "보스 패턴 기획서 작성", "href": "https://github.com/Team-Illegal-Design-Club/EdgeDrive/issues/2" },
                { "label": "보스 패턴 밸런싱", "href": "https://github.com/Team-Illegal-Design-Club/EdgeDrive/issues/3" }
            ],
            "stage_plan": [["초기 기획", "훈련장 → 2D 러닝 스테이지 → 3D 보스전"], ["수정 기획", "훈련장 → 3D 보스전 (전투 중 2D 입력 패턴)"]]
        },
        "technical_challenges": [
            "시점 입력은 EDHeroComponent에서 처리했습니다. EDMovementComponent에서는 카메라의 앞쪽과 오른쪽을 기준으로 이동 입력을 조합해 대각선으로도 회피할 수 있게 했습니다.",
            "록온 중에는 전후와 좌우 중 입력이 더 큰 축에 맞춰 네 가지 회피 동작 중 하나를 골랐습니다. 이동 입력이 없을 때는 후방 동작을 씁니다. 록온 상태가 아니면 항상 전방 동작을 재생합니다.",
            "TimeManipulater_BP에서 SetGlobalTimeDilation으로 게임 속도를 바꿨습니다. 게임을 느리게 해도 실제로 흐른 시간을 잴 수 있도록 GetRealTimeSeconds를 썼습니다.",
            "Rain_BP의 Rain_Delation에서 VInterpTo로 빗방울 크기를 서서히 바꾸고 그 값을 Niagara의 Max Scale Factor에 전달했습니다."
        ],
        "troubleshooting": {
            "packaging_references": {
                "title": "프로젝트 이름을 바꾼 뒤 빌드가 멈춘 이유",
                "problem": "패키징이 실패해 팀원들이 함께 플레이할 빌드를 만들 수 없었습니다.",
                "root_cause": "에디터 밖에서 .uproject 파일명을 바꿨는데 일부 경로가 이전 이름을 가리키고 있었습니다.",
                "solution": "빌드 로그에 나온 경로를 확인하고 원래 파일명과 참조를 복구했습니다.",
                "result": "다시 패키징할 수 있게 된 뒤 프로젝트 설정 파일을 Git으로 관리하는 규칙을 팀에 제안했습니다."
            }
        },
        "development_timeline": null,
        "subtitle": "3D 액션 게임, 캐릭터 이동과 시간 제어",
        "source_note": "시간을 늦출 때 빗방울 크기도 서서히 바뀝니다. Blueprint에서 크기를 보간해 Niagara에 넘겼습니다.",
        "highlights": [
            {
                "label": "회피 방향 계산 코드",
                "href": "https://github.com/Team-Illegal-Design-Club/EdgeDrive/blob/e25b7311bbf91549adf66f4bdd509395c2c710b8/Source/EdgeDrive/EDMovementComponent.cpp#L223-L258"
            },
            {
                "label": "회피 애니메이션 선택 코드",
                "href": "https://github.com/Team-Illegal-Design-Club/EdgeDrive/blob/e25b7311bbf91549adf66f4bdd509395c2c710b8/Source/EdgeDrive/EDMovementComponent.cpp#L8-L44"
            },
            {
                "label": "시간 제어와 비 연출 구현",
                "href": "https://github.com/HaXX0rBunny/HaXX0rBunny.github.io/blob/main/docs/edgedrive-blueprint.md"
            },
            {
                "label": "회피 초기 구현 커밋",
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
        "cardSummary": "C로 보스의 행동과 발사체 풀을 구현했습니다. 120Hz에서 발사체가 멈추는 문제는 한 프레임을 세 구간으로 나눠 해결했습니다.",
        "description": "보스가 공격하다가 맞거나 쓰러질 때의 상태 전환과 충돌 판정을 구현했습니다. 공격이 끝나면 발사체를 풀에 돌려보내 다음 공격에 다시 썼습니다.",
        "source_note": "120Hz에서 한 프레임은 약 8.3ms입니다. 10ms가 지날 때마다 한 번씩 이동하도록 만든 코드가 이보다 짧은 프레임에서는 한 번도 실행되지 않았습니다.",
        "highlights": [
            {"label": "보스 상태 전환 코드", "href": "https://github.com/HaXX0rBunny/APETI/commit/4a10d7fc5a4c4706954347e10d445597a5fc70b1"},
            {"label": "bullet.c 수정 코드", "issue": "projectile_timestep", "href": "https://github.com/HaXX0rBunny/APETI/commit/1398ef09c783d242d40dde9ab30b02dbf2123aec"}
        ],
        "collaboration_details": {
            "team_size": 2,
            "my_role": "게임플레이와 시스템 개발",
            "team_roles": [
                "저는 보스의 상태 전환과 충돌 판정, 발사체 풀을 맡았습니다.",
                "팀원은 게임플레이와 콘텐츠를 개발했습니다."
            ],
            "collaboration_tools": [
                "Git",
                "Visual Studio"
            ],
            "team_dynamics": "게임플레이와 보스, 에디터 작업을 Git 브랜치로 나눴습니다. 각자 만든 기능을 C 코드에 합치고 게임 상태에 따라 동작하도록 연결했습니다."
        },
        "technical_challenges": [
            "프레임 시간을 세 구간으로 나눠 발사체 이동과 충돌을 계산했습니다.",
            "발사체와 함정은 개수가 정해진 풀에 돌려보내 재사용했습니다.",
            "메뉴에서 플레이와 보스전으로 넘어가고, 결과에 따라 클리어나 게임 오버로 전환하도록 했습니다.",
            "레벨 에디터가 맵을 .lvl 텍스트 파일로 저장하고 읽어 들입니다.",
            "게임 상태에 진입할 때 사운드 핸들을 만들고 상태가 끝날 때 해제했습니다."
        ],
        "troubleshooting": {
            "projectile_timestep": {
                "problem": "60Hz에서 발사체가 느려졌고 한 프레임이 10ms보다 짧아지면 아예 멈췄습니다.",
                "root_cause": "프레임 시간을 0.01초로 나눈 뒤 소수점을 버렸습니다. 120Hz에서는 한 프레임이 약 0.008초여서 업데이트 횟수가 0이 됐습니다.",
                "solution": "bullet.c의 반복문을 프레임마다 세 번 실행하도록 바꿨습니다. 매번 프레임 시간의 3분의 1(dt / 3)만큼 이동을 계산한 뒤 충돌을 검사했습니다.",
                "result": "프레임 간격이 10ms보다 짧을 때도 발사체가 움직입니다.",
                "title": "120Hz에서 멈추던 발사체"
            },
            "enemy_patrol_collision": {
                "problem": "순찰하던 적이 벽에 파고들거나 발판 끝을 넘어선 뒤에야 방향을 바꿨습니다.",
                "root_cause": "이동할 수 없는 위치에서 속도만 반대로 바꿔 다음 프레임도 잘못된 위치에서 시작했습니다.",
                "solution": "이동 전 위치를 저장해 두고, 벽에 닿거나 발밑에 지면이 없으면 그 위치로 돌아간 다음 방향을 바꿨습니다.",
                "result": "이제 적은 마지막으로 발을 디딜 수 있던 지점에서 돌아섭니다.",
                "title": "벽과 발판 끝에서 적이 돌아서는 위치"
            },
            "sound_lifetime": {
                "problem": "화면이 바뀔 때 같은 사운드 핸들을 두 번 해제하거나 해제하지 않고 넘어가는 경우가 있었습니다.",
                "root_cause": "버튼 콜백과 GameOver_exit, 각 상태의 종료 함수에 해제 코드가 흩어져 있었습니다.",
                "solution": "버튼 콜백에서 중복 코드를 빼고 각 상태의 종료 함수에 해제 코드를 모았습니다.",
                "result": "이제 메뉴와 플레이 화면은 각각 종료될 때 자신이 사용한 사운드만 해제합니다.",
                "title": "화면 전환 때 사운드를 두 번 해제하던 문제"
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
        "downloadLabel": "Windows 설치 파일",
        "subtitle": "2D 액션 플랫포머, 보스 러시 프로토타입"
    },
    "3": {
        "team_label": "팀 프로젝트, 4명",
        "scope_label": "게임 프로젝트",
        "my_role": "UI 개발과 게임 상태 연동",
        "byline": "UI 개발 / 4인 팀",
        "description": "상점과 전투 HUD를 만들었습니다. 아이템을 클릭하면 조준 상태까지 바뀌어, 전투 코드에서 HUD 영역의 클릭을 제외했습니다.",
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
        "downloadLabel": "Windows 설치 파일",
        "subtitle": "2D 턴제 포격 게임"
    },
    "4": {
        "team_label": "팀 프로젝트, 3~4명",
        "scope_label": "에디터, 렌더링, 게임 실행",
        "my_role": "엔진과 게임플레이 개발",
        "byline": "크래프톤 정글 게임테크랩 3기 / 14주, 3~4인 팀",
        "cardSummary": "벽돌 깨기 게임의 충돌 처리부터 시작해 3D 장면 편집과 실시간 그림자를 구현했습니다. 캐릭터에 FBX 애니메이션을 연결하고 충돌체 편집기를 만들었습니다. 마지막 팀 게임 Cyber Runner에서는 전투 UI와 장면 전환을 맡았습니다.",
        "description": "14주 동안 팀을 바꿔 가며 DirectX 11 렌더러와 에디터를 개발했습니다. Engine Dive에서는 Windows 빌드를, Cyber Runner에서는 전투 UI와 비동기 장면 전환을 맡았습니다.",
        "title": "C++ 게임 엔진 개발",
        "coverAlt": "캐릭터의 뼈대에 맞춰 충돌체를 배치하는 물리 에셋 편집기",
        "coverLabel": "C++ 자체 엔진",
        "collaboration_details": {
            "team_size": "주차별 3~4명",
            "my_role": "엔진과 게임플레이 개발",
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
                "title": "C++ 게임 엔진 개발"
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
        "subtitle": "C++ 게임 엔진 개발",
        "highlights": [
            { "label": "모델 로딩", "href": "gametechlab.html#week04/evidence" },
            { "label": "스키닝", "href": "gametechlab.html#week10/evidence" },
            { "label": "장면 전환", "href": "gametechlab.html#week14/troubleshooting" }
        ]
    },
    "5": {
        "team_label": "3인 팀",
        "scope_label": "Fab 출시",
        "my_role": "팀장, 동작 분석, GPU 변형, 편집 도구",
        "subtitle": "애니메이션 과장 변형 플러그인",
        "byline": "팀장 / 3인 팀 / Fab 출시",
        "description": "주먹을 뻗는 순간을 찾아 팔을 길게 늘리는 동작 분석기와 GPU 변형 기능을 만들었습니다. 팀장으로서 데모에 담을 연출을 고르고 일정을 조율했습니다.",
        "highlights": [{ "label": "팀장 역할", "href": "overanimation.html#contribution" }],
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
        "description": "요새를 호위하는 동안 내 체력과 요새의 체력을 함께 볼 수 있도록 HUD를 만들었습니다. 적의 공격을 끊었는데도 피해를 입던 문제는 경직이 시작될 때 피해 타이머를 취소해 고쳤습니다.",
        "highlights": [{ "label": "피격 반응", "href": "recycle.html#combat" }],
        "coverAlt": "사막의 보행 요새와 Recycle 게임플레이",
        "downloadLabel": "itch.io"
    }
};
