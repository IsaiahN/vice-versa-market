# PICO Space Program — submission prep for Vice Versa

Competition: https://pico-space-program.devpost.com/
Rules: https://pico-space-program.devpost.com/rules
Deadline: **Feb 1, 2027 @ 12:00 pm PT / 2:00 pm CST** (~32 days from 2027-01-01).

## Account state (checked 2027-01-01)
- DevPost: logged in as `IsaiahNwukor`, registered for the hackathon.
- Existing submissions: **LUMENFALL**, **Momentum: Arcade and Local Time** (2 of 5 allowed).
- To-dos still marked not done on Devpost: join Discord, PICO developer account, PICO Space portal signup.
- PICO developer account: not verified by me — needs `developer.picoxr.com` account.

## Hard requirements we do NOT yet meet
| Requirement | Status | Notes |
|---|---|---|
| Working spatial app built with PICO Spatial SDK / Unity (Godot etc. allowed) | ❌ | Current build is three.js web. Must port to Unity/Godot or wrap — see engine risk below. |
| Installable APK running on PICO Platform or official emulator | ❌ | Need Android/PICO build. |
| Demo video <3 min, public on YouTube, showing it running on PICO emulator | ❌ | Need recording after port. No third-party music (our CC0 tracks are fine, but safest to use them only if license documented). |
| Text description: inspiration, how built, AI tools/models used, track + categories, future plans | 🟡 | Draft below. |
| Testing instructions / access link | 🟡 | Draft below. |
| GitHub repo | ⬜ optional except Headset Project Prizes | Could publish later if needed. |

**Engine risk:** the rules say the project must be built with PICO Spatial SDK (Kotlin) or Unity (Godot and other engines that build for PICO allowed). A three.js WebView APK may be judged non-compliant. Recommended path: **port the game into Unity (or Godot)** with WebXR-style interaction replaced by PICO XR input, then build APK for PICO. The user already has Unity experience/projects (see `Momentum Port 2026`).

## Recommended track & categories
- **Track:** Best Unity Track Submission (if ported with Unity) — recommended.
- **Categories to enter:** Best Use of Agentic Workflow, Best Use of Frontier Models, Best XR Game Port, Best XR Entertainment & Media Port.
- Agentic/Frontier categories require the demo video to explain how AI agents built the project and the description to list the exact AI tools/models — we have that history in this project.

## Draft submission text (to paste/refine on Devpost)

**Title:** Vice Versa — Wedge & Whim Market

**Short description:** A voxel hand-race card game where a Dr. Seuss-ish life-choice deck meets a Monopoly-GO-style board and a Job-Simulator-style store. Play against The Cheese-Wheel Banker across ten themed shops, stocking shelves and slamming piles in a race to empty your hand.

**Inspiration:** Vice Versa began as a physical card game about life's tradeoffs — "daring decisions, surprising turns, memorable delight." This prototype mashup keeps that deck's humor and adds two digital layers: a Monopoly-GO-like board/tier progression and Job-Simulator-style physical tasks in original brick-and-mortar environments (market, ice cream shop, crystal shop, bakery, taco truck, juice van, bookstore, and more).

**How it was built:** Web-first prototype in three.js with Box3D (Erin Catto's rigid-body engine, WASM) plus a custom solver for card flights and job placement. All 118 cards are rendered from the creator's original GIMP/XCF templates. Music is CC0 from nullrights.com. The game was developed with AI coding agents (Claude / OpenCode) — models and prompts are documented in the project's chat history and `docs/` research notes (see `docs/VISUAL_DETAIL_RESEARCH.md`, `docs/MONOPOLY_BOARD_RESEARCH.md`, `docs/TRAILER_FRAME_BREAKDOWN.md`).

**AI tools used:** Claude (OpenCode agent), web research and frame sampling of reference games, plus automated screenshot/thumbnail extraction for layout study.

**What was added during the submission period:** the entire playable prototype — 10 themed environments, hand-race loop, tier progression, physics jobs, sticker album, 48-shop map, landmark upgrades and daily wheel.

**Future plans:** finish the 48-shop catalog, add the perimeter board loop and Rush Hour Racers mode, and ship a headset-native XR build.

**Testing instructions (template):** Open the PICO emulator, install the attached APK from <APK LINK>, launch "Vice Versa". Mouse/controller input: select a card, then slam the pile when a MATCH appears; click glowing props to complete jobs. Full controls in the in-game "Enter the Market" screen and README.md.

## Port feasibility — 2027-01-01
See `docs/PICO_PORT_STATUS.md`. PICO CLI + SDK installed, a Spatial SDK project scaffolded at
`..\Vice Versa PICO`, and a template debug APK built successfully. The actual game is not ported;
draft remains unsubmitted.

### Account / environment update — 2027-01-02
- Verified DevPost: Vice Versa is still **DRAFT (2/5 steps done)**; LUMENFALL and Momentum are the SUBMITTED entries.
- PICO CLI is now **SIGNED IN** (browser SSO authorized at 2027-01-02; token valid to 2027-03-03).
- Hyper-V, HypervisorPlatform and VirtualMachinePlatform are enabled and `hypervisorlaunchtype = Auto`.
- **Remaining emulator blocker:** `Win32_Processor.VirtualizationFirmwareEnabled = False` — Intel VT-x is disabled in BIOS on this HP EliteDesk 800 G3 SFF. It must be enabled in BIOS Setup (F10 at boot → Advanced/Security → Intel Virtualization Technology / VT-d), then reboot. Windows cannot enable this from software.
- Rules re-checked: an installable APK + <3 min public YouTube video with PICO/emulator footage are mandatory; a plain WebView may not satisfy the "built with required developer tools" clause, so a native PICO build is still the safe path.
- Native PICO Spatial SDK port implemented 2027-01-02: playable core hand-race loop, procedurally drawn original card/sign textures, 3D table + shelves + Cheese-Wheel Banker. Real-game debug APK builds from `..\Vice Versa PICO` into `app\build\outputs\apk\debug\app-debug.apk` (34 MB). Not yet emulator-tested, so no APK link or video has been added to DevPost.

### Video recorded 2027-01-02 (WEB PROTOTYPE ONLY)
- **Unlisted YouTube video:** https://youtu.be/ykgfM6ZgL90 — "Vice Versa — Wedge & Whim Market | Web Prototype Demo" (0:56, 1920×862, 24 fps, uploaded to KaraokeKoder). Shows gameplay, job completion with hero-machine glow/steam, a shop tour, Rush Hour Racers mode and Tycoon Files.
- **This does NOT satisfy the PICO submission video requirement.** The rules require footage running on the PICO Platform or official PICO emulator, and a **publicly visible** YouTube video. It is unlisted and contains browser footage only; it was deliberately not added to the DevPost draft.
- Emulator check 2027-01-02: `pico-cli emulator start` exits with `PROCESS_EXITED` / `ADB status: not_detected`; log says `x86_64 emulation currently requires hardware acceleration! CPU acceleration status: Android Emulator hypervisor driver is not installed on this machine`, and `Win32_Processor.VirtualizationFirmwareEnabled = False`. BIOS VT-x/VT-d still needs to be enabled before a real emulator demo can be recorded.

## DevPost draft created 2027-01-01
- A **draft** project now exists: "Vice Versa — Wedge & Whim Market", id `1374310`, at
  `https://devpost.com/submit-to/31886-build-with-ai-pico-space-program/manage/submissions/1374310-vice-versa-wedge-whim-market`.
- Description, tags, demo/GitHub links, track/categories and 5 gameplay screenshots (market, ice cream, crystals, stadium taco truck, bookstore) are attached.
- Pitch and description use only original wording (third-party game/store names were removed on 2027-01-01).
- **Status: DRAFT — NOT SUBMITTED.** The installable APK and public PICO-emulator demo video are still missing, so the final Submit step was deliberately not taken.

## Submission checklist before pressing Submit
- [ ] PICO developer account active
- [ ] Discord joined
- [ ] Port to Unity/Godot and APK built & downloadable
- [ ] APK tested in official PICO emulator
- [ ] Demo video <3 min recorded on emulator, uploaded publicly to YouTube
- [ ] Final description filled with real APK/video links
- [ ] Testing instructions finalized
- [ ] (Optional) public GitHub repo with source + licensing if entering Headset prizes
