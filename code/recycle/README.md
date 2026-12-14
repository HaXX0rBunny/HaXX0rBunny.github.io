# Recycle source examples

Our team of three built Recycle in Unreal Engine 5.8.4 for the [2026 Epic AI MegaJam](https://itch.io/jam/2026-epic-ai-megajam/rate/5377919). I worked on game flow, the HUD and menus, controls and hit reactions. My commits appear under `Schnee Weiss` in Diversion.

| Example | Source | Tests | Original Diversion commit |
| --- | --- | --- | --- |
| Health-gauge animation | [Implementation](Source/PROJECT_RECYCLE/Defense/UI/RecycleHealthGaugeAnimation.cpp), [header](Source/PROJECT_RECYCLE/Defense/UI/RecycleHealthGaugeAnimation.h) | [Tests](Source/PROJECT_RECYCLE/Defense/Tests/RecycleHealthGaugeAnimationTest.cpp) | `dv.commit.22` |
| Minimap projection | [Header](Source/PROJECT_RECYCLE/Defense/UI/RecycleMinimapProjection.h) | [Tests](Source/PROJECT_RECYCLE/Defense/Tests/RecycleMinimapTest.cpp) | `dv.commit.31` |
| Input device and language | [Implementation](Source/PROJECT_RECYCLE/Defense/UI/RecycleInterfaceSubsystem.cpp), [header](Source/PROJECT_RECYCLE/Defense/UI/RecycleInterfaceSubsystem.h) | [Tests](Source/PROJECT_RECYCLE/Defense/Tests/RecycleInterfaceTest.cpp) | `dv.commit.89` |
| Controller aim assist | [Header](Source/PROJECT_RECYCLE/Defense/RecycleAimAssist.h) | [Tests](Source/PROJECT_RECYCLE/Defense/Tests/RecycleAimAssistTest.cpp) | `dv.commit.104` |

## File history

Each file is the version I first added to Diversion. The [original patches](patches/) compare that version with `dv.commit.1`, before the file existed. This is why each patch shows the entire file as an addition. The [manifest](manifest.json) lists the original commit IDs and UTC dates.

The Git history records the import. Development history remains in Diversion. Text uses UTF-8 with LF line endings. Building these files and running the tests require Unreal Engine and the rest of the game project.

[Project portfolio](https://haxx0rbunny.github.io/recycle.html#code)
