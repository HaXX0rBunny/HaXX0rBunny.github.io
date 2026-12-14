const PORTFOLIO_I18N = {
    en: {
        recycle: {
            "metaDescription": "Recycle is a three-person Unreal Engine game about escorting a moving fortress. I worked on the HUD, controls and hit reactions.",
            "pageTitle": "Recycle | Gameplay, HUD and input",
            role: "Combat feedback, HUD and controls",
            intro: "In Recycle, you escort a moving fortress and recruit fallen enemies. I built the HUD and menus and programmed how enemies react to hits. Our team of three submitted a Windows build to the jam.",
            "build": "Play the Windows build",
            "entry": "Jam entry",
            "team": "3 people",
            "periodLabel": "Period",
            "period": "November 2026",
            "videoLabel": "Play Recycle gameplay video",
            "videoCaption": "The still shows the route and equipment display during development.",
            "navLabel": "Recycle sections",
            "navHud": "HUD and minimap",
            "navMenus": "Menus and input",
            "navCombat": "Hit reactions",
            "navTeam": "Team and release",
            scopeIntro: "My teammates handled fortress movement, enemy behavior and recovery. I wrote the transition between combat and maintenance, along with gamepad controls, supply rules and aim assist.",
            "hudTitle": "HUD and minimap",
            "hudIntro": "I put both health gauges next to the route on the left so players could check the fortress and their own health at a glance. Equipment and ammunition sit on the right.",
            "imageHint": "Select a screenshot to compare the keyboard and gamepad layouts.",
            "openImage": "View screenshot at full size",
            "hudAlt": "Recycle gameplay HUD with health and minimap at left and gamepad weapon prompts at right",
            "hudCaption": "Gamepad controls in combat",
            "statusTitle": "Health and navigation",
            "mapExample": "Try a 90° camera turn",
            "statusBody": "The circular minimap turns with the camera. It marks allies, enemies and the fortress. When the fortress goes off the map, its marker stays on the rim. Separate sections of the route show how far the fortress has traveled and how far it has left to go.",
            "weaponTitle": "Weapon and ammunition display",
            "weaponBody": "Switching weapons changes the icon and highlights the selected slot. The display separates the loaded rounds from spare magazines. Material parameters track the current weapon and reload state.",
            "statusAlt": "Close view of the health gauges and minimap from the gameplay screenshot",
            "statusCaption": "Health gauges, fortress route and map markers.",
            "weaponAlt": "Close view of the equipped weapon, magazine and gamepad weapon slots",
            "weaponCaption": "Equipped weapon, loaded magazine and reserve magazines.",
            "hudStateTitle": "Keeping the display in step with gameplay",
            "hudStateBody": "The health bar briefly shows how much health the player just lost. Gameplay objects store the actual health and ammo counts. My C++ widget reads those values, updates the ammo text and sends the display parameters to the UMG materials.",
            "routeAlt": "Keyboard HUD showing the convoy route progress and weapon display",
            "routeCaption": "The arc above the keyboard HUD tracks the fortress along its route.",
            "hudCodeTitle": "Ammunition material update",
            "menuTitle": "Menus, gamepad input and language",
            "menuIntro": "I laid out the title, pause, settings and results screens in Widget Blueprint. C++ handles screen changes, focus, input modes and applying the settings.",
            "titleAlt": "Recycle title screen with gamepad confirm and back prompts",
            "titleCaption": "Title screen with gamepad navigation, confirm and back prompts.",
            "pauseAlt": "Recycle pause menu over the gameplay screen",
            "pauseCaption": "Resume play or return to the title screen from the pause menu.",
            "settingsEnAlt": "English options screen with display, language, vibration and audio settings",
            "settingsEnCaption": "English options with display, language, controller vibration and audio settings.",
            "settingsKoAlt": "Korean settings screen during development",
            "settingsKoCaption": "An earlier version of the settings menu in Korean.",
            "focusTitle": "Returning control to the right place",
            "focusBody": "Opening a menu sends input to the UI and focuses the first button. Moving the mouse over a button moves focus with it. Closing settings returns focus to the menu. Gameplay input resumes only when the player returns to the game.",
            "languageTitle": "Updating prompts when the device or language changes",
            "languageBody": "Switching from the keyboard or mouse to a gamepad changes the button hints, even in a menu that is already open. A local player subsystem tracks the device and looks up the current bindings. The stick also moves the landing marker. English and Korean prompts come from a String Table. Changing language updates existing widgets and saves the choice for the next launch.",
            "cinematicTitle": "Input during cinematics",
            "cinematicBody": "If a player held a key as a cutscene started, the game could keep processing it. I cleared held inputs at the transition and restored control when the scene ended. A prompt shows which key to hold to skip.",
            "cinematicAlt": "Fortress cinematic with a hold-to-skip prompt at the lower right",
            "cinematicCaption": "Hold-to-skip prompt in the lower right.",
            "combatTitle": "Weapon hit reactions and explosion knockback",
            "combatIntro": "A hit briefly affects the struck body part while the capsule still controls movement. I varied the stagger by weapon and kept the existing damage, death and recovery rules.",
            "hitAlt": "Infantry reacting to a local hit in a dedicated development test scene",
            "hitCaption": "I used a separate test scene to isolate the hit reaction.",
            "explosionAlt": "Infantry launched into the air by an explosion in a development test scene",
            "explosionCaption": "The same explosion pushes nearby and distant enemies different distances.",
            "reactionTitle": "Returning to animation after a hit",
            "reactionBody": "I start the simulation at the bone that took the hit, using a fallback bone for capsule hits. I fade the physics weight back to zero and restore the collision and animation update settings. If the enemy dies or is collected first, I clear the reaction at that point.",
            "cancelTitle": "A hit could land after the animation stopped",
            "cancelBody": "The melee damage timer could outlast the attack animation. On stagger, I cancel the timer, clear the pending attack and stop the montage and movement. The controller pauses pursuit and attacks until the stagger ends.",
            "blastTitle": "Adjusting knockback after playtesting",
            "blastBody": "After feedback that enemies flew too far, I reduced both horizontal and upward speed. I checked the effect at different distances from the same explosion. Knockback falls off with distance and uses character movement for living enemies or the physics body after death. Damage is calculated separately.",
            "blastCodeTitle": "Distance-based launch calculation",
            "teamTitle": "Merging the team build",
            "teamBody": "I merged my branch in Diversion and resolved conflicts with the team’s code. I fixed the way heavy enemies approached, corrected recovery behavior and stopped gamepad input from interfering with recall. I also adjusted the defaults for waves and maintenance.",
            "releaseBody": "We submitted Recycle to the 2026 Epic AI MegaJam and published our Windows build and gameplay video on itch.io.",
            "checksTitle": "Testing the single-player build",
            "checksBody": "In PIE I tested infantry reactions at different distances from a grenade, interrupted attacks and recovery after death. In both PIE and Standalone I checked that switching devices updated the prompts and that the game remembered the language setting.",
            "sourceTitle": "Implementation files",
            "sourceHud": "HUD state and presentation",
            "sourceInput": "Menu focus and device/language changes",
            "sourceCombat": "Weapon hit handling and temporary physical reaction",
            "back": "Back to selected projects",
            "navFlow": "Combat and maintenance",
            "flowTitle": "Between waves",
            "dayNightTitle": "A day/night cycle tied to combat",
            "dayNightBody": "Defeating the last enemy ends the day’s battle. The light fades into night as maintenance starts. I linked the sun, moon and exposure to these phases. Players can end maintenance early and set off again.",
            "deploymentTitle": "When the fortress sets off",
            "deploymentBody": "I reused the redeployment sequence for the automatic first drop. The fortress waits until the player can move. I also linked the opening, victory and defeat scenes to the menus and restored input after each scene.",
            "pickupTitle": "Which weapon receives an ammunition pickup",
            "pickupBody": "A pickup first supplies the equipped finite-ammo weapon if it has room. Otherwise, it chooses the weapon with the fewest reserve rounds relative to magazine size. I preserved capacity limits and prevented duplicate collection. A valid pickup is consumed even when health or ammunition is already full.",
            "aimTitle": "Aim assist that respects stick input",
            "aimBody": "I added reduced sensitivity near a target and a limit on corrective rotation. A neutral stick does not turn the camera. Steering away from the target disables rotation correction, so the assist does not keep pulling against the player’s input.",
            "drumTitle": "Grenade-launcher rotation and sound",
            "drumBody": "Each successful shot advances the launcher drum by one chamber, with the motion controlled by a Curve. When several weapon representations are visible, only one plays the rotation sound. Switching weapons or ending play stops the rotation and cleans up its audio.",
            "navCode": "Source code",
            "codeTitle": "Source code and original changes",
            "codeIntro": "Each example links to the file as I first added it in Diversion, along with its tests and the original diff.",
            "sampleGauge": "Health-gauge animation",
            "sampleGaugeBody": "The gauge tracks damage trails and flashes independently of the health value.",
            "sampleMinimap": "Minimap projection",
            "sampleMinimapBody": "The minimap converts world positions to camera-relative coordinates and clips the route and markers to the circle.",
            "sampleInterface": "Input device and language changes",
            "sampleInterfaceBody": "Widgets update when the player changes device, language or vibration settings.",
            "sampleAim": "Controller aim-assist calculation",
            "sampleAimBody": "Calculate sensitivity and bounded correction, with explicit behavior for neutral input and steering away from the target.",
            "viewSource": "Source",
            "viewTests": "Tests",
            "viewPatch": "Original diff",
            "downloadCode": "Download source and diffs",
            "sourceCollection": "Four C++ examples and their tests",
            "sourceFlow": "Day/night and departure flow",
            "sourceWeapons": "Supply rules and weapon presentation",
            "sourceAim": "Gamepad aim assist"
        },
        global: {
            siteLangLabel: '한국어',
            siteLangAria: '한국어로 전환',
            langLabelKo: '한국어',
            langLabelEn: 'English',
            themeToDark: 'Dark',
            themeToLight: 'Light',
            themeToDarkAria: 'Switch to dark theme',
            themeToLightAria: 'Switch to light theme',
            playBackgroundVideo: 'Play background video',
            backgroundVideo: 'Background video',
            stopBackgroundVideo: 'Stop background video',
            project: 'Project',
            overview: 'Overview',
            techStack: 'Tech Stack',
            viewDetails: 'View Details',
            downloadDemo: 'Download Demo',
            downloadProject: 'Download Project',
            challenge: 'Technical Challenges',
            solution: 'Solution',
            rootCause: 'Root Cause',
            result: 'Result',
            totalDuration: 'Total Duration',
            weeksPrefix: 'Week',
            teamOverview: 'Team Overview',
            myRole: 'My Role',
            hudItems: 'Item slots and selection',
            hudAngle: 'Current and previous aiming angles',
            hudGauges: 'Movement and power gauges',
            teamDynamics: 'Team Dynamics',
            teamComposition: 'Team Composition',
            collaborationTools: 'Collaboration Tools',
            teamSize: 'Team Size',
            soloDevelopment: 'Solo Development',
            projectType: 'Project Type',
            scope: 'Scope',
            timeConstraint: 'Time Constraint',
            selfManagedAspects: 'Self-Managed Aspects',
            navHome: 'Home',
            backToPortfolio: 'Back to portfolio',
            portfolio: 'Portfolio',
            developmentTimeline: 'Development Timeline',
            systemFlow: 'System flow',
            assignment: 'Assignment',
            primaryStack: 'Primary stack',
            resultTitle: 'Result',
            evidenceStatus: "Notes",
            commitDerivedCases: 'Engineering problem solving',
            openWeekPrefix: 'Open Week ',
            prepareDemoVideo: 'Prepare demo video',
            preparingDemoProject: '{title} preparing a demo project video',
            placeholder: {
                videoLabel: 'VIDEO'
            },
            problem: 'Problem',
            solution: 'Solution',
            rootCause: 'Root Cause',
            result: 'Result',
            collaborationHeader: {
                overview: 'Project Overview'
            },
            timelineLabel: 'Development Timeline',
            totalDurationLabel: 'Total Duration'
        },
        index: {
            skip: "Skip to content",
            university: "Gyeongsang National University",
            degree: "Computer Science and Engineering",
            digipen: "Game programming, Busan",
            jungle: "Game Tech Lab, third cohort",
            fabLink: "View on Fab",
            controller: "Gamepad",
            keyboard: "Keyboard",
            impostor: "Impostor",
            mesh: "Full mesh",
            editor: "Editor",
            deformed: "After",
            original: "Before",
            cover: "Cover",
            screens: "screens",
            enlarge: "Enlarge preview",
            fullSize: "Open original in a new tab",
            previousImage: "Previous image",
            nextImage: "Next image",
            compare: "Compare poses",
            poseHint: "Pick a frame and drag the divider. Watch how the silhouette of the green character’s arm changes.",
            pose1: "Frame 1, forward swing",
            pose2: "Frame 2, low sweep",
            pose3: "Frame 3, airborne",
            pose4: "Frame 4, rising swing",
            originalShare: "Percentage of original image on the left",
            compareCode: "Compare code",
            yawTitle: "How the minimap follows the camera",
            yawText: "The target is 100 cm to the right, on the edge of this 100 cm map. Turn the camera 90° to the right and the marker moves to the top. The target stays put.",
            yawLegend: "Camera angle",
            yawFront: "Facing forward",
            yawRight: "Turn right",
            yawTest: "View the rotation test",
            storeTitle: "The combat HUD still showed the old inventory",
            storeBody: "I updated the combat slots when a purchase went through. Clicking a slot now selects the corresponding skill.",
            storeChange: "Store and combat UI changes",
            storeInput: "Switching to click selection",
            buy: "Buy an item",
            refresh: "Update the slot",
            selectSkill: "Select a skill",
            comparison: "Compare four poses",
            codeSamples: "C++ samples",
            reelSeek: "Video position in seconds",
            reelRole: "Movement and time control",
            editorNote: "Week 12 / Particle editor in our C++ engine",
            timeScope: "Frame time for 50,000 apples (HUD)",
            atlasLink: "Camera fix",
            atlasMap: "Select from the grids",
            atlasBefore: "Before",
            atlasAfter: "After",
            atlasDirection: "Tile number",
            atlasReset: "Reset",
            atlasCompare: "Both images show the same tile number. Move the slider to compare another tile before and after the camera fix.",
            atlasOccupancy: "Apple coverage",
            atlasError: "The comparison could not load. See the original images below.",
            weeks: "14 weeks",
            originalNote: "Four poses from the original clip",
            deformedNote: "Four poses with GPU deformation",
            swingHint: "Drag to compare the original pose on the left with the effect on the right.",
            meshNote: "Full mesh / 10,725 draw calls / 6.62 ms",
            impostorNote: "Impostor / 2 draw calls / 3.21 ms",
            keyboardNote: "Keyboard prompts and route progress",
            controllerNote: "Gamepad prompts and minimap",
            hud: "Explore the HUD",
            fixes: "HUD click fix",
            edgeCode: "Dodge and rain effects",
            timingFix: "120 Hz fix",
            menu: "Menu",
            playVideo: "Play gameplay video",
            viewProjects: "Explore projects",
            related: "Related projects",
            related_edge: "Movement and dodge animations",
            related_engine: "Rendering 50,000 objects",
            related_motion: "Compare four poses",
            related_map: "Minimap projection in C++",
            related_store: "From store inventory to combat HUD",
            related_hud: "Keyboard and gamepad HUDs",
            related_boss: "Boss states and frame timing",
            additionalProjects: "DigiPen games",
            skillCoreLink: "Region selection in C++",
            skillToolsLink: "Cutscene input",

            pageTitle: "Cho Sanghyeon | Gameplay and Rendering Programmer",
            pageDescription: "Cho Sanghyeon’s game programming portfolio. Animation tools for Unreal Engine, DirectX 11 rendering and gameplay in C++.",
            navHome: 'Home',
            navProjects: 'Projects',
            navContact: "Education and contact",
            ctaText: "Gameplay and rendering programmer",
            heroDescription: "I started making mods because I wanted to change how characters moved in games I loved. I now work in C++ and Unreal Engine. I led the team of three that built Dynamic OverAnimation and released it on Fab.",
            projectIndexAria: 'Project index',
            projectIndexPlugin: "Animation",
            projectIndexEngine: "Rendering",
            projectIndexGameplay: "Controls",
            projectIndexRecycle: "Game UI",
            featuredProjects: "Selected projects",
            technicalProfile: 'Technical Profile',
            programmingLanguages: 'Programming Languages',
            gameEngines: 'Game Engines',
            graphicsRendering: 'Graphics & Rendering',
            developmentTools: 'Development Tools',
            background: 'Background',
            educationTraining: "Education",
            contact: 'Contact',
            contactTitle: "Contact",
            contactLead: "I’m looking for a game client or engine programming role. You can reach me on LinkedIn.",
            contactFocusLabel: 'Focus',
            contactInterestsLabel: 'Interests',
            contactOnlineTitle: 'Find me online',
            contactBackToTop: 'Back to top',
            contactButtonLinkedIn: 'View profile',
            linkedInUrl: 'https://www.linkedin.com/in/haxxorbunny/?locale=en-US',
            contactButtonGithub: 'View repositories',
            contactSubGithub: 'Source code and project history',
            contactSubLinkedin: 'Career and professional network',
            projectTypeTeam: 'Team',
            projectTypeSolo: 'Solo',
            team: 'Team',
            solo: 'Solo'
        },
        lab: {
            selectedWorkAria: "Selected engine work",
            impostorTitle: "50,000-object rendering comparison",
            impostorSummary: "The scene contains 25,000 whole apples and 25,000 with a bite taken out. Both frame times come from the HUD on the same PC at 1280 × 720, using a Release build with VSync off.",
            resultLink: "View comparison and conditions ↗",
            standaloneTitle: "Run the game outside the editor",
            standaloneSummary: "I converted the game scenes for the Windows build, fixed asset paths and initialized the viewport and back buffer. The game starts at the menu and loads the story scene outside the editor.",
            buildLink: "View runtime captures and implementation ↗",

            pageTitle: "C++ rendering and engine development | Cho Sanghyeon",
            pageDescription: "Over 14 weeks at KRAFTON Jungle, I worked on a C++ engine, from rendering 50,000 objects in DirectX 11 to packaging a Windows game.",
            heroKicker: 'KRAFTON Jungle, Game Tech Lab 3rd',
            heroTitle: "C++ rendering and engine development",
            heroDescription: "I worked on a C++ engine with a new team each week for 14 weeks. In week 5 I wrote the tool and shader that let us render 50,000 apples. In week 9 I made our game run outside the editor.",
            heroScope: 'Project Scope',
            heroScopeValue: 'Engine course, Weeks 1–14',
            heroTeam: 'Team Structure',
            heroTeamValue: '3–4 members per project',
            heroRole: 'Primary Role',
            heroRoleValue: 'Rendering and Windows builds',
            heroStack: 'Core Stack',
            heroStackValue: 'C++, DirectX 11, HLSL',
            heroImageAlt: 'Custom C++ engine particle editor developed during Game Tech Lab',
            heroImageCaption: "Week 12 / Particle editor in our C++ engine",
            developmentRecord: 'Development Record',
            viewsAria: 'Game Tech Lab views',
            weekSelectorAria: 'Select a week',
            detailTabsAria: 'Selected week details',
            explorerHeading: "Engine work by week",
            explorerIntro: "In the first week I worked on the levels and collisions for a brick breaker. Later projects included a particle editor and a standalone Windows build.",
            weekByWeek: 'Week-by-week',
            weekByWeekSub: "My role and code",
            timeline: 'Engine timeline',
            timelineSub: "All 14 weeks",
            roleTab: 'Assignment & Role',
            implTab: 'Implementation',
            evidenceTab: "Results and code",
            troubleTab: "Bug fixes",
            timelineTitle: "14 weeks of engine development",
            timelineIntro: "Select a week to open its project.",
            noscript: 'JavaScript is required to browse the interactive weekly record.',
            footerLabel: "KRAFTON Jungle Game Tech Lab, cohort 3",
            weekLabel: 'Week',
            timelineOpen: 'Open',
            assignmentLabel: 'Assignment',
            myRoleLabel: 'My role',
            implementationFlowAria: 'Implementation flow',
            coreImplementation: 'Core implementation',
            selectedAuthoredCommits: 'Related changes',
            noPublicSourceLink: 'Hub snapshot',
            sourceRecovery: 'Source files pending',
            sourceRecoveryTitle: 'Source recovery is still pending.',
            pendingSourceRecovery: 'Pending source recovery',
            commitDerivedLabel: "Bug fixes",
            evidenceCommit: 'Commit',
            localHistory: 'Local history',
            documentedCases: '{count} {noun}',
            caseSingular: 'case',
            casePlural: 'cases',
            caseLabel: 'Case {number}',
            symptom: 'Symptom',
            rootCause: "Cause",
            fix: 'Fix',
            result: 'Result',
            troubleshootingIntro: "What went wrong and how I fixed it.",
            codeSnapshotAfter: 'Code fix',
            representativeFixAria: 'Representative fix from {file}',
            openEvidenceAria: 'Open full-size image: {stage}',
            method: 'Details',
            testPc: 'Test PC',
            scopeLimits: 'Notes',
            validationDetails: 'Implementation details',
            additionalValues: 'Additional values',
            preservedEvidenceAria: 'Project visuals and runtime records'
        },
        modal: {
            implementationTitle: 'What I built',
            tabOverview: 'Video',
            tabCollaboration: 'Team',
            tabTechnical: 'Code',
            tabChallenges: 'Fixes',
            tabTimeline: 'Timeline',
            close: 'Close',
            backToPortfolio: 'Back to portfolio',
            downloadProject: 'Download Project',
            rolePrefix: 'Role:',
            projectBreadcrumb: 'Projects',
            projectDetails: 'Project Details'
        },
        huntress: {
            home: 'Back to portfolio',
            overview: 'Overview',
            contribution: 'My contribution',
            architecture: 'Architecture',
            troubleshooting: 'Troubleshooting',
            evidence: 'Gameplay & source',
            introTitle: "Shop and combat HUD",
            introSub: "Buying an upgrade changes the inventory and player stats. I kept the battle HUD in sync and separated menu input from camera controls.",
            playerLoop: 'Player loop',
            primaryOwnership: 'Primary ownership',
            coreConstraint: 'Core constraint',
            verifiedWork: 'My implementation',
            verifiedWorkDesc: 'I built the menus, store interface, and combat HUD, connected them to game state, and handled input and draw order.',
            architectureTitle: "Input and drawing order",
            architectureDesc: "I translated pointer input into game events during the engine update, then drew the interface after the game world so the player could read the text.",
            troubleTitle: 'UI problems and fixes',
            troubleDesc: "Shop purchases and combat input",
            evidenceTitle: 'Gameplay and source code',
            sourceLinkLabel: 'Source fork'
        }
    },
    ko: {
        recycle: {
            "metaDescription": "Recycle은 세 명이 Unreal Engine으로 만든 요새 호위 게임입니다. HUD와 조작, 피격 반응을 맡았습니다.",
            "pageTitle": "Recycle | 게임플레이와 HUD, 입력 개발",
            role: "전투 피드백과 HUD, 입력 처리",
            intro: "움직이는 요새를 호위하면서 쓰러진 적을 아군으로 바꾸는 게임입니다. 세 명이 함께 개발해 Windows 빌드로 출품했습니다. 저는 HUD와 메뉴, 피격 반응을 맡았습니다.",
            "build": "Windows 빌드 플레이",
            "entry": "게임잼 출품 페이지",
            "team": "3명",
            "periodLabel": "기간",
            "period": "2026년 11월",
            "videoLabel": "Recycle 플레이 영상 재생",
            "videoCaption": "영상 표지에는 개발 중이던 호위 경로와 장비 표시가 보입니다.",
            "navLabel": "Recycle 페이지 목차",
            "navHud": "HUD와 미니맵",
            "navMenus": "메뉴와 입력",
            "navCombat": "피격 반응",
            "navTeam": "협업과 결과",
            scopeIntro: "팀원들은 요새 이동과 적의 행동, 회수 시스템을 맡았습니다. 저는 전투가 끝나면 정비를 거쳐 다시 출발하는 과정을 구현했습니다. 게임패드 조작과 보급 규칙, 조준 보정도 담당했습니다.",
            "hudTitle": "HUD와 미니맵",
            "hudIntro": "호위 중에는 내 체력과 요새의 체력을 수시로 확인해야 합니다. 두 게이지를 왼쪽 미니맵에 모으고, 오른쪽에는 장착한 무기와 탄약을 표시했습니다.",
            "imageHint": "화면을 누르면 키보드와 게임패드의 조작 안내를 번갈아 볼 수 있습니다.",
            "openImage": "원본 크기로 보기",
            "hudAlt": "왼쪽에 체력과 미니맵, 오른쪽에 탄약과 게임패드 안내가 표시된 Recycle HUD",
            "hudCaption": "게임패드로 전투할 때의 HUD",
            "statusTitle": "체력과 호위 경로",
            "mapExample": "카메라를 90도 돌려 보기",
            "statusBody": "미니맵은 카메라를 따라 회전합니다. 적과 아군, 요새를 구분해 표시하고 요새가 지도 밖으로 나가면 마커를 원 둘레에 남깁니다. 호위 경로는 지나온 구간과 남은 구간으로 나눴습니다.",
            "weaponTitle": "무기와 탄창 표시",
            "weaponBody": "무기를 바꾸면 아이콘과 선택한 슬롯이 함께 바뀝니다. 장전한 탄약과 예비 탄창은 따로 표시하고 탄창을 그리는 머티리얼에 무기 종류와 장전 상태를 전달했습니다.",
            "statusAlt": "게임 화면에서 체력 게이지와 미니맵을 확대한 모습",
            "statusCaption": "체력 게이지, 요새 경로와 지도 마커 확대.",
            "weaponAlt": "현재 무기와 탄창, 게임패드 무기 슬롯을 확대한 모습",
            "weaponCaption": "현재 무기, 장전된 탄약과 예비 탄창 확대.",
            "hudStateTitle": "게임 상태와 표시 연결",
            "hudStateBody": "피해를 입으면 체력 바에 방금 잃은 만큼의 잔상이 잠깐 남습니다. 실제 체력과 탄약 수는 게임 객체가 관리합니다. C++ 위젯에서 이 값을 읽어 탄약 문구를 갱신하고 UMG 머티리얼에 표시할 값을 넘깁니다.",
            "routeAlt": "호위 경로 진행률과 무기 정보가 표시된 키보드 HUD",
            "routeCaption": "키보드 HUD 위쪽의 호는 요새가 이동한 거리를 나타냅니다.",
            "hudCodeTitle": "탄약 머티리얼 갱신 코드",
            "menuTitle": "메뉴, 게임패드 입력과 한영 전환",
            "menuIntro": "타이틀과 일시정지, 설정, 결과 화면은 Widget Blueprint에서 배치했습니다. 화면 전환과 포커스 이동, 입력 모드 변경, 설정 적용은 C++로 구현했습니다.",
            "titleAlt": "게임패드 이동과 확인, 뒤로가기 안내가 있는 Recycle 타이틀 화면",
            "titleCaption": "게임패드 이동과 확인, 뒤로가기 안내를 적용한 타이틀 화면.",
            "pauseAlt": "게임 화면 위에 표시된 Recycle 일시정지 메뉴",
            "pauseCaption": "일시정지 메뉴에서 게임을 이어 하거나 타이틀로 돌아갈 수 있습니다.",
            "settingsEnAlt": "화면과 언어, 게임패드 진동, 오디오 항목이 있는 영어 설정 화면",
            "settingsEnCaption": "화면, 언어, 게임패드 진동과 오디오를 조절하는 영어 설정 화면.",
            "settingsKoAlt": "개발 중 촬영한 한국어 설정 화면",
            "settingsKoCaption": "개발 초기의 한국어 설정 화면",
            "focusTitle": "메뉴를 닫은 뒤 조작이 이어지도록",
            "focusBody": "메뉴를 여는 순간 게임 조작을 막고 첫 버튼에 포커스를 둡니다. 마우스로 다른 버튼을 가리키면 포커스도 따라갑니다. 설정을 닫으면 메뉴로 돌아가고, 계속하기를 눌러야 다시 캐릭터를 조작할 수 있습니다.",
            "languageTitle": "입력 장치와 언어에 맞는 안내",
            "languageBody": "메뉴를 열어 둔 채 키보드에서 게임패드로 바꿔도 버튼 안내가 바로 바뀝니다. 로컬 플레이어의 Subsystem이 마지막에 사용한 장치를 감지해 HUD와 메뉴에 현재 키 설정을 반영합니다. 착지 지점도 스틱으로 옮길 수 있습니다. 한영 문구는 String Table에서 읽고, 언어를 바꾸면 이미 떠 있는 위젯의 안내까지 갱신합니다. 선택한 언어는 다음 실행에도 유지됩니다.",
            "cinematicTitle": "연출 중 입력 처리",
            "cinematicBody": "키를 누른 채로 연출이 시작되면 직전 입력이 남았습니다. 연출을 시작할 때 누르고 있던 키를 해제하고, 끝날 때 캐릭터 조작을 돌려주도록 고쳤습니다. 화면에는 길게 눌러 건너뛰는 방법을 표시했습니다.",
            "cinematicAlt": "오른쪽 아래에 길게 눌러 건너뛰기 안내가 표시된 요새 연출 화면",
            "cinematicCaption": "오른쪽 아래의 건너뛰기 안내",
            "combatTitle": "무기별 피격 반응과 폭발 넉백",
            "combatIntro": "피격된 부위에만 잠시 물리를 적용하고 캐릭터 이동은 계속 캡슐이 담당하도록 했습니다. 경직은 무기마다 다르게 설정하고 기존 피해 처리와 사망, 회수 규칙은 유지했습니다.",
            "hitAlt": "분리된 개발 테스트 장면에서 보병의 국소 피격 반응을 확인하는 모습",
            "hitCaption": "맞은 부위가 어떻게 움직이는지 따로 살펴본 테스트 장면",
            "explosionAlt": "개발 테스트 장면에서 폭발로 보병이 공중으로 밀려나는 모습",
            "explosionCaption": "같은 폭발에서 거리에 따라 달라지는 보병의 밀림 정도",
            "reactionTitle": "피격 후 원래 동작으로 돌아가기",
            "reactionBody": "맞은 본과 그 아래에만 물리를 적용합니다. 캡슐에 맞아 부위를 알 수 없을 때는 대체 본을 씁니다. 물리의 비중을 서서히 줄여 원래 동작으로 돌아오면 충돌과 애니메이션 갱신 설정도 복구합니다. 도중에 사망하거나 회수되면 그때 바로 피격 처리를 끝냅니다.",
            "cancelTitle": "공격 동작이 멈춘 뒤에도 피해가 들어오던 문제",
            "cancelBody": "공격 애니메이션을 멈춰도 근접 피해를 예약한 타이머가 남아 있었습니다. 경직이 시작될 때 타이머와 공격 대기 상태를 해제하고 몽타주와 이동을 멈췄습니다. 경직이 끝나기 전에는 컨트롤러도 추적과 공격을 재개하지 않습니다.",
            "blastTitle": "보병이 너무 멀리 날아간다는 피드백",
            "blastBody": "수평과 수직 속도를 낮춘 뒤 같은 폭발에 가까이 있던 적과 멀리 있던 적을 비교했습니다. 폭발 중심에서 멀수록 덜 밀려납니다. 살아 있을 때는 캐릭터 이동에, 사망한 뒤에는 물리 바디에 속도를 전달합니다. 피해량은 별도로 계산합니다.",
            "blastCodeTitle": "거리별 넉백 계산 코드",
            "teamTitle": "팀 빌드 통합과 출품",
            "teamBody": "Diversion에서 제 브랜치를 팀 코드에 합치며 충돌을 해결했습니다. 중장갑 적이 접근하는 동작과 회수 처리를 고치고, 귀환할 때 게임패드 입력이 겹치는 문제를 수정했습니다. 웨이브와 정비 설정의 기본값도 조정했습니다.",
            "releaseBody": "팀은 2026 Epic AI MegaJam에 Recycle을 출품하고 Windows 빌드와 플레이 영상을 itch.io에 공개했습니다.",
            "checksTitle": "싱글플레이 테스트",
            "checksBody": "PIE에서 보병과 폭발 지점 사이의 거리를 바꿔 가며 수류탄 피격 반응을 비교했습니다. 공격이 취소되는지, 사망한 적을 회수할 수 있는지도 확인했습니다. 언어 설정 저장과 입력 장치별 안내 변경은 PIE와 Standalone에서 각각 테스트했습니다.",
            "sourceTitle": "주요 구현 파일",
            "sourceHud": "HUD 상태 연동과 화면 표시",
            "sourceInput": "메뉴 포커스와 장치 및 언어 전환",
            "sourceCombat": "무기 피격 처리와 임시 물리 반응",
            "back": "대표 프로젝트로 돌아가기",
            "navFlow": "전투와 정비",
            "flowTitle": "전투가 끝나고 요새가 다시 출발하기까지",
            "dayNightTitle": "전투 진행에 따른 낮과 밤",
            "dayNightBody": "마지막 적을 쓰러뜨리면 해가 지고 밤에는 요새를 정비합니다. 저는 전투 단계에 따라 해와 달의 위치와 화면 노출을 바꾸고, 정비를 일찍 끝내고 출발할 수 있게 했습니다.",
            "deploymentTitle": "요새의 출발 시점",
            "deploymentBody": "기존 재투입 코드를 이용해 첫 투입을 자동화했습니다. 착지 후 플레이어가 조작할 수 있을 때 요새가 출발합니다. 오프닝과 승리, 패배 연출도 메뉴에 연결하고 각 장면이 끝날 때 입력을 복구했습니다.",
            "pickupTitle": "보급 탄약을 받을 무기 선택",
            "pickupBody": "장착 중인 유한 탄약 무기에 여유가 있으면 먼저 지급하고, 그 외에는 탄창 크기 대비 예비탄이 적은 무기를 선택합니다. 최대치를 넘지 않도록 처리하고 같은 보급품을 중복 수집하지 않게 했습니다. 체력이나 탄약이 가득 차 있어도 유효한 보급품은 수집 후 사라지도록 수정했습니다.",
            "aimTitle": "스틱 입력을 따르는 조준 보정",
            "aimBody": "표적 근처에서는 감도를 낮추고, 조준을 보정하는 회전량에는 상한을 뒀습니다. 스틱이 중립이면 카메라가 저절로 움직이지 않고, 표적 반대 방향으로 입력하면 회전 보정을 꺼 플레이어의 조작을 방해하지 않도록 했습니다.",
            "drumTitle": "유탄 발사기의 회전과 사운드",
            "drumBody": "발사에 성공하면 드럼이 한 칸 회전하고, 움직임은 Curve로 조절하도록 했습니다. 무기 표시가 여러 개여도 회전 소리는 한 곳에서만 재생합니다. 무기를 바꾸거나 플레이가 끝날 때는 진행 중인 회전과 오디오를 정리했습니다.",
            "navCode": "소스 코드",
            "codeTitle": "소스 코드와 원본 변경 내역",
            "codeIntro": "각 파일을 Diversion에 처음 추가했을 때의 코드입니다. 테스트와 당시 변경 내역을 함께 볼 수 있습니다.",
            "sampleGauge": "체력 게이지 애니메이션",
            "sampleGaugeBody": "실제 체력과 별도로 게이지가 차는 양, 피해 잔상, 피격 시 깜빡임을 계산합니다.",
            "sampleMinimap": "미니맵 좌표 계산",
            "sampleMinimapBody": "월드 좌표를 카메라 기준으로 바꿔 원형 미니맵 안에 마커와 경로를 그립니다.",
            "sampleInterface": "입력 장치와 언어 전환",
            "sampleInterfaceBody": "사용 중인 장치나 언어, 진동 설정이 바뀌면 위젯에 알립니다.",
            "sampleAim": "게임패드 조준 보정 계산",
            "sampleAimBody": "감도와 제한된 회전 보정량을 계산하고, 중립 입력이나 표적 반대 방향 입력을 구분합니다.",
            "viewSource": "소스 보기",
            "viewTests": "테스트 보기",
            "viewPatch": "원본 diff",
            "downloadCode": "소스와 변경 내역 다운로드",
            "sourceCollection": "C++ 예제 4개와 테스트 보기",
            "sourceFlow": "낮과 밤, 출발 흐름",
            "sourceWeapons": "보급 규칙과 무기 연출",
            "sourceAim": "게임패드 조준 보정"
        },
        global: {
            siteLangLabel: 'English',
            siteLangAria: '영어로 전환',
            langLabelKo: '한국어',
            langLabelEn: 'English',
            themeToDark: '다크',
            themeToLight: '라이트',
            themeToDarkAria: '다크 테마로 전환',
            themeToLightAria: '라이트 테마로 전환',
            playBackgroundVideo: '배경 영상 재생',
            backgroundVideo: '배경 영상',
            stopBackgroundVideo: '배경 영상 정지',
            project: '프로젝트',
            overview: '개요',
            techStack: '기술 스택',
            viewDetails: '상세 보기',
            downloadDemo: '다운로드',
            downloadProject: '프로젝트 다운로드',
            challenge: '기술적 과제',
            solution: '해결',
            rootCause: '원인',
            result: '결과',
            totalDuration: '총 기간',
            weeksPrefix: '주차',
            teamOverview: '팀 개요',
            myRole: '담당 역할',
            hudItems: '아이템 슬롯과 선택',
            hudAngle: '현재 조준 각도와 이전 발사 각도',
            hudGauges: '이동량과 발사 세기 게이지',
            teamDynamics: '팀 운영',
            teamComposition: '팀 구성',
            collaborationTools: '협업 도구',
            teamSize: '팀 규모',
            soloDevelopment: '개인 작업',
            projectType: '프로젝트 유형',
            scope: '범위',
            timeConstraint: '일정 제약',
            selfManagedAspects: '직접 담당',
            navHome: '홈',
            backToPortfolio: '포트폴리오로 돌아가기',
            portfolio: '포트폴리오',
            developmentTimeline: '개발 타임라인',
            systemFlow: '동작 흐름',
            assignment: '과제',
            primaryStack: '핵심 스택',
            resultTitle: '결과',
            evidenceStatus: "작업 기록",
            commitDerivedCases: '엔지니어링 문제 해결',
            openWeekPrefix: '주차 ',
            prepareDemoVideo: '데모 영상을 준비 중',
            preparingDemoProject: '{title} 데모 영상을 준비 중입니다',
            placeholder: {
                videoLabel: '비디오'
            },
            problem: '문제',
            solution: '해결',
            rootCause: '원인',
            result: '결과',
            collaborationHeader: {
                overview: '프로젝트 개요'
            },
            timelineLabel: '개발 타임라인',
            totalDurationLabel: '총 소요 기간'
        },
        index: {
            skip: "본문으로 이동",
            university: "경상대학교",
            degree: "컴퓨터과학 전공",
            digipen: "부산 게임 프로그래밍 과정 1기",
            jungle: "게임테크랩 3기",
            fabLink: "Fab 제품 페이지",
            controller: "게임패드 HUD",
            keyboard: "키보드 HUD",
            impostor: "임포스터",
            mesh: "원본 메시",
            editor: "에디터",
            deformed: "변형 적용",
            original: "원본 동작",
            cover: "대표 이미지",
            screens: "화면 선택",
            enlarge: "이미지 크게 보기",
            fullSize: "새 탭에서 원본 보기",
            previousImage: "이전 이미지",
            nextImage: "다음 이미지",
            compare: "동작 비교",
            poseHint: "장면을 고르고 경계선을 좌우로 움직여 보세요. 초록색 캐릭터의 팔이 움직이는 방향으로 메시가 늘어납니다.",
            pose1: "첫 번째 장면, 앞으로 뻗는 동작",
            pose2: "두 번째 장면, 낮게 휘두르는 동작",
            pose3: "세 번째 장면, 공중 동작",
            pose4: "네 번째 장면, 팔을 들어 올리는 동작",
            originalShare: "왼쪽 원본 비율",
            compareCode: "수정 전후 코드 비교",
            yawTitle: "카메라를 돌릴 때 미니맵의 변화",
            yawText: "반경 100cm인 지도에서 오른쪽으로 100cm 떨어진 목표물은 원의 오른쪽 끝에 표시됩니다. 카메라만 오른쪽으로 90도 돌리면 같은 목표물이 지도 위쪽에 보입니다.",
            yawLegend: "카메라 방향",
            yawFront: "처음 방향",
            yawRight: "오른쪽 회전",
            yawTest: "회전 테스트 코드 보기",
            storeTitle: "구매 후에도 바뀌지 않던 전투 슬롯",
            storeBody: "아이템을 사면 인벤토리만 바뀌고 전투 HUD에는 이전 아이템이 남았습니다. 구매할 때 전투 슬롯도 갱신하고, 슬롯을 클릭해 스킬을 선택할 수 있게 고쳤습니다.",
            storeChange: "상점과 전투 UI 수정 코드",
            storeInput: "클릭으로 선택 방식을 바꾼 코드",
            buy: "상점에서 구매",
            refresh: "전투 슬롯 갱신",
            selectSkill: "클릭으로 스킬 선택",
            comparison: "동작 4개 비교",
            codeSamples: "C++ 예제",
            reelSeek: "영상 재생 위치(초)",
            reelRole: "캐릭터 조작과 시간 제어",
            editorNote: "12주차 / 팀에서 만든 C++ 엔진의 파티클 편집기",
            timeScope: "사과 5만 개 장면의 프레임 시간 (HUD 기준)",
            atlasLink: "카메라 수정 전후",
            atlasMap: "원본에서 직접 선택",
            atlasBefore: "수정 전",
            atlasAfter: "수정 후",
            atlasDirection: "타일 번호",
            atlasReset: "초기화",
            atlasCompare: "슬라이더를 움직이면 수정 전후 원본에서 같은 번호의 타일을 나란히 볼 수 있습니다.",
            atlasOccupancy: "사과가 차지한 비율",
            atlasError: "비교 화면을 불러오지 못했습니다. 아래에서 원본 이미지를 확인할 수 있습니다.",
            weeks: "14주 개발 기록",
            originalNote: "원본 애니메이션에서 고른 네 장면",
            deformedNote: "GPU 변형을 적용한 네 장면",
            swingHint: "경계선을 움직이면 같은 자세에서 팔이 얼마나 늘어나는지 볼 수 있습니다.",
            meshNote: "원본 메시 / 드로 콜 10,725회 / 6.62ms",
            impostorNote: "임포스터 / 드로 콜 2회 / 3.21ms",
            keyboardNote: "키보드 입력에 맞춘 HUD와 요새의 이동 경로",
            controllerNote: "게임패드로 전환했을 때의 버튼 안내와 미니맵",
            hud: "HUD 보기",
            fixes: "클릭 처리 수정",
            edgeCode: "회피와 비 연출 구현",
            timingFix: "120Hz 오류 수정",
            menu: "메뉴",
            playVideo: "플레이 영상 재생",
            viewProjects: "프로젝트 보기",
            related: "관련 프로젝트",
            related_edge: "캐릭터 이동과 회피 애니메이션",
            related_engine: "오브젝트 5만 개 렌더링 비교",
            related_motion: "동작 네 가지의 변형 전후",
            related_map: "미니맵 좌표 변환과 C++ 코드",
            related_store: "상점 구매와 전투 HUD 연결",
            related_hud: "키보드와 게임패드 HUD 비교",
            related_boss: "보스 상태 전환과 프레임 시간",
            additionalProjects: "DigiPen 팀 프로젝트",
            skillCoreLink: "부위 선택 C++ 코드",
            skillToolsLink: "연출 중 입력 처리",

            pageTitle: "조상현 | 게임플레이와 렌더링 프로그래머",
            pageDescription: "조상현의 게임 프로그래밍 포트폴리오입니다. Unreal Engine 애니메이션 도구와 DirectX 11 렌더링, C++로 만든 게임을 소개합니다.",
            navHome: '홈',
            navProjects: '프로젝트',
            navContact: "학력과 연락처",
            ctaText: "게임플레이와 렌더링 프로그래머 조상현",
            heroDescription: "좋아하는 게임 속 캐릭터의 움직임을 바꿔 보고 싶어 모드를 만들기 시작했습니다. 지금은 C++과 Unreal Engine으로 캐릭터 조작과 애니메이션을 개발합니다. 세 명이 함께 만든 플러그인 Dynamic OverAnimation에서는 팀장을 맡아 Fab 출시까지 이끌었습니다.",
            projectIndexAria: '프로젝트 바로가기',
            projectIndexPlugin: "애니메이션",
            projectIndexEngine: "렌더링",
            projectIndexGameplay: "캐릭터 조작",
            projectIndexRecycle: "게임 UI",
            featuredProjects: "대표 프로젝트",
            technicalProfile: '기술 프로필',
            programmingLanguages: '프로그래밍 언어',
            gameEngines: '게임 엔진',
            graphicsRendering: '그래픽, 렌더링',
            developmentTools: '개발 도구',
            background: '이력',
            educationTraining: "학력과 교육",
            contact: '연락',
            contactTitle: "연락처",
            contactLead: "게임 클라이언트와 엔진 개발 직무를 찾고 있습니다. LinkedIn으로 연락 주세요.",
            contactFocusLabel: '주요 기술',
            contactInterestsLabel: '관심 분야',
            contactOnlineTitle: '온라인 채널',
            contactBackToTop: '맨 위로',
            contactButtonLinkedIn: '프로필 보기',
            linkedInUrl: 'https://www.linkedin.com/in/haxxorbunny/',
            contactButtonGithub: '저장소 보기',
            contactSubGithub: '소스 코드와 작업 이력',
            contactSubLinkedin: '학력과 개발 경험',
            projectTypeTeam: '팀',
            projectTypeSolo: '개인',
            team: '팀',
            solo: '개인'
        },
        lab: {
            selectedWorkAria: "대표 엔진 작업",
            impostorTitle: "오브젝트 5만 개 렌더링 비교",
            impostorSummary: "온전한 사과와 한 입 베어 문 사과를 각각 2만 5천 개씩 배치했습니다. 같은 PC에서 Release 빌드를 1280 × 720으로 실행하고 수직 동기화를 끈 상태로 HUD의 프레임 시간을 비교했습니다.",
            resultLink: "비교 화면과 측정 조건 보기 ↗",
            standaloneTitle: "에디터 밖에서 게임 실행하기",
            standaloneSummary: "실행용 장면을 만들고 에셋 경로를 맞춘 뒤 뷰포트와 백 버퍼를 초기화했습니다. Windows 실행 파일에서 메뉴를 거쳐 스토리 장면까지 진입했습니다.",
            buildLink: "실행 화면과 구현 과정 보기 ↗",

            pageTitle: "C++ 렌더링과 엔진 개발 | 조상현",
            pageDescription: "크래프톤 정글 게임테크랩 3기에서 14주 동안 개발한 C++ 엔진입니다. DirectX 11 렌더링과 Windows 독립 실행 빌드를 맡았습니다.",
            heroKicker: 'KRAFTON Jungle, Game Tech Lab 3rd',
            heroTitle: "C++ 렌더링과 엔진 개발",
            heroDescription: "14주 동안 매주 팀을 바꿔 가며 C++ 엔진을 개발했습니다. 5주차에는 사과 5만 개를 그릴 임포스터 생성 도구와 셰이더를 만들었고, 9주차에는 게임을 에디터 없이 실행할 수 있도록 빌드했습니다.",
            heroScope: '프로젝트 범위',
            heroScopeValue: '엔진 제작 과정, 1~14주',
            heroTeam: '팀 구조',
            heroTeamValue: '주차별 3~4명',
            heroRole: '주요 역할',
            heroRoleValue: '렌더링과 Windows 빌드',
            heroStack: '핵심 스택',
            heroStackValue: 'C++, DirectX 11, HLSL',
            heroImageAlt: 'Game Tech Lab 과정에서 개발한 커스텀 C++ 엔진 파티클 에디터',
            heroImageCaption: "12주차 / 팀에서 만든 C++ 엔진의 파티클 편집기",
            developmentRecord: '개발 기록',
            viewsAria: 'Game Tech Lab 보기 방식',
            weekSelectorAria: '주차 선택',
            detailTabsAria: '선택한 주차의 상세 내용',
            explorerHeading: "주차별 엔진 개발",
            explorerIntro: "첫 주에는 벽돌 깨기 게임의 스테이지와 충돌 처리를 맡았습니다. 이후 팀을 옮겨 가며 Windows 빌드와 파티클 편집기를 개발했습니다.",
            weekByWeek: '주차별 보기',
            weekByWeekSub: "담당 작업과 코드",
            timeline: '엔진 개발 흐름',
            timelineSub: "14주 한눈에 보기",
            roleTab: '과제 및 역할',
            implTab: '구현 내용',
            evidenceTab: "결과와 코드",
            troubleTab: "문제 해결",
            timelineTitle: "14주간 만든 엔진과 게임",
            timelineIntro: "주차를 선택하면 해당 작업의 상세 기록이 열립니다.",
            noscript: '주차별 기록을 탐색하려면 JavaScript가 필요합니다.',
            footerLabel: "크래프톤 정글 게임테크랩 3기",
            weekLabel: 'Week',
            timelineOpen: '열기',
            assignmentLabel: '과제',
            myRoleLabel: '담당 역할',
            implementationFlowAria: '구현 흐름',
            coreImplementation: '핵심 구현',
            selectedAuthoredCommits: '관련 변경 기록',
            noPublicSourceLink: '공개 소스 링크 없음',
            sourceRecovery: '소스 파일 대기 중',
            sourceRecoveryTitle: '소스 복구가 아직 진행 중입니다.',
            pendingSourceRecovery: '소스 복구 대기 중',
            commitDerivedLabel: "수정 기록",
            evidenceCommit: '커밋',
            localHistory: '로컬 이력',
            documentedCases: '{count}건',
            caseSingular: '사례',
            casePlural: '사례',
            caseLabel: '사례 {number}',
            symptom: '증상',
            rootCause: "원인",
            fix: '수정',
            result: '결과',
            troubleshootingIntro: "오류가 발생한 조건과 수정한 코드입니다.",
            codeSnapshotAfter: '수정 코드',
            representativeFixAria: '{file}의 대표 수정 코드',
            openEvidenceAria: '원본 이미지 열기: {stage}',
            method: '상세 내용',
            testPc: '테스트 PC',
            scopeLimits: '참고',
            validationDetails: '구현 상세',
            additionalValues: '추가 수치',
            preservedEvidenceAria: '프로젝트 화면과 실행 기록'
        },
        modal: {
            implementationTitle: '제가 맡은 작업',
            tabOverview: '영상',
            tabCollaboration: '팀 작업',
            tabTechnical: '구현',
            tabChallenges: '문제 해결',
            tabTimeline: '일정',
            close: '닫기',
            backToPortfolio: '포트폴리오로 돌아가기',
            downloadProject: '프로젝트 다운로드',
            rolePrefix: '역할:',
            projectBreadcrumb: '프로젝트',
            projectDetails: '프로젝트 상세'
        },
        huntress: {
            home: '포트폴리오로 돌아가기',
            overview: '개요',
            contribution: '기여 내용',
            architecture: '아키텍처',
            troubleshooting: '트러블슈팅',
            evidence: '플레이 화면, 소스',
            introTitle: "상점과 전투 HUD",
            introSub: "상점에서 장비를 바꾸면 인벤토리와 능력치, 전투 HUD를 갱신합니다. 메뉴를 클릭할 때 카메라까지 움직이지 않게 입력을 분리했습니다.",
            playerLoop: '플레이어 루프',
            primaryOwnership: '주요 담당',
            coreConstraint: '핵심 제약',
            verifiedWork: '담당 구현',
            verifiedWorkDesc: '메뉴와 상점, 전투 HUD를 구현하고 게임 상태와 연결했습니다. UI 입력과 전투 조작이 겹치지 않도록 처리하고 화면 출력 순서를 정리했습니다.',
            architectureTitle: "입력 처리와 그리기 순서",
            architectureDesc: "엔진이 한 프레임을 갱신할 때 커서 입력을 게임 이벤트로 바꿉니다. 글자가 배경에 가려지지 않도록 게임 화면을 먼저 그리고 그 위에 UI를 그립니다.",
            troubleTitle: 'UI 문제 해결 과정',
            troubleDesc: "아이템 구매와 전투 입력 처리",
            evidenceTitle: '플레이 화면과 소스 코드',
            sourceLinkLabel: '소스 포크'
        }
    }
};

const PORTFOLIO_LOCALE_STORAGE_KEY = 'portfolio-locale-v2';
let currentLocale = navigator.language.toLowerCase().startsWith('ko') ? 'ko' : 'en';

try {
    currentLocale = localStorage.getItem(PORTFOLIO_LOCALE_STORAGE_KEY) || currentLocale;
} catch (error) {
    console.warn('Could not read the saved language preference.', error);
}

function resolveLocaleValue(locale, keyPath) {
    const [group, ...keys] = keyPath.split('.');
    let value = PORTFOLIO_I18N[locale];
    if (!value) return null;

    if (group && value[group]) {
        value = value[group];
        for (const key of keys) {
            if (!value || typeof value !== 'object') return null;
            value = value[key];
        }
        return typeof value === 'string' ? value : null;
    }
    return null;
}

function getLocale() {
    return currentLocale === 'ko' ? 'ko' : 'en';
}

function setLocale(locale, options = {}) {
    const next = locale === 'ko' ? 'ko' : 'en';
    if (next === currentLocale && !options.force) {
        return;
    }

    currentLocale = next;
    if (options.persist !== false) {
        try {
            localStorage.setItem(PORTFOLIO_LOCALE_STORAGE_KEY, currentLocale);
        } catch (error) {
            console.warn('Locale preference save failed:', error);
        }
    }

    document.documentElement.lang = getLocale() === 'ko' ? 'ko' : 'en';
    applyStaticI18n(document);

    document.dispatchEvent(new CustomEvent('portfolio-locale-changed', {
        detail: { locale: currentLocale }
    }));
}

function getLocalizedLabel(key, fallback = '') {
    return resolveLocaleValue(currentLocale, key)
        || resolveLocaleValue('en', key)
        || fallback
        || key;
}

function applyStaticI18n(root = document) {
    root.querySelectorAll('[data-i18n]').forEach((element) => {
        const key = element.getAttribute('data-i18n');
        const keyValue = getLocalizedLabel(key);
        if (keyValue && keyValue !== key) {
            element.textContent = keyValue;
        }
    });

    root.querySelectorAll('[data-i18n-html]').forEach((element) => {
        const key = element.getAttribute('data-i18n-html');
        const keyValue = getLocalizedLabel(key);
        if (keyValue && keyValue !== key) {
            element.innerHTML = keyValue;
        }
    });

    root.querySelectorAll('[data-i18n-attr-aria-label]').forEach((element) => {
        const key = element.getAttribute('data-i18n-attr-aria-label');
        const keyValue = getLocalizedLabel(key);
        if (keyValue && keyValue !== key) {
            element.setAttribute('aria-label', keyValue);
        }
    });

    root.querySelectorAll('[data-i18n-attr-title]').forEach((element) => {
        const key = element.getAttribute('data-i18n-attr-title');
        const keyValue = getLocalizedLabel(key);
        if (keyValue && keyValue !== key) {
            element.setAttribute('title', keyValue);
        }
    });

    root.querySelectorAll('[data-i18n-attr-alt]').forEach((element) => {
        const key = element.getAttribute('data-i18n-attr-alt');
        const keyValue = getLocalizedLabel(key);
        if (keyValue && keyValue !== key) {
            element.setAttribute('alt', keyValue);
        }
    });

    root.querySelectorAll('[data-i18n-attr-content]').forEach((element) => {
        const key = element.getAttribute('data-i18n-attr-content');
        const keyValue = getLocalizedLabel(key);
        if (keyValue && keyValue !== key) {
            element.setAttribute('content', keyValue);
        }
    });

    root.querySelectorAll('[data-i18n-attr-href]').forEach((element) => {
        const key = element.getAttribute('data-i18n-attr-href');
        const keyValue = getLocalizedLabel(key);
        if (keyValue && keyValue !== key) {
            element.setAttribute('href', keyValue);
        }
    });
}

function updateLanguageButton(button) {
    if (!button) return;

    if (getLocale() === 'en') {
        button.textContent = getLocalizedLabel('global.siteLangLabel');
        button.setAttribute('aria-label', getLocalizedLabel('global.siteLangAria'));
    } else {
        button.textContent = getLocalizedLabel('global.langLabelEn');
        button.setAttribute('aria-label', getLocalizedLabel('global.siteLangAria'));
    }
}

function toggleLocale() {
    setLocale(getLocale() === 'en' ? 'ko' : 'en');
}

function initializeLocaleToggle(toggleId) {
    const languageToggle = document.getElementById(toggleId);
    updateLanguageButton(languageToggle);
    if (languageToggle && !languageToggle.dataset.portfolioLocaleBound) {
        languageToggle.addEventListener('click', () => toggleLocale());
        languageToggle.dataset.portfolioLocaleBound = 'true';
    }
    applyStaticI18n(document);
}

window.PortfolioI18n = {
    getLocale,
    setLocale,
    getLocalizedLabel,
    applyStaticI18n,
    initializeLocaleToggle,
    toggleLocale,
    updateLanguageButton,
    t: getLocalizedLabel
};

if (typeof document !== 'undefined') {
    applyStaticI18n(document);
}
