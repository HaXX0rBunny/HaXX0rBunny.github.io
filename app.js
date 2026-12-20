
const icons = {
    github: '<svg viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>',
    steam: '<svg viewBox="0 0 24 24"><path d="M21.644 14.508c-.149-.785-1.03-2.924-4.225-4.888-2.585-1.59-4.269-1.555-4.269-1.555-.164.004-.325.021-.482.046l-4.102-5.959c.287-.583.435-1.218.435-1.852 0-2.376-1.925-4.3-4.301-4.3s-4.301 1.924-4.301 4.3c0 2.298 1.802 4.167 4.07 4.288l2.906 4.218c-.896 1.353-1.272 2.927-1.023 4.439.467 2.835 3.149 4.8 5.986 4.39 1.166-.169 2.213-.717 3.027-1.517l1.011 1.47 1.859-1.278-1.428-2.074c1.171-1.615 1.432-3.235 1.487-3.951.082-1.066.368-1.597 1.271-2.581 1.096-1.192 1.93-1.691 2.08-1.78l-4.288-6.191c.08.069.96 1.096 1.637 2.126.791 1.205 2.162 2.766 2.647 3.141zM4.7 6.1c-1.325 0-2.4-1.075-2.4-2.4s1.075-2.4 2.4-2.4 2.4 1.075 2.4 2.4-1.075 2.4-2.4 2.4zm10.742 13.918c-1.678.242-3.264-.92-3.506-2.597-.104-.716.096-1.411.493-1.983l-2.046-2.973c-.156.037-.315.057-.474.057-1.151 0-2.083-.933-2.083-2.083 0-1.151.932-2.083 2.083-2.083 1.15 0 2.083.932 2.083 2.083 0 .16-.02.318-.057.474l2.973 2.046c.573-.397 1.267-.597 1.983-.493 1.676.242 2.839 1.828 2.597 3.506-.242 1.678-1.83 2.839-3.507 2.597z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>',
    default: '<svg viewBox="0 0 24 24"><path d="M14 0l-6 13h-4v2h2.571l5.429 9 6-13h4v-2h-2.571l-5.429-9zM6 13h-4v2h4v-2zm12 0h-4v2h4v-2z"/></svg>'
};

const projectsData = {
    "1": {
        "title": "Edge Drive",
        "subtitle": "3D action game with time control",
        "project_type": "team",
        "is_team_project": true,
        "team_size": 3,
        "my_role": "Team lead, player controls and stages",
        "technologies": [
            "Unreal Engine 5.4",
            "C++",
            "Blueprint"
        ],
        "byline": "Team lead / Final team of 3",
        "cardSummary": "I wrote the movement, dodge and camera controls in C++. A Blueprint scales the Niagara raindrops as time slows down.",
        "description": "I led the team and built the stages and player character for this 3D action game. I used Motion Matching for movement and Blueprint to control time and rain.",
        "videoUrl": "https://www.youtube.com/embed/264Wfi25UOU",
        "poster": "Assets/images/edgedrive-gameplay.jpg",
        "links": {
            "github": "https://github.com/Team-Illegal-Design-Club/EdgeDrive",
            "youtube": "https://youtube.com/watch?v=264Wfi25UOU"
        },
        "collaboration_details": {
            "team_size": "Final team of 3",
            "my_role": "Team lead, player controls and stages",
            "team_roles": [
                "I led the team, built the stages and programmed the character, animation transitions, time control and rain.",
                "One teammate handled the effects, sound and UI.",
                "Another wrote the enemy AI."
            ],
            "collaboration_tools": [
                "Git",
                "GitHub Projects",
                "Google Drive"
            ],
            "team_heading": "Planning the work one day at a time",
            "team_dynamics": "After planning, we were briefly short-handed. A teammate joined remotely, but some tasks still ran late. I split weekly goals into daily tasks to catch delays sooner. I led short daily check-ins using GitHub Projects, tracking boss pattern design and balancing separately. We reassigned work and set priorities each week. We also revised the plan to put 2D quick-time events in the boss fight instead of a separate running stage.",
            "team_issues": [
                { "label": "Boss pattern design", "href": "https://github.com/Team-Illegal-Design-Club/EdgeDrive/issues/2" },
                { "label": "Boss pattern balancing", "href": "https://github.com/Team-Illegal-Design-Club/EdgeDrive/issues/3" }
            ],
            "stage_plan": [["First plan", "Training → 2D running stage → 3D boss fight"], ["New plan", "Training → 3D boss fight with 2D quick-time events"]]
        },
        "technical_challenges": [
            "I handled camera input in EDHeroComponent. In EDMovementComponent, I used the camera’s forward and right vectors to calculate the dodge direction, including diagonals.",
            "While locked on, I picked a forward, backward, left or right montage based on the stronger input axis. With no movement input, I played the backward dodge. Without lock-on, I played the forward montage.",
            "TimeManipulater_BP sets the game speed with SetGlobalTimeDilation. I used GetRealTimeSeconds to measure elapsed time even when the game slowed down.",
            "In Rain_BP, Rain_Delation uses VInterpTo to ease the raindrops toward their new size. Niagara reads that value through Max Scale Factor."
        ],
        "troubleshooting": {
            "packaging_references": {
                "title": "A project rename broke packaging",
                "problem": "The team could no longer package a playable build.",
                "root_cause": "We renamed the .uproject file outside the editor, leaving references to its old name.",
                "solution": "I followed the file paths in the build log, restored the original name and repaired the references.",
                "result": "Once the build worked again, I proposed a shared rule for tracking project settings in Git."
            }
        },
        "development_timeline": null,
        "downloadLink": "https://drive.google.com/file/d/1XqZQiWAvwnG1kajS_e9Vc4t5MeMhALR_/view?usp=sharing",
        "team_label": "Final team of 3, Dec 2024 – Feb 2025",
        "scope_label": "Gameplay",
        "source_note": "Watch the rain when the player slows time. I interpolated the drop size in Blueprint and sent it to Niagara.",
        "highlights": [
            {
                "label": "Dodge direction in C++",
                "href": "https://github.com/Team-Illegal-Design-Club/EdgeDrive/blob/e25b7311bbf91549adf66f4bdd509395c2c710b8/Source/EdgeDrive/EDMovementComponent.cpp#L223-L258"
            },
            {
                "label": "Montage selection",
                "href": "https://github.com/Team-Illegal-Design-Club/EdgeDrive/blob/e25b7311bbf91549adf66f4bdd509395c2c710b8/Source/EdgeDrive/EDMovementComponent.cpp#L8-L44"
            },
            {
                "label": "Time control and rain effects",
            "href": "https://github.com/HaXX0rBunny/HaXX0rBunny.github.io/blob/main/docs/edgedrive-blueprint.md"
            },
            {
                "label": "Original dodge commit",
            "href": "https://github.com/Team-Illegal-Design-Club/EdgeDrive/commit/ce2bf0be903f927edf5e907f703082aaa45ebb3e"
            },
            {
                "label": "Published character and input assets",
                "href": "https://github.com/Team-Illegal-Design-Club/EdgeDrive/tree/Sanghyeon/Content"
            }
        ]
    },
    "2": {
        "title": "MegaRogue",
        "subtitle": "2D Action Platformer, Boss-Rush Prototype",
        "project_type": "team",
        "is_team_project": true,
        "team_size": 2,
        "team_label": "Team of 2 / Jun 19–25, 2024",
        "my_role": "Gameplay and systems programmer",
        "technologies": ["C", "CProcessing", "FMOD"],
        "byline": "Gameplay / Team of 2",
        "cardSummary": "I programmed the boss and its projectile pool in C. When projectiles froze at 120 Hz, I changed how the game divided each frame into movement steps.",
        "description": "I programmed the boss’s attacks, hit reactions and death, along with collision detection. Each projectile returns to a pool when its attack ends.",
        "source_note": "At 120 Hz a frame takes about 8.3 ms. Our movement loop counted whole 10 ms steps, so it ran zero times. I split the frame into three equal steps and checked for collisions after each move.",
        "highlights": [
            {"label": "Boss state changes in C", "href": "https://github.com/HaXX0rBunny/APETI/commit/4a10d7fc5a4c4706954347e10d445597a5fc70b1"},
            {"label": "View the change in bullet.c", "issue": "projectile_timestep", "href": "https://github.com/HaXX0rBunny/APETI/commit/1398ef09c783d242d40dde9ab30b02dbf2123aec"}
        ],
        "videoUrl": "https://www.youtube.com/embed/dd0ZqgdRN5Y",
        "poster": "Assets/images/megarogue-gameplay.jpg",
        "links": {
            "github": "https://github.com/HaXX0rBunny/APETI",
            "youtube": "https://youtube.com/watch?v=dd0ZqgdRN5Y"
        },
        "collaboration_details": {
            "team_size": 2,
            "my_role": "Gameplay & Systems Programmer",
            "team_roles": [
                "I handled boss states, collision detection and projectile reuse.",
                "My teammate worked on gameplay and content."
            ],
            "collaboration_tools": ["Git", "Visual Studio"],
            "team_dynamics": "We used separate Git branches for gameplay, the boss and the editor. We merged our work into the same C project and connected it to the game states."
        },
        "technical_challenges": [
            "I split each frame into three steps to keep projectiles moving at high refresh rates.",
            "Projectiles and hazards return to fixed-size pools for reuse.",
            "I handled transitions between the menu, play, boss fight, victory and game over.",
            "The level editor saves and loads text files with the .lvl extension.",
            "Each state acquires its sound handles on entry and releases them on exit."
        ],
        "troubleshooting": {
            "projectile_timestep": {
                "title": "Why projectiles froze at 120 Hz",
                "problem": "Projectile movement could slow down at 60 Hz and stop updating at frame times below 0.01 seconds.",
                "root_cause": "At 120 Hz, a frame lasts about 8.3 ms. The loop counted only whole 10 ms steps, so it skipped movement entirely.",
                "solution": "I changed the loop in bullet.c to run three times per frame. Each pass uses a time step of dt / 3 to move the projectile and check for collisions.",
                "result": "Projectiles now move even when a frame takes less than 10 ms."
            },
            "enemy_patrol_collision": {
                "title": "Patrols moving into walls",
                "problem": "Enemies stepped into a wall or over a ledge before turning around.",
                "root_cause": "The patrol reversed direction but kept the position from the failed move.",
                "solution": "I saved originalPos before moving. If the enemy hit a wall or ran out of ground, I restored that position and turned it around.",
                "result": "The next frame starts at the last valid position."
            },
            "sound_lifetime": {
                "title": "Audio cleanup on state changes",
                "problem": "Some sound handles were released twice on a state change. Others stayed open.",
                "root_cause": "Button callbacks, GameOver_exit and state exit functions all handled cleanup.",
                "solution": "I moved cleanup to the exit function for each state and removed it from button callbacks.",
                "result": "Each state now releases its own sounds when it ends."
            }
        },
        "development_timeline": {
            "duration": "June 19–25, 2024",
            "phases": [
                { "phase": "Core Gameplay", "duration": "Jun 19–21", "focus": "Player, projectile pools, enemies, and collision" },
                { "phase": "Boss & Level Systems", "duration": "Jun 22–24", "focus": "Boss state machines, editor integration, and level files" },
                { "phase": "Integration", "duration": "Jun 25", "focus": "Game states, resource cleanup, naming, and Release build" }
            ]
        },
        "downloadLink": "https://github.com/HaXX0rBunny/HaXX0rBunny.github.io/raw/main/Assets/downlaods/MEGA_ROGUE_Setup.exe",
        "downloadLabel": "Windows Installer"
    },
    "3": {
        "title": "Huntress",
        "subtitle": "2D Turn-Based Artillery Strategy",
        "project_type": "team",
        "is_team_project": true,
        "team_size": 4,
        "my_role": "UI Systems & Gameplay Integration Programmer",
        "technologies": ["C++", "Alpha Engine", "FMOD"],
        "byline": "UI / Team of 4",
        "description": "I built the shop and combat HUD. Clicking an item also toggled aiming, so I made the combat controls ignore clicks inside the HUD.",
        "videoUrl": "https://www.youtube.com/embed/I_cFyhu3i0E",
        "detailPage": "huntress.html",
        "links": {
            "github": "https://github.com/HaXX0rBunny/Huntress",
            "upstream": "https://github.com/ido-013/Huntress"
        },
        "collaboration_details": {
            "team_size": 4,
            "my_role": "UI Systems & Gameplay Integration Programmer",
            "team_roles": [
                "UI Systems & Gameplay Integration (Me)",
                "Combat & Gameplay",
                "Level & Content",
                "Animation & Effects"
            ],
            "collaboration_tools": ["Git branches", "Visual Studio 2022"],
            "team_dynamics": "We shared an Alpha Engine codebase and developed features on separate Git branches. I built the UI structure, connected it to game state, and handled UI input."
        },
        "technical_challenges": [
            "Separating world, interface, and text rendering order",
            "Routing screen-space UI input without changing world aim state",
            "Synchronizing store, inventory, combat, and HUD state",
            "Managing tooltip and interface-object lifetime",
            "Keeping button hit testing consistent with hover visibility"
        ],
        "troubleshooting": {},
        "development_timeline": {
            "duration": "August 27–October 9, 2024",
            "phases": [
                { "phase": "UI Foundation", "duration": "Aug 27–Sep 6", "focus": "Menu, store, combat HUD, button manager, and UI components" },
                { "phase": "System Integration", "duration": "Sep 24–30", "focus": "Render order, store/combat synchronization, item input, and lifetime fixes" },
                { "phase": "Final UI Pass", "duration": "Oct 8–9", "focus": "Hover behavior, tooltips, layout polish, and final integration" }
            ]
        },
        "downloadLink": "https://github.com/HaXX0rBunny/HaXX0rBunny.github.io/raw/main/Assets/downlaods/Huntress_setup.exe",
        "downloadLabel": "Windows Installer"
    },
    "4": {
        "subtitle": "C++ Game Engine Development",
        "project_type": "collection",
        "team_label": "Team Project, 3–4 Members",
        "scope_label": "Editor, rendering and runtime",
        "is_team_project": true,
        "team_size": "3–4",
        "my_role": "Engine and gameplay programmer",
        "technologies": [
            "C++",
            "DirectX 11",
            "HLSL",
            "ImGui",
            "FBX SDK"
        ],
        "byline": "KRAFTON Jungle / 14 weeks, teams of 3–4",
        "cardSummary": "I started with collision handling in a brick breaker, then built tools for importing 3D models and editing scenes. I worked on lighting, shadows and character animation, and built a collision editor. For our final game, Cyber Runner, I handled the combat HUD and scene transitions.",
        "description": "Over 14 weeks I worked on a DirectX 11 renderer and editor tools in rotating teams. I packaged Engine Dive for Windows and connected the combat HUD and scene transitions in Cyber Runner.",
        "title": "C++ Game Engine Development",
        "views": [["shadows", "gametechlab/evidence/week08-shadow.png"], ["physics"], ["combat", "gametechlab/evidence/week14-cyber-runner-boss-combat.png"]],
        "coverImage": "Assets/images/gametechlab/evidence/week13-physics.png",
        "coverAlt": "Character collision shapes in the Physics Asset editor",
        "coverLabel": "Custom C++ Engine",
        "links": {
            "overview": "gametechlab.html"
        },
        "collaboration_details": {
            "team_size": "3–4 members per weekly project",
            "my_role": "Engine and gameplay programmer",
            "team_roles": [
                "Rendering and engine programming (Me)",
                "Weekly graphics, engine, gameplay, and tool development teams"
            ],
            "collaboration_tools": [
                "Git",
                "GitHub",
                "Visual Studio",
                "Discord"
            ],
            "team_dynamics": "Worked in changing weekly teams, integrating my rendering and engine features with each shared codebase."
        },
        "technical_challenges": [
            "Evolving custom C++ engines from basic 3D rendering into editor and runtime systems",
            "Integrating OBJ and FBX assets with lighting, shadow, physics, animation, and particle pipelines",
            "Optimizing large object scenes with octahedral impostors and GPU-oriented rendering techniques",
            "Keeping weekly projects buildable across changing codebases and external SDK dependencies"
        ],
        "troubleshooting": {
            "large_scene_rendering": {
                "problem": "The scene contained 25,000 whole apples and 25,000 bitten apples. I compared full geometry with impostors to measure the cost of repeated draws.",
                "root_cause": "Per-object geometry and draw overhead scaled poorly as the scene population increased.",
                "solution": "Baked the mesh from multiple directions into an atlas and rendered repeated objects together as instanced impostors.",
                "result": "The two HUD captures show 10,725 and 2 draw calls, with frame times of 6.62 ms and 3.21 ms respectively."
            }
        },
        "development_timeline": {
            "duration": "Engine development, Weeks 1–14",
            "phases": [
                {
                    "phase": "1st Game Jam",
                    "duration": "Week 01",
                    "focus": "Jungle Brick Break, game loop, input, and collision foundations"
                },
                {
                    "phase": "Break Into 3D",
                    "duration": "Week 02",
                    "focus": "3D primitives, scene components, camera transforms, and sky sphere"
                },
                {
                    "phase": "Atlas, Billboard, Batch Line, Bounding Box",
                    "duration": "Week 03",
                    "focus": "Reusable rendering utilities and engine debugging features"
                },
                {
                    "phase": "OBJ Import",
                    "duration": "Week 04",
                    "focus": "OBJ/MTL import, UStaticMesh assets, registry lookup, and versioned .dasset cooking"
                },
                {
                    "phase": "2nd Game Jam, It's Pie Time",
                    "duration": "Week 05",
                    "focus": "Octahedral impostor baking and large-scene rendering optimization"
                },
                {
                    "phase": "Decal, Clearing the Fog",
                    "duration": "Week 06",
                    "focus": "Height fog, spotlight decals, and viewport alpha blending"
                },
                {
                    "phase": "Let There Be Light",
                    "duration": "Week 07",
                    "focus": "Real-time lighting and material integration"
                },
                {
                    "phase": "Where There Is Light, There Is Also Shadow",
                    "duration": "Week 08",
                    "focus": "Light-space rendering and real-time shadow evaluation"
                },
                {
                    "phase": "3rd Game Jam, Light, Camera, Action!",
                    "duration": "Week 09",
                    "focus": "Standalone build, cook, stage, runtime loading, and verification"
                },
                {
                    "phase": "More Than Just Weight",
                    "duration": "Week 10",
                    "focus": "Skeletal mesh import, skinning, and bone picking"
                },
                {
                    "phase": "Let's Go, Move!",
                    "duration": "Week 11",
                    "focus": "FBX animation import, skeleton matching, caching, and playback"
                },
                {
                    "phase": "Dance of the Dust",
                    "duration": "Week 12",
                    "focus": "Particle editor, emitters, modules, curves, and runtime effects"
                },
                {
                    "phase": "Understanding Focus and Force in 3D World",
                    "duration": "Week 13",
                    "focus": "Physics Asset Editor, collision shapes, picking, and gizmos"
                },
                {
                    "phase": "Final Game Jam",
                    "duration": "Week 14",
                    "focus": "Rendering, FBX, skeletal animation, physics, audio, tools, and gameplay integration"
                }
            ]
        },
        "highlights": [
            { "label": "Mesh import", "href": "gametechlab.html#week04/evidence" },
            { "label": "Skinning", "href": "gametechlab.html#week10/evidence" },
            { "label": "Scene changes", "href": "gametechlab.html#week14/troubleshooting" }
        ]
    },
    "5": {
        "title": "Dynamic OverAnimation",
        "subtitle": "Animation Deformation Plug-in",
        "project_type": "team",
        "team_label": "3-person team",
        "scope_label": "Released on Fab",
        "is_team_project": true,
        "team_size": 3,
        "my_role": "Team Lead, Animation Analysis, GPU & Editor",
        "technologies": [
            "Unreal Engine 5.8",
            "C++",
            "HLSL",
            "RDG",
            "Slate",
            "Perforce"
        ],
        "byline": "Team lead / 3 people / Released on Fab",
        "description": "I built the motion analyzer and GPU deformation that stretch an arm mid-swing. As team lead, I chose which effects to show and adjusted our schedule to meet the deadline.",
        "highlights": [{ "label": "Leadership", "href": "overanimation.html#contribution" }],
        "views": [["cover"], ["original", "overanimation/motion-phase-original-grid.png"], ["deformed", "overanimation/motion-phase-deformed-grid.png"]],
        "coverImage": "Assets/images/overanimation/dynamic-overanimation-hero.webp",
        "coverAlt": "Dynamic OverAnimation on Fab",
        "coverLabel": "Dynamic OverAnimation",
        "detailPage": "overanimation.html",
        "featured": true,
        "links": {
            "fab": "https://www.fab.com/listings/8d23f843-b47c-4280-aa0a-d86cb49d77af",
            "documentation": "https://dynamaxgtl3rd.github.io/OverAnimDocs/"
        },
        "collaboration_details": {
            "team_size": "DynaMax, 3-person team",
            "my_role": "Team Lead, Motion Phase, Runtime Systems & GPU Deformation Programmer",
            "team_roles": [
                "Team coordination, motion analysis, runtime response, GPU deformation and Slate tools (Me)",
                "Teammates: Proxy and Vertex Factory foundation, related runtime and editor modules, and demo content"
            ],
            "collaboration_tools": [
                "Perforce",
                "Unreal Engine 5.8",
                "Visual Studio",
                "Fab"
            ],
            "team_dynamics": "I coordinated responsibilities and integration order across Runtime, Demo, and Editor. With the teammate responsible for Proxy and Vertex Factory, I agreed on the format and update timing of resolved deformation work passed to the Render Thread by value. We tracked changes in Perforce and used automated tests and editor previews to check the combined plug-in before releasing it on Fab."
        },
        "technical_challenges": [
            "Setting priorities between pose analysis, AnimNotify, and Gameplay Event requests",
            "Keeping Region and Chain deformation selective while applying camera-aware silhouette guards",
            "Stabilizing noisy motion measurements and resolving competing Region ownership before changing animation phase",
            "Carrying immutable deformation state from the Game Thread to the Render Thread",
            "Composing module passes and vertex-factory outputs through RDG"
        ],
        "troubleshooting": {
            "phase_stability": {
                "title": "Motion noise caused false phase transitions",
                "problem": "Single-frame spikes could flip the phase or start Anticipation before a movement trend was established.",
                "root_cause": "Raw energy thresholds did not encode trend history, confirmation duration, or cancellation state.",
                "solution": "Combined adaptive trend smoothing, a confirmation window, phase-local guards, and cycle history.",
                "result": "Automated tests keep the 16 ms high-energy sample in Anticipation at zero strength and switch to Action after the 32 ms confirmation sample."
            },
            "region_ownership": {
                "title": "Similar Region scores produced owner jitter",
                "problem": "Two candidate Regions with nearly equal scores could exchange ownership across adjacent frames.",
                "root_cause": "Selecting the current maximum had no hysteresis or pending-challenger confirmation.",
                "solution": "Required a score advantage of at least the larger of 15% of the active score and 0.02, then used the phase signal to confirm the candidate.",
                "result": "Minor score changes no longer replace the current Region owner."
            },
            "render_handoff": {
                "title": "Mutable gameplay state could drift from render consumption",
                "problem": "The renderer could observe state that changed after a deformation request was created.",
                "root_cause": "Analyzer-owned mutable state and asynchronous render work have different lifetimes.",
                "solution": "Copied resolved deformation work and parameters to the Render Thread so rendering code would not read the analyzer’s mutable state directly.",
                "result": "Each render task uses the captured values even if the analyzer updates afterward."
            },
            "visual_attachments": {
                "title": "Socket-attached visuals detached from deformed endpoints",
                "problem": "Mesh deformation changed the visible endpoint while attached visual components still followed the undeformed socket transform.",
                "root_cause": "Skeletal socket transforms did not include the dependent visual offset created by deformation.",
                "solution": "Exported deformation offsets separately, applied them to registered visual attachments, restored without drift, and excluded physics-driven targets.",
                "result": "Visual attachments follow deformed endpoints without accumulating transform error."
            }
        },
        "development_timeline": {
            "duration": "Epic Project, 2026",
            "phases": [
                {
                    "phase": "Bone Group setup",
                    "duration": "Bone Group data structure",
                    "focus": "Bone Groups, hierarchy expansion, LOD falloff, and data-driven responses"
                },
                {
                    "phase": "Runtime & GPU composition",
                    "duration": "Snapshot & RDG composition",
                    "focus": "Response arbitration, Squash & Stretch, snapshots, RDG passes, normals, and tangents"
                },
                {
                    "phase": "Automatic motion phases",
                    "duration": "Phase & Region state machine",
                    "focus": "Phase stability, Region ownership, cycle timing, animation routing, and authoring UX"
                },
                {
                    "phase": "Product integration",
                    "duration": "Socket-follower integration",
                    "focus": "Deformed socket followers and demo asset integration"
                }
            ]
        }
    },
    "6": {
        "title": "Recycle",
        "subtitle": "First-person Action Defense, 2026 Epic AI MegaJam",
        "project_type": "team",
        "is_team_project": true,
        "team_size": 3,
        "team_label": "3-person team, November 2026",
        "scope_label": "Windows build on itch.io",
        "my_role": "Combat feedback, HUD, menus and input",
        "technologies": [
            "Unreal Engine 5.8",
            "C++",
            "UMG",
            "Diversion"
        ],
        "byline": "2026 Epic AI MegaJam / Team of 3",
        "description": "I put the player’s health and the fortress’s health together on the HUD. When a staggered enemy could still land a hit, I traced the damage to a timer and cancelled it at the start of the stagger.",
        "highlights": [{ "label": "Stagger", "href": "recycle.html#combat" }],
        "views": [["cover"], ["keyboard", "recycle/hud-keyboard.webp"], ["controller", "recycle/hud-gamepad.webp"]],
        "coverImage": "Assets/images/recycle/recycle-cover.webp",
        "coverAlt": "The walking fortress in Recycle",
        "detailPage": "recycle.html",
        "downloadLink": "https://dkael.itch.io/recycle",
        "downloadLabel": "itch.io",
        "links": {
            "itch.io": "https://dkael.itch.io/recycle",
            "youtube": "https://youtu.be/MpizpxEJgNk"
        }
    }
};

// Global variables
const THEME_STORAGE_KEY = 'portfolio-theme-v2';
let currentTheme = 'light';
let currentProjectId = null;
let modalTrigger = null;

// DOM elements
let themeToggle, languageToggle, navToggle, navMenu, backToTop, projectModal;
let modalClose, tabBtns, tabPanes;

function getPortfolioText(key, fallback = '') {
    return window.PortfolioI18n?.t
        ? window.PortfolioI18n.t(key, fallback)
        : fallback;
}

function mergeProjectLocaleValue(baseValue, overrideValue) {
    if (overrideValue === undefined) return baseValue;

    if (Array.isArray(baseValue) && Array.isArray(overrideValue)) {
        return overrideValue;
    }

    if (
        baseValue && overrideValue
        && typeof baseValue === 'object' && !Array.isArray(baseValue)
        && typeof overrideValue === 'object' && !Array.isArray(overrideValue)
    ) {
        const merged = { ...baseValue };
        Object.entries(overrideValue).forEach(([key, value]) => {
            merged[key] = mergeProjectLocaleValue(baseValue[key], value);
        });
        return merged;
    }

    return overrideValue;
}

function getLocalizedProject(projectId, project = projectsData[projectId]) {
    if (!project || window.PortfolioI18n?.getLocale?.() !== 'ko') return project;
    const override = window.PORTFOLIO_PROJECT_KO?.[projectId];
    return override ? mergeProjectLocaleValue(project, override) : project;
}

function applyLocalizedChrome() {
    if (window.PortfolioI18n?.applyStaticI18n) {
        window.PortfolioI18n.applyStaticI18n(document);
    }

    if (themeToggle) {
        const isDark = currentTheme === 'dark';
        themeToggle.textContent = isDark
            ? getPortfolioText('global.themeToLight', 'Light')
            : getPortfolioText('global.themeToDark', 'Dark');

        themeToggle.setAttribute(
            'aria-label',
            isDark
                ? getPortfolioText('global.themeToLightAria', 'Switch to light theme')
                : getPortfolioText('global.themeToDarkAria', 'Switch to dark theme')
        );
    }

    if (window.PortfolioI18n?.updateLanguageButton) {
        window.PortfolioI18n.updateLanguageButton(languageToggle);
    }
}

function initializeLocaleFeatures() {
    if (!window.PortfolioI18n) return;

    const currentLocale = window.PortfolioI18n.getLocale?.();
    if (currentLocale) {
        window.PortfolioI18n.setLocale(currentLocale, { persist: false, force: true });
    }

    window.PortfolioI18n.initializeLocaleToggle('languageToggle');
    applyLocalizedChrome();

    document.addEventListener('portfolio-locale-changed', () => {
        applyLocalizedChrome();
        initializeProjects();
        if (currentProjectId) {
            const activeTab = document.querySelector('.tab-btn.active')?.dataset.tab || 'overview';
            openProjectModal(currentProjectId, { activeTab });
        }
    });
}

// Initialize app
document.addEventListener('DOMContentLoaded', function () {
    initializeElements();
    initializeTheme();
    initializeLocaleFeatures();
    initializeNavigation();
    initializeProjects();
    initializeModal();
    const openLinkedProject = () => {
        if (location.hash === '#atlas') {
            const tile = new URLSearchParams(location.search).get('tile') || 184;
            location.replace('gametechlab.html?tile=' + encodeURIComponent(tile) + '#week05/troubleshooting');
            return;
        }
        const match = location.hash.match(/^#project-([12])(?:\/([a-z]+))?$/);
        if (match) openProjectModal(match[1], { activeTab: match[2] });
        else if (currentProjectId) closeProjectModal();
    };
    document.addEventListener('click', event => {
        const link = event.target.closest('a[href^="#project-"]');
        if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        modalTrigger = link;
        history.pushState(null, '', link.hash);
        openLinkedProject();
    });
    window.addEventListener('hashchange', openLinkedProject);
    window.addEventListener('hashchange', updateActiveNavLink);
    openLinkedProject();
    initializeScrollEffects();
    initializeTypingEffect();
    initializeHeroVideo();
});

function initializeElements() {
    themeToggle = document.getElementById('themeToggle');
    languageToggle = document.getElementById('languageToggle');
    navToggle = document.getElementById('navToggle');
    navMenu = document.getElementById('navMenu');
    backToTop = document.getElementById('backToTop');
    projectModal = document.getElementById('projectModal');
    modalClose = document.getElementById('modalClose');
    tabBtns = document.querySelectorAll('.tab-btn');
    tabPanes = document.querySelectorAll('.tab-pane');
}

function initializeTheme() {
    // Preserve an explicitly saved theme.
    let savedTheme = 'light';

    try {
        savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'light';
    } catch (error) {
        console.warn('Could not read the saved theme preference.', error);
    }

    setTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-color-scheme', theme);
    if (themeToggle) {
        themeToggle.textContent = theme === 'dark'
            ? getPortfolioText('global.themeToLight', 'Light')
            : getPortfolioText('global.themeToDark', 'Dark');
        themeToggle.setAttribute(
            'aria-label',
            theme === 'dark'
                ? getPortfolioText('global.themeToLightAria', 'Switch to light theme')
                : getPortfolioText('global.themeToDarkAria', 'Switch to dark theme')
        );
    }
    try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (e) {
        console.warn('Could not save theme preference:', e);
    }
}

function toggleTheme() {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

function initializeNavigation() {
    const showMenu = open => {
        navMenu.classList.toggle('active', open);
        navToggle.classList.toggle('active', open);
        navToggle.setAttribute('aria-expanded', String(open));
    };
    navToggle.addEventListener('click', () => showMenu(!navMenu.classList.contains('active')));
    navMenu.addEventListener('click', () => showMenu(false));
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
            showMenu(false);
            navToggle.focus();
        }
    });

    // Update active navigation link on scroll
    updateActiveNavLink();
}

function updateActiveNavLink() {
    const sections = ['hero', 'projects', 'contact'];
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
            const sectionTop = section.getBoundingClientRect().top + window.scrollY - 100;
            if (window.scrollY >= sectionTop) {
                current = sectionId;
            }
        }
    });

    if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
        current = 'contact';
    }
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

function initializeTypingEffect() {
    const name = document.getElementById('typingText');
    const cursor = document.getElementById('typingCursor');
    if (!name || !cursor) return;
    const text = name.parentElement.getAttribute('aria-label').replace(' ', '\n');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        name.textContent = text;
        return;
    }
    const lineBreak = text.indexOf('\n');
    cursor.hidden = false;
    let index = 0;
    const type = () => {
        if (index === lineBreak) index++;
        name.textContent = text.slice(0, ++index);
        if (index === text.length) {
            setTimeout(() => { cursor.hidden = true; }, 1200);
            return;
        }
        const delay = index === lineBreak ? 560 : index < lineBreak ? 145 : 88;
        setTimeout(type, delay);
    };
    setTimeout(type, 700);
}

function initializeHeroVideo() {
    const video = document.getElementById('heroBackgroundVideo');
    const controls = document.getElementById('heroVideoControls');
    const play = document.getElementById('heroVideoPlay');
    const stop = document.getElementById('heroVideoStop');
    const hero = document.getElementById('hero');
    if (!video || !controls || !play || !stop || !hero) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let wantsPlay = !motion.matches;
    const bounds = hero.getBoundingClientRect();
    let inView = bounds.bottom > 0 && bounds.top < window.innerHeight;
    video.muted = true;

    const updateControls = () => {
        controls.setAttribute('aria-label', getPortfolioText('global.backgroundVideo', 'Background video'));
        for (const [button, key, fallback] of [
            [play, 'global.playBackgroundVideo', 'Play background video'],
            [stop, 'global.stopBackgroundVideo', 'Stop background video']
        ]) {
            const label = getPortfolioText(key, fallback);
            button.setAttribute('aria-label', label);
            button.title = label;
        }
        play.setAttribute('aria-pressed', String(!video.paused));
        stop.setAttribute('aria-pressed', String(video.paused));
    };
    const syncPlayback = () => {
        if (wantsPlay && inView && !document.hidden) {
            if (!video.getAttribute('src')) video.src = matchMedia('(max-width: 800px)').matches ? video.dataset.mobileSrc : video.dataset.src;
            video.play().catch(error => {
                if (error.name !== 'AbortError') wantsPlay = false;
                updateControls();
            });
        } else {
            video.pause();
        }
    };

    const seek = document.getElementById('reelSeek');
    video.addEventListener('loadedmetadata', () => {
        seek.max = video.duration;
        seek.disabled = false;
    });
    video.addEventListener('timeupdate', () => { seek.value = video.currentTime; });
    seek.addEventListener('input', () => { video.currentTime = seek.valueAsNumber; });
    controls.hidden = false;
    play.addEventListener('click', () => {
        wantsPlay = true;
        syncPlayback();
    });
    stop.addEventListener('click', () => {
        wantsPlay = false;
        video.pause();
        if (video.readyState > 0) video.currentTime = 0;
        updateControls();
    });
    video.addEventListener('play', updateControls);
    video.addEventListener('pause', updateControls);
    video.addEventListener('error', () => { controls.hidden = true; });
    document.addEventListener('portfolio-locale-changed', updateControls);
    document.addEventListener('visibilitychange', syncPlayback);
    motion.addEventListener('change', () => {
        if (motion.matches) {
            wantsPlay = false;
            syncPlayback();
        }
    });
    new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        syncPlayback();
    }).observe(hero);
    updateControls();
    syncPlayback();
}

const previewChoices = {};
function previewChoice(key, value) {
    if (value !== undefined) previewChoices[key] = value;
    try {
        const name = 'portfolio-preview-' + key;
        if (value !== undefined) sessionStorage.setItem(name, value);
        return Number(previewChoices[key] ?? sessionStorage.getItem(name) ?? NaN);
    } catch {
        return Number(previewChoices[key]);
    }
}

function initializeProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    if (!projectsGrid) return;

    const additionalGrid = document.getElementById('additionalProjectsGrid');
    projectsGrid.replaceChildren();
    additionalGrid?.replaceChildren();
    ['5', '4', '6'].forEach(id => projectsGrid.appendChild(createProjectCard(id, projectsData[id])));
    ['1', '2', '3'].forEach(id => (additionalGrid || projectsGrid).appendChild(createProjectCard(id, projectsData[id])));
}

function createProjectCard(id, project) {
    project = getLocalizedProject(id, project);
    const card = document.createElement('article');
    card.className = 'work-entry';
    card.dataset.project = id;
    card.id = {1:'work-edgedrive', 2:'work-megarogue', 3:'work-huntress', 4:'work-gametechlab', 5:'work-overanimation', 6:'work-recycle'}[id];
    const href = project.detailPage || project.links?.overview || `#project-${id}`;
    const cover = project.coverImage || project.poster || "Assets/images/huntress-gameplay.jpg";
    const t = key => getPortfolioText('index.' + key);
    const section = {1:'/technical', 2:'/challenges', 3:'#hud-click', 5:'#result', 6:'#hud'}[id] || '';
    const action = t({1:'edgeCode', 2:'timingFix', 3:'fixes', 4:'weeks', 5:'comparison', 6:'hud'}[id]);
    const views = project.views || [];
    const saved = views.length ? previewChoice(id) : -1;
    const initial = views[saved] ? saved : ({4:1, 5:2, 6:1}[id] || 0);
    const preview = key => `Assets/images/previews/view-${key}.webp`;
    const frames = views.map(([key, path]) => {
        const src = path ? 'Assets/images/' + path : cover;
        const asset = key === 'cover' && id === '6' ? 'recycle' : key;
        return {
            preview: id === '4' ? src : preview(asset === 'cover' ? 'hero' : asset),
            src,
            thumb: id === '4' ? src : 'Assets/images/previews/' + asset + '.webp',
            label: key === 'cover' ? project.coverAlt : t(key + 'Note'),
            choice: t(key === 'deformed' ? 'compare' : key),
            alt: path ? project.title + ' / ' + t(key) : project.coverAlt
        };
    });
    const links = frames.length ? (project.highlights || []).map(item => `<a href="${item.href}">${item.label}</a>`) : [];
    if (id === '1') links.push('<a href="#project-1/collaboration">' + getPortfolioText('modal.tabCollaboration') + '</a>');
    if (project.links?.fab) links.push(`<a href="${project.links.fab}" target="_blank" rel="noopener noreferrer">${t('fabLink')}</a>`);
    if (id === '5') links.push('<a href="overanimation.html#region-switch">' + t('skillCoreLink') + '</a>');
    if (id === '6') links.push(
        '<a href="recycle.html#cinematic-input">' + t('skillToolsLink') + '</a>',
        '<a href="recycle.html#code">' + t('codeSamples') + '</a>'
    );
    if (project.downloadLink) links.push(`<a href="${project.downloadLink}" target="_blank" rel="noopener noreferrer">${project.downloadLabel || getPortfolioText('global.downloadDemo')}</a>`);
    const title = `<div class="work-title">
            <p class="work-context">${project.byline}</p>
            <h3><a href="${href}">${project.title}</a></h3>
        </div>`;
    card.innerHTML = `
        ${frames.length ? title : ''}
        <div class="work-visual">
            <a href="${href}" class="work-image" tabindex="-1" aria-label="${project.title}">
                <img src="${frames[initial]?.preview || preview({1:'edge', 2:'mega', 3:'huntress'}[id])}" alt="${frames[initial]?.alt || project.coverAlt || project.title}" loading="lazy" width="1280" height="720">
            </a>
            ${id === '5' ? `<div class="pose-stage" data-pose="4">
                <span class="pose-sample" aria-hidden="true"></span>
                <span class="pose-sample original" aria-hidden="true"></span>
                <span class="pose-divider" aria-hidden="true"></span>
                <input type="range" min="0" max="100" value="50" aria-label="${t('originalShare')}">
            </div>` : ''}
            ${frames.length ? `<button class="expand-shot" type="button" aria-label="${t('enlarge')}"></button>
            <div class="view-options" role="group" aria-label="${project.title} ${t('screens')}">
                ${frames.map(({choice,thumb}, i) => `<button type="button" aria-pressed="${i === initial}">
                    <img src="${thumb}" width="64" height="36" alt="" loading="lazy">${choice}</button>`).join('')}
            </div>
            <p class="work-caption" aria-live="polite">${frames[initial].label}</p>` : ''}
        </div>
        <div class="work-copy"${href.startsWith('#project-') ? ` id="${href.slice(1)}"` : ''}>
            ${frames.length ? '' : title}
            <p class="work-summary">${project.cardSummary || project.description}</p>
            <div class="work-links">
                <a href="${href}${section}" aria-label="${project.title} — ${action}">${action}</a>
                ${links.join('')}
            </div>
        </div>`;
    const image = card.querySelector('.work-image img');
    const buttons = card.querySelectorAll('.view-options button');
    const stage = card.querySelector('.pose-stage');
    const range = stage?.querySelector('input');
    const primary = card.querySelector('.work-links a');
    function updateLinks() {
        const key = views[active][0];
        const frame = id === '4' ? key : { keyboard: 'keyHud', controller: 'padHud' }[key];
        const split = key === 'original' ? '100' : key === 'deformed' ? range.value : '50';
        const query = frame ? '?view=' + frame : split !== '50' ? '?split=' + split : '';
        primary.href = href + query + section;
        image.parentElement.href = key === 'cover' ? href : primary.getAttribute('href');
        card.querySelector('h3 a').href = key === 'deformed' ? primary.href : href + query;
    }
    let active = initial;
    function showFrame(index) {
        if (stage) {
            stage.hidden = views[index][0] !== 'deformed';
            image.parentElement.hidden = !stage.hidden;
        }
        active = index;
        updateLinks();
        image.src = frames[index].preview;
        image.alt = frames[index].alt;
        card.querySelector('[aria-live]').textContent = stage && !stage.hidden ? t('swingHint') : frames[index].label;
        buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    }
    if (range) {
        const position = previewChoice('split');
        if (Number.isFinite(position)) range.value = position;
        const setSplit = () => stage.style.setProperty('--split', range.value + '%');
        setSplit();
        range.addEventListener('input', () => {
            setSplit();
            updateLinks();
        });
        range.addEventListener('change', () => previewChoice('split', range.value));
    }
    if (views.length) showFrame(initial);
    buttons.forEach((button, index) => button.addEventListener('click', () => {
        previewChoice(id, index);
        showFrame(index);
    }));
    card.querySelector('.expand-shot')?.addEventListener('click', () => openScreens(frames, active));
    return card;
}

function initializeModal() {
    if (!projectModal) return;

    if (modalClose) {
        modalClose.addEventListener('click', closeProjectModal);
    }

    // Close modal when clicking outside
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            closeProjectModal();
        }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (!projectModal.classList.contains('active')) return;
        if (e.key === 'Escape') {
            closeProjectModal();
        }
        if (e.key === 'Tab') {
            const controls = [...projectModal.querySelectorAll('a[href], button, iframe, [tabindex="0"]')]
                .filter(element => element.getClientRects().length && !element.disabled);
            const first = controls[0];
            const last = controls[controls.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last?.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first?.focus();
            }
        }
    });

    // Tab navigation
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
}

function openProjectModal(projectId, options = {}) {
    const wasOpen = projectModal.classList.contains('active');
    currentProjectId = projectId;
    const project = getLocalizedProject(projectId);

    if (!project) {
        console.error('Project not found:', projectId);
        return;
    }

    // Update modal title
    const modalTitle = document.getElementById('modalTitle');
    if (modalTitle) {
        modalTitle.textContent = project.title;
    }

    // Populate modal content
    populateOverviewTab(project);
    populateCollaborationTab(project);
    populateTechnicalTab(project);
    populateChallengesTab(project);
    populateTimelineTab(project);

    const timelineButton = document.querySelector('[data-tab="timeline"]');
    if (timelineButton) timelineButton.hidden = !project.development_timeline;

    // Show modal
    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const tab = [...tabBtns].find(btn => btn.dataset.tab === options.activeTab && !btn.hidden);
    switchTab(tab?.dataset.tab || 'overview');
    if (!wasOpen) modalClose?.focus({ preventScroll: true });
}

function closeProjectModal() {
    if (projectModal) {
        projectModal.classList.remove('active');
        projectModal.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
    const card = document.querySelector(`article[data-project="${currentProjectId}"]`);
    currentProjectId = null;
    const trigger = modalTrigger?.isConnected ? modalTrigger : null;
    if (location.hash.startsWith('#project-')) {
        const origin = trigger?.closest('.reel') || card;
        history.replaceState(null, '', '#' + origin.id);
        if (!trigger) card.scrollIntoView({ block: 'center' });
    }
    (trigger || card?.querySelector('h3 a'))?.focus({ preventScroll: true });
    modalTrigger = null;

    projectModal.querySelector('#modalVideo iframe')?.remove();
}

function switchTab(tabId) {
    const suffix = tabId === 'overview' ? '' : '/' + tabId;
    history.replaceState(null, '', '#project-' + currentProjectId + suffix);
    if (tabId !== 'overview' && document.querySelector('#modalVideo iframe')) {
        populateOverviewTab(getLocalizedProject(currentProjectId));
    }
    document.querySelector('.tab-content').scrollTop = 0;
    tabBtns.forEach(btn => {
        const selected = btn.dataset.tab === tabId;
        btn.classList.toggle('active', selected);
        btn.setAttribute('aria-pressed', String(selected));
    });

    // Update tab panes
    tabPanes.forEach(pane => {
        pane.classList.remove('active');
        if (pane.id === `${tabId}Tab` || pane.id === `${tabId}Tab-content`) {
            pane.classList.add('active');
        }
    });
}

function populateOverviewTab(project) {
    const modalVideo = document.getElementById('modalVideo');
    const modalDescription = document.getElementById('modalDescription');
    const projectTypeBadge = document.getElementById('projectTypeBadge');
    const roleInfo = document.getElementById('roleInfo');
    const modalTechStack = document.getElementById('modalTechStack');
    const downloadSection = document.getElementById('downloadSection');
    const modalLinks = document.getElementById('modalLinks');

    // Video
    if (modalVideo) {
        modalVideo.classList.remove('modal-video--no-content');

        if (project.coverImage) {
            modalVideo.innerHTML = `
                <img src="${project.coverImage}"
                     alt="${project.coverAlt || project.title}"
                     class="project-detail-cover">
            `;
        } else if (project.videoUrl && project.poster) {
            modalVideo.innerHTML = `
                <button type="button" class="video-poster" data-video-id="${project.videoUrl.split('/').pop()}" aria-label="${project.title} / ${getPortfolioText('index.playVideo')}">
                    <img src="${project.poster}" alt="">
                    <span class="video-poster-play" aria-hidden="true">▶</span>
                </button>`;
        } else {
            modalVideo.innerHTML = `
                <div class="modal-video-placeholder">
                    <div class="placeholder-icon">${getPortfolioText('global.placeholder.videoLabel', 'VIDEO')}</div>
                    <div class="placeholder-content">
                        <h4>${getPortfolioText('global.prepareDemoVideo', 'Prepare demo video')}</h4>
                        <p>${getPortfolioText('global.preparingDemoProject', '{title} preparing a demo project video').replace('{title}', project.title)}</p>
                    </div>
                </div>
            `;
            modalVideo.classList.add('modal-video--no-content');
        }
    }

    // Links
    if (modalLinks) {
        modalLinks.innerHTML = '';
        if (project.links) {
            Object.entries(project.links).forEach(([platform, url]) => {
                if (!url) return;

                const linkBtn = document.createElement('a');
                linkBtn.href = url;
                linkBtn.target = '_blank';
                linkBtn.className = 'project-link-btn';

                // Get Icon
                const iconKey = platform.toLowerCase();
                const iconSvg = icons[iconKey] || icons.default;

                linkBtn.rel = 'noopener noreferrer';
                const label = { github: 'GitHub', youtube: 'YouTube' }[platform] || platform;

                linkBtn.innerHTML = `${iconSvg} ${label}`;
                modalLinks.appendChild(linkBtn);
            });
        }
    }

    // Description
    if (modalDescription) {
        modalDescription.textContent = project.description;
        document.getElementById('modalSourceNote')?.remove();
        if (project.source_note) {
            const note = document.createElement('p');
            note.id = 'modalSourceNote';
            note.className = 'project-source-note';
            note.textContent = project.source_note;
            modalDescription.after(note);
        }
        document.getElementById('modalEvidenceLinks').innerHTML = evidenceLinks(project.highlights);
    }

    projectTypeBadge.textContent = project.team_label || project.byline;
    roleInfo.textContent = project.my_role;

    // Tech stack
    if (modalTechStack) {
        modalTechStack.textContent = project.technologies.join(', ');
    }

    // Download section
    if (downloadSection) {
        if (project.downloadLink) {
            downloadSection.innerHTML = `
                <a href="${project.downloadLink}" target="_blank" class="download-btn">
                    <span>${project.downloadLabel || getPortfolioText('global.downloadProject', 'Download Project')}</span>
                </a>
            `;
        } else {
            downloadSection.innerHTML = '';
        }
    }
}

function populateCollaborationTab(project) {
    const collaborationContent = document.querySelector('#collaborationTab-content .collaboration-content');
    if (!collaborationContent) return;

    const info = project.collaboration_details;
    collaborationContent.innerHTML = `
        <div class="team-overview">
            <h3>${info.team_heading || getPortfolioText('global.teamOverview')}</h3>
            <p>${info.team_dynamics}</p>
            ${info.team_issues ? `<div class="project-evidence-links">${evidenceLinks(info.team_issues)}</div>` : ''}
            ${info.stage_plan ? `<dl class="stage-plan">${info.stage_plan.map(([label, flow]) =>
                `<div><dt>${label}</dt><dd>${flow}</dd></div>`).join('')}</dl>` : ''}
        </div>
        <div class="team-roles">
            <h3>${getPortfolioText('global.teamComposition')}</h3>
            <ul>${info.team_roles.map(role => `<li>${role}</li>`).join('')}</ul>
        </div>
        <div class="collaboration-tools">
            <h3>${getPortfolioText('global.collaborationTools')}</h3>
            <ul>${info.collaboration_tools.map(tool => `<li>${tool}</li>`).join('')}</ul>
        </div>
    `;
}

function evidenceLinks(items) {
    return items.map(item =>
        `<a href="${item.href}" target="_blank" rel="noopener noreferrer">${item.label}</a>`
    ).join('');
}

function populateTechnicalTab(project) {
    const technicalChallenges = document.getElementById('technicalChallenges');
    if (!technicalChallenges) return;

    technicalChallenges.innerHTML = project.technical_challenges.map(challenge =>
        `<li>${challenge}</li>`
    ).join('');
    document.getElementById('technicalLinks').innerHTML = evidenceLinks(project.highlights);
}

function populateChallengesTab(project) {
    const challengesContent = document.querySelector('#challengesTab .challenges-content');
    if (!challengesContent) return;

    const rows = { problem: 'problem', root_cause: 'rootCause', solution: 'solution', result: 'result' };
    challengesContent.innerHTML = Object.entries(project.troubleshooting).map(([key, issue]) => `
        <section class="troubleshooting-card">
            <h4>${issue.title || key.replaceAll('_', ' ')}</h4>
            <dl>${Object.entries(rows).map(([field, label]) =>
                `<div><dt>${getPortfolioText('global.' + label)}</dt><dd>${issue[field]}</dd></div>`
            ).join('')}</dl>
            <div class="project-evidence-links">${evidenceLinks(project.highlights.filter(item => item.issue === key))}</div>
        </section>
    `).join('');
}

function populateTimelineTab(project) {
    const timelineContent = document.querySelector('#timelineTab .timeline-content');
    if (!timelineContent) return;

    if (!project.development_timeline) {
        timelineContent.replaceChildren();
        return;
    }
    const timelineItems = project.development_timeline.phases.map((phase, index) => {
        const marker = project.project_type === 'collection'
            ? String(index + 1).padStart(2, '0')
            : index + 1;

        return `
            <div class="timeline-item">
                <div class="timeline-marker">${marker}</div>
                <div class="timeline-content-item">
                    <div class="timeline-phase">${phase.phase}</div>
                    <div class="timeline-duration">${phase.duration}</div>
                    <div class="timeline-focus">${phase.focus}</div>
                </div>
            </div>
        `;
    }).join('');

    timelineContent.innerHTML = `
        <div class="project-detail-section">
            <h3>${getPortfolioText('global.timelineLabel', 'Development Timeline')}</h3>
            <p><strong>${getPortfolioText('global.totalDurationLabel', 'Total Duration')}:</strong> ${project.development_timeline.duration}</p>
        </div>
        <div class="timeline-phases">
            ${timelineItems}
        </div>
    `;
}

function initializeScrollEffects() {
    if (!backToTop) return;
    const footerLink = document.querySelector('.site-footer-content a[href="#hero"]');
    function updateBackToTop() {
        const footerVisible = footerLink && footerLink.getBoundingClientRect().top < innerHeight;
        backToTop.classList.toggle('visible', scrollY > 300 && !footerVisible);
    }
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0 }));
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    window.addEventListener('resize', updateBackToTop);
    updateBackToTop();
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounced scroll handler
const debouncedScrollHandler = debounce(() => {
    updateActiveNavLink();
}, 100);

window.addEventListener('scroll', debouncedScrollHandler);
